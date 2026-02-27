import Database from "better-sqlite3";
import path from "path";
import { app } from "electron";

const dbPath = path.join(app.getPath("userData"), "parking.db");
const db = new Database(dbPath);

db.pragma("foreign_keys = ON");

db.exec(`
-------------------------
-- USERS TABLE
-------------------------
CREATE TABLE IF NOT EXISTS users (
  phone TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT UNIQUE,
  password TEXT NOT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-------------------------
-- PARKING SLOTS
-------------------------
CREATE TABLE IF NOT EXISTS parking_slots (
  p_id INTEGER PRIMARY KEY AUTOINCREMENT,
  car_id TEXT DEFAULT NULL,
  FOREIGN KEY (car_id) REFERENCES cars(car_id) ON DELETE SET NULL
);

-------------------------
-- CARS TABLE
-------------------------
CREATE TABLE IF NOT EXISTS cars (
  car_id TEXT PRIMARY KEY,
  owner TEXT NOT NULL,
  p_id INTEGER DEFAULT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (owner) REFERENCES users(phone) ON DELETE CASCADE,
  FOREIGN KEY (p_id) REFERENCES parking_slots(p_id) ON DELETE SET NULL
);

-------------------------
-- TRANSACTIONS
-------------------------
CREATE TABLE IF NOT EXISTS transactions (
  t_id INTEGER PRIMARY KEY AUTOINCREMENT,
  p_id INTEGER NOT NULL,
  car_id TEXT NOT NULL,
  opened_at TEXT DEFAULT CURRENT_TIMESTAMP,
  closed_at TEXT DEFAULT NULL,
  FOREIGN KEY (p_id) REFERENCES parking_slots(p_id),
  FOREIGN KEY (car_id) REFERENCES cars(car_id)
);

-------------------------
-- CCTV LOGS
-------------------------
CREATE TABLE IF NOT EXISTS cctv_logs (
  cc_id INTEGER PRIMARY KEY AUTOINCREMENT,
  owner TEXT NOT NULL,
  event_time TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (owner) REFERENCES users(phone)
);

-------------------------
-- INDEXES
-------------------------
CREATE INDEX IF NOT EXISTS idx_cars_owner 
ON cars(owner);

CREATE INDEX IF NOT EXISTS idx_transactions_car 
ON transactions(car_id);

CREATE INDEX IF NOT EXISTS idx_parking_car 
ON parking_slots(car_id);
`);

export default db;
