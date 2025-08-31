import { NextFunction, Request, Response } from "express";
import UnAuthorized from "../errors/un-authorize.error";
import * as jwt from "../libs/jwt";
import * as userService from "../services/user.service";
import * as employeeService from "../services/employee.service";
import { Role } from "../enums/role";
import { TokenExpiredError } from "jsonwebtoken";

export default async function (req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || typeof authHeader !== "string" || !authHeader.startsWith("Bearer ")) {
    throw new UnAuthorized("Token is missing");
  }
  const token = authHeader.split(" ")[1];
  if (!token) {
    throw new UnAuthorized("Token is missing");
  }
  try {
    const decode = jwt.verify(token);
    if (decode.role === Role.USER) {
      const existsUser = await userService.findUserByUsername(decode.username);
      if (!existsUser) {
        throw new UnAuthorized("User not found");
      }
      const { password, createdAt, ...user } = existsUser;
      (req as any).user = user;
      (req as any).role = Role.USER;
    } else if (decode.role === Role.EMPLOYEE) {
      const existsEmployee = await employeeService.findEmployeeByUsername(decode.username);
      if (!existsEmployee) {
        throw new UnAuthorized("Employee not found");
      }
      const { password, ...employee } = existsEmployee;
      (req as any).user = employee;
      (req as any).role = Role.EMPLOYEE;
    }
    next();
  } catch (error) {
    if (error instanceof TokenExpiredError) {
      throw new UnAuthorized("Token is expired");
    }
    throw new UnAuthorized("Invalid Token");
  }
}
