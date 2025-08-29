import { NextFunction, Request, Response } from "express";
import * as menuService from "../services/menu.service";

export const getAllMenu = async (_: Request, res: Response, next: NextFunction) => {
  try {
    const response = await menuService.findAllMenu();
    res.json(response);
  } catch (error) {
    next(error);
  }
};

export const getMenuWithTopping = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const response = await menuService.findMenuById(Number(req.params.id));
    res.json(response);
  } catch (error) {
    next(error);
  }
};
