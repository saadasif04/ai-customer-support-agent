
export async function getOrderDetails(orderId: string) {
  const orders = [
    {
      orderId: "12345",
      status: "Shipped",
      expectedDelivery: "Tomorrow",
    },
  ];

  return (
    orders.find(order => order.orderId === orderId) ?? null
  );
}

export async function getCustomerDetails(customerId: string) {
  const customers = [
    {
      customerId: "C001",
      name: "Ahmed",
      email: "ahmed@example.com",
    },
  ];

  return (
    customers.find(customer => customer.customerId === customerId) ?? null
  );
}
