import db from "./db.js";
import bcrypt from "bcryptjs";

const SALT_ROUNDS = 10;

export function createUser({ full_name, phone, email, password }) {
  try {
    const existing = db
      .prepare("SELECT phone FROM users WHERE phone = ?")
      .get(phone);

    if (existing) {
      return { success: false, message: "User already exists" };
    }

    const password_hash = bcrypt.hashSync(password, SALT_ROUNDS);

    db.prepare(
      `
      INSERT INTO users (phone, full_name, email, password)
      VALUES (?, ?, ?, ?)
    `,
    ).run(phone, full_name, email, password_hash);

    return { success: true };
  } catch (err) {
    console.error("Create user error:", err);
    return { success: false, message: "Internal error" };
  }
}

export function loginUser({ phone, password }) {
  try {
    const user = db
      .prepare("SELECT phone, full_name, password FROM users WHERE phone = ?")
      .get(phone);

    if (!user) {
      return { success: false, message: "User not found" };
    }

    const isValid = bcrypt.compareSync(password, user.password);

    if (!isValid) {
      return { success: false, message: "Invalid password" };
    }

    const cars = db
      .prepare("SELECT car_id, p_id FROM cars WHERE owner = ?")
      .all(phone);

    const parkedCars = cars.filter((car) => car.p_id !== null);

    return {
      success: true,
      user: {
        phone: user.phone,

        full_name: user.full_name,
        pass: password,
      },
      cars,
      parkedCars,
    };
  } catch (err) {
    console.error("Login Error:", err);
    return { success: false, message: "Internal error" };
  }
}
