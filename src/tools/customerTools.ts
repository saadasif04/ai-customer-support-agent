import { readDatabase } from "../database/database.js";

export async function getCustomerDetails(customerId: string) {
  const db = await readDatabase();

  const customer = db.customers.find(
    customer => customer.customerId === customerId
  );

  return customer ?? null;
}

export async function getCustomerOrders(customerId: string) {
  const db = await readDatabase();

  const orders = db.orders.filter(
    order => order.customerId === customerId
  );

  return orders;
}