import { NextFunction, Request, Response } from "express";
import * as orderService from "../services/order.service";

export const getAllOrders = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const response = await orderService.findAll();
    res.json(response);
  } catch (error) {
    next(error);
  }
};

export const getOrderById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const response = await orderService.findById(
      Number(req.params.id),
      Number((req as any).user.id)
    );
    res.json(response);
  } catch (error) {
    next(error);
  }
};

export const createOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // const { id } = (req as any).user;
    const response = await orderService.createNewOrder(req.body, Number((req as any).user.id));
    res.json(response);
  } catch (error) {
    next(error);
  }
};

export const updateOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { status } = req.body;
    const response = await orderService.updateStatus(
      Number(req.params.id),
      status,
      Number((req as any).user.id)
    );
    res.json(response);
  } catch (error) {
    next(error);
  }
};
