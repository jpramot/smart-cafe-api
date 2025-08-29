import jwt from "jsonwebtoken";
import { JwtPayload } from "../types/auth";
import envConfig from "../config/env.config";

export const sign = (payload: JwtPayload) =>
  jwt.sign(payload, envConfig.JWT_SECRET, { expiresIn: envConfig.JWT_EXPIRES_IN });

export const verify = (token: string): JwtPayload =>
  jwt.verify(token, envConfig.JWT_SECRET) as JwtPayload;
