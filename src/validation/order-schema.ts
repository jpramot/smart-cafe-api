import z from "zod";

export const createOrderSchema = z
  .object({
    items: z.array(
      z.object({
        menuId: z.number(),
        topping: z.array(z.number()).default([]),
        quantity: z.number().min(1),
      })
    ),
    totalPrice: z.number(),
  })
  .strict();

export const updateStatusSchema = z
  .object({
    status: z.enum(["COMPLETED"]),
  })
  .strict();

export const orderIdSchema = z
  .object({
    id: z.coerce.number(),
  })
  .strict();
