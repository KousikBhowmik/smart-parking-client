import db from "./db.js";

export function addParkingSlot() {
  try {
    const result = db.prepare("INSERT INTO parking_slots DEFAULT VALUES").run();

    return {
      success: true,
      slotId: result.lastInsertRowid,
    };
  } catch (err) {
    console.error("Add slot error:", err);
    return { success: false };
  }
}

export function getAvailableSlots() {
  try {
    const slots = db
      .prepare(
        `
        SELECT p_id 
        FROM parking_slots
        WHERE car_id IS NULL
        ORDER BY p_id ASC
      `,
      )
      .all();

    return { success: true, slots };
  } catch (err) {
    console.error("GetAvailableSlots Error:", err);
    return { success: false };
  }
}

export function addCar({ car_id, owner }) {
  try {
    car_id = car_id.trim().toUpperCase();

    const user = db
      .prepare("SELECT phone FROM users WHERE phone = ?")
      .get(owner);

    if (!user) {
      return { success: false, message: "User not found" };
    }

    const existingCar = db
      .prepare("SELECT car_id FROM cars WHERE car_id = ?")
      .get(car_id);

    if (existingCar) {
      return { success: false, message: "Car already exists" };
    }

    db.prepare(
      `
      INSERT INTO cars (car_id, owner)
      VALUES (?, ?)
    `,
    ).run(car_id, owner);

    return { success: true };
  } catch (err) {
    console.error("AddCar Error:", err);
    return { success: false, message: "Internal error" };
  }
}

export function parkCar({ car_id, owner, p_id }) {
  try {
    car_id = car_id.trim().toUpperCase();

    const tx = db.transaction(() => {
      const car = db
        .prepare("SELECT p_id FROM cars WHERE car_id = ? AND owner = ?")
        .get(car_id, owner);

      if (!car) throw new Error("Car not found");

      if (car.p_id !== null) throw new Error("Car already parked");

      const slot = db
        .prepare("SELECT car_id FROM parking_slots WHERE p_id = ?")
        .get(p_id);

      if (!slot) throw new Error("Slot not found");

      if (slot.car_id !== null) throw new Error("Slot already occupied");

      db.prepare(
        `
        UPDATE cars
        SET p_id = ?
        WHERE car_id = ?
      `,
      ).run(p_id, car_id);

      db.prepare(
        `
        UPDATE parking_slots
        SET car_id = ?
        WHERE p_id = ?
      `,
      ).run(car_id, p_id);

      db.prepare(
        `
        INSERT INTO transactions (p_id, car_id)
        VALUES (?, ?)
      `,
      ).run(p_id, car_id);
    });

    tx();

    return { success: true };
  } catch (err) {
    console.error("ParkCar Error:", err.message);

    return { success: false, message: err.message };
  }
}

export function removeCar({ car_id }) {
  try {
    car_id = car_id.trim().toUpperCase();

    const tx = db.transaction(() => {
      const car = db
        .prepare("SELECT p_id FROM cars WHERE car_id = ?")
        .get(car_id);

      if (!car) throw new Error("Car not found");

      if (car.p_id === null) throw new Error("Car is not parked");

      const slotId = car.p_id;

      db.prepare(
        `
        UPDATE transactions
        SET closed_at = CURRENT_TIMESTAMP
        WHERE car_id = ?
        AND closed_at IS NULL
      `,
      ).run(car_id);

      db.prepare(
        `
        UPDATE cars
        SET p_id = NULL
        WHERE car_id = ?
      `,
      ).run(car_id);

      db.prepare(
        `
        UPDATE parking_slots
        SET car_id = NULL
        WHERE p_id = ?
      `,
      ).run(slotId);
    });

    tx();

    return { success: true };
  } catch (err) {
    console.error("RemoveCar Error:", err.message);

    return { success: false, message: err.message };
  }
}
