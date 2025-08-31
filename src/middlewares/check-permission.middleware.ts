import { NextFunction, Request, Response } from "express";
import Forbidden from "../errors/forbidden.error";

export default function (...role: string[]) {
  return async (req: Request, res: Response, next: NextFunction) => {
    if (role.includes((req as any).role)) {
      next();
    } else {
      throw new Forbidden("Access Denied");
    }
  };
}
