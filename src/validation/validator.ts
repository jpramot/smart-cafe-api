import { NextFunction, Request, Response } from "express";
import z from "zod";
import InvalidArgument from "../errors/invalid-argument.error";

export function bodyValidator<T>(schema: z.ZodSchema<T>) {
  return (req: Request, _: Response, next: NextFunction) => {
    const mock = {
      username: "",
      password: "",
    };
    const result = schema.safeParse(req.body);
    if (result.success) {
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

export function paramsValidator<T>(schema: z.ZodSchema<T>) {
  return (req: Request, _: Response, next: NextFunction) => {
    const result = schema.safeParse(req.params);
    if (result.success) {
      (req as any).params = result.data;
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
