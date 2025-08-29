import { NextFunction, Request, Response } from "express";
import * as authService from "../services/auth.service";
import { Role } from "../enums/role";

export const registerUser = async (req: Request, res: Response, next: NextFunction) => {};

export const loginUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const response = await authService.login(req.body, Role.USER);
    res.json(response);
  } catch (error) {
    next(error);
  }
};

export const loginEmployee = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const response = await authService.login(req.body, Role.EMPLOYEE);
    res.json(response);
  } catch (error) {
    next(error);
  }
};
