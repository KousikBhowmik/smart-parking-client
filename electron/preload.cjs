const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  onBluetoothStatus: (callback) => {
    const listener = (_, status) => callback(status);

    ipcRenderer.on("bluetooth-status", listener);

    return () => {
      ipcRenderer.removeListener("bluetooth-status", listener);
    };
  },

  getBluetoothStatus: () => ipcRenderer.invoke("get-bluetooth-status"),

  sendBluetoothSignal: (message) =>
    ipcRenderer.invoke("send-bluetooth-signal", message),
  openGate: (msg) => ipcRenderer.invoke("open-gate", msg),

  createUser: (data) => ipcRenderer.invoke("create-user", data),
  addParkingSlot: () => ipcRenderer.invoke("add-parking-slot"),

  addCar: (data) => ipcRenderer.invoke("add-car", data),

  parkCar: (data) => ipcRenderer.invoke("park-car", data),
  getAvailableSlots: () => ipcRenderer.invoke("get-available-slots"),

  removeCar: (data) => ipcRenderer.invoke("remove-car", data),

  loginUser: (data) => ipcRenderer.invoke("login-user", data),
});
