import { readFile } from "node:fs/promises";

export interface Customer {
  customerId: string;
  name: string;
  email: string;
  phone: string;
}

export interface Order {
  orderId: string;
  customerId: string;
  items: string[];
  status: string;
  total: number;
  expectedDelivery: string;
}

interface Database {
  customers: Customer[];
  orders: Order[];
}

export async function readDatabase(): Promise<Database> {
  const file = new URL("../../data/db.json", import.meta.url);

  const data = await readFile(file, "utf-8");

  return JSON.parse(data) as Database;
}