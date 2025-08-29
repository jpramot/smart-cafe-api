import { NextFunction, Request, Response } from "express";
import z from "zod";
import InvalidArgument from "../errors/invalid-argument";

export default function validator<T>(schema: z.ZodSchema<T>) {
  return (req: Request, _: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (result.success) {
      req.body = result.data;

      next();
    } else {
      const details: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        const field = String(issue.path[0]) || "unknown";
        details[field] = issue.message;
      });
      throw new InvalidArgument("Validation error", details);
    }
  };
}
