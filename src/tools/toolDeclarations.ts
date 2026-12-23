import { Type, type Tool } from "@google/genai";

export const toolDeclarations: Tool[] = [
  {
    functionDeclarations: [
      {
        name: "getCustomerDetails",
        description: "Get customer details using their customer ID.",
        parameters: {
          type: Type.OBJECT,
          properties: {
            customerId: {
              type: Type.STRING,
              description: "The unique customer ID.",
            },
          },
          required: ["customerId"],
        },
      },
      {
        name: "getCustomerOrders",
        description: "Get all orders belonging to a particular customer.",
        parameters: {
          type: Type.OBJECT,
          properties: {
            customerId: {
              type: Type.STRING,
              description: "The unique customer ID.",
            },
          },
          required: ["customerId"],
        },
      },
      {
        name: "getOrderDetails",
        description: "Get details of a particular order using its order ID.",
        parameters: {
          type: Type.OBJECT,
          properties: {
            orderId: {
              type: Type.STRING,
              description: "The unique order ID.",
            },
          },
          required: ["orderId"],
        },
      },
      {
        name: "getAllOrders",
        description: "Get all orders in the system.",
        parameters: {
          type: Type.OBJECT,
          properties: {},
        },
      },
    ],
  },
];