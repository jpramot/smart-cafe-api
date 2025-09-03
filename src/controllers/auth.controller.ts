import { NextFunction, Request, Response } from "express";
import * as authService from "../services/auth.service";
import { Role } from "../enums/role";

export const registerUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await authService.registerUser(req.body);
    res.json({ message: "User registered successfully" });
  } catch (error) {
    next(error);
  }
};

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

export const getMe = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { user, role } = req as any;
    const response = authService.getMe(user.username, role);
    res.json(response);
  } catch (error) {
    next(error);
  }
};
