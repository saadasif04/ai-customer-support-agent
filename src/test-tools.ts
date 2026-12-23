import {
  getCustomerDetails,
  getCustomerOrders,
} from "./tools/customerTools.js";

import {
  getOrderDetails,
  getAllOrders,
} from "./tools/orderTools.js";

async function main() {
  console.log("Customer:", await getCustomerDetails("C001"));

  console.log("Customer Orders:", await getCustomerOrders("C001"));

  console.log("Single Order:", await getOrderDetails("12347"));

  console.log("All Orders:", await getAllOrders());
}

main().catch(console.error);