import z from "zod";

import { Role } from "../enums/role";
import { authSchema } from "../validation/auth-schema";

export type JwtPayload = {
  username: string;
  role: Role;
};

export type authBody = z.infer<typeof authSchema>;
