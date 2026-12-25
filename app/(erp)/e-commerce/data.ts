import type { ModuleConfig } from "../module-ui";

export const ecommerceConfigs: Record<string, ModuleConfig> = {
  orders: {
    eyebrow: "E-commerce",
    title: "Online orders",
    description: "Orders placed through the online store.",
    columns: ["NUMBER", "DATE", "CUSTOMER", "PAYMENT", "TOTAL", "STATUS"],
    empty: "No online orders yet.",
  },
  settings: {
    eyebrow: "E-commerce",
    title: "Store settings",
    description: "The online store address, colour, delivery options and the ways customers can pay.",
    action: "Save",
    fields: ["Store address", "Store name", "Colour", "Deliver from", "Customers may collect at", "Pay on delivery", "Pay when collecting"],
  },
  analytics: {
    eyebrow: "E-commerce",
    title: "Analytics",
    empty: "Nothing in this period.",
    cards: [
      ["Online store", "Online orders and their value against the period before: average order, delivery, collection and repeat buyers."],
    ],
  },
};
