import { SerialPort } from "serialport";

let port = null;
let mainWindow = null;
let isConnecting = false;
let bluetoothConnected = false;

const PORT_PATH = "COM6";
const BAUD_RATE = 9600;
const RECONNECT_DELAY = 5000;


export function setMainWindow(win) {
  mainWindow = win;
}


export function connectBluetooth() {
  if (port?.isOpen) return;
  if (isConnecting) return;

  console.log("Attempting Bluetooth connection...");

  isConnecting = true;

  port = new SerialPort({
    path: PORT_PATH,
    baudRate: BAUD_RATE,
    autoOpen: false,
  });

  port.open((err) => {
    isConnecting = false;

    if (err) {
      console.error("Bluetooth Connection Error:", err.message);
      cleanupPort();
      updateBluetoothStatus(false);
      scheduleReconnect();
      return;
    }

    console.log("Bluetooth Connected");
    updateBluetoothStatus(true);
    attachListeners();
  });
}


function attachListeners() {
  if (!port) return;

  port.on("data", (data) => {
    console.log("Received:", data.toString());
  });

  port.on("error", (err) => {
    console.error("Bluetooth Error:", err.message);
    handleDisconnect();
  });

  port.on("close", () => {
    console.log("Bluetooth Closed");
    handleDisconnect();
  });
}


function handleDisconnect() {
  cleanupPort();
  updateBluetoothStatus(false);
  scheduleReconnect();
}


function scheduleReconnect() {
  console.log(`Reconnecting in ${RECONNECT_DELAY / 1000}s...`);

  setTimeout(() => {
    connectBluetooth();
  }, RECONNECT_DELAY);
}


function cleanupPort() {
  if (!port) return;

  try {
    port.removeAllListeners();

    if (port.isOpen) {
      port.close();
    }

    port.destroy();
  } catch (err) {
    console.error("Cleanup Error:", err.message);
  }

  port = null;
}


export function updateBluetoothStatus(isConnected) {
  bluetoothConnected = Boolean(isConnected);

  console.log("Connect Status:", bluetoothConnected);

  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send("bluetooth-status", bluetoothConnected);
  }
}


export function getBluetoothStatus() {
  return bluetoothConnected;
}


export function sendSignal(message) {
  if (!port || !port.isOpen) {
    console.warn("Cannot send. Bluetooth not connected.");
    return;
  }

  port.write(message + "\n", (err) => {
    if (err) {
      console.error("Error sending:", err.message);
    } else {
      console.log("Sent:", message);
    }
  });
}
