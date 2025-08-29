import z from "zod";

export const menuIdSchema = z
  .object({
    id: z.coerce.number(),
  })
  .strict();
