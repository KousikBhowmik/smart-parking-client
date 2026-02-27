import { ipcMain } from "electron";
import { createUser, loginUser } from "./userService.js";
import {
  addParkingSlot,
  addCar,
  parkCar,
  getAvailableSlots,
  removeCar,
} from "./adminService.js";
import { sendSignal, getBluetoothStatus } from "./bluetooth.js";

export function registerIpcHandlers() {
  ipcMain.handle("get-bluetooth-status", () => {
    return getBluetoothStatus();
  });

  ipcMain.handle("send-bluetooth-signal", (_, message) => {
    sendSignal(message);
  });
  ipcMain.handle("open-gate", (event, msg) => {
    sendSignal(msg);
    return { success: true };
  });

  ipcMain.handle("create-user", (event, data) => {
    return createUser(data);
  });

  ipcMain.handle("login-user", (event, data) => {
    return loginUser(data);
  });

  ipcMain.handle("add-parking-slot", () => {
    return addParkingSlot();
  });

  ipcMain.handle("add-car", (event, data) => {
    return addCar(data);
  });

  ipcMain.handle("park-car", (event, data) => {
    return parkCar(data);
  });

  ipcMain.handle("get-available-slots", () => {
    return getAvailableSlots();
  });

  ipcMain.handle("remove-car", (event, data) => {
    return removeCar(data);
  });
}
