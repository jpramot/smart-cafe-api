import z from "zod";

export const authSchema = z.object({
  username: z.string().trim().nonempty(),
  password: z.string().trim().nonempty().min(6),
});

export const authRegisterSchema = z
  .object({
    username: z.string().trim().nonempty(),
    password: z.string().trim().nonempty().min(6),
    confirmPassword: z.string().trim().nonempty().min(6),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"], // error จะไปแสดงที่ field confirmPassword
  })
  .transform(({ confirmPassword, ...rest }) => rest); // ลบ confirmPassword ออก
