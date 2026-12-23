import { readDatabase } from "../database/database.js";

export async function getOrderDetails(orderId: string) {
  const db = await readDatabase();

  const order = db.orders.find(
    order => order.orderId === orderId
  );

  return order ?? null;
}

export async function getAllOrders() {
  const db = await readDatabase();

  return db.orders;
}