import {
  getCustomerDetails,
  getCustomerOrders,
} from "./customerTools.js";

import {
  getOrderDetails,
  getAllOrders,
} from "./orderTools.js";

type ToolArgs = Record<string, unknown>;

type ToolHandler = (args: ToolArgs) => Promise<unknown>;

export const toolRegistry: Record<string, ToolHandler> = {
  getCustomerDetails: async (args) => {
    if (typeof args.customerId !== "string") {
      throw new Error("Invalid customerId");
    }

    return getCustomerDetails(args.customerId);
  },

  getCustomerOrders: async (args) => {
    if (typeof args.customerId !== "string") {
      throw new Error("Invalid customerId");
    }

    return getCustomerOrders(args.customerId);
  },

  getOrderDetails: async (args) => {
    if (typeof args.orderId !== "string") {
      throw new Error("Invalid orderId");
    }

    return getOrderDetails(args.orderId);
  },

  getAllOrders: async () => {
    return getAllOrders();
  },
};