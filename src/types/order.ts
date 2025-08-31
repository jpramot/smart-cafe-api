import z from "zod";
import { createOrderSchema, updateStatusSchema } from "../validation/order-schema";

export type CreateOrderData = {
  userId: number;
  totalPrice: number;
  items: {
    create: {
      drinkId: number;
      quantity: number;
      price: number;
      toppings?: {
        create: { toppingId: number }[];
      };
    }[];
  };
};

export type OrderAcc = {
  menuId: number[];
  topping: number[];
};

export type CreateOrderBody = z.infer<typeof createOrderSchema>;

export type UpdateOrderStatusData = z.infer<typeof updateStatusSchema>;
