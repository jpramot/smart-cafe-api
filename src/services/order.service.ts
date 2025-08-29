import { OrderStatus } from "@prisma/client";
import NotFound from "../errors/not-found.error";
import * as orderRepository from "../repos/order.repo";

export const findAll = async () => {
  const orders = await orderRepository.findAll();
  return { orders };
};

export const findById = async (id: number) => {
  const order = await orderRepository.findById(id);
  if (!order) throw new NotFound("Order", "id", String(id));
  return { order };
};

export const updateStatus = async (id: number, status: OrderStatus) => {
  const existsOrder = await orderRepository.findById(id);
  if (!existsOrder) throw new NotFound("Order", "id", String(id));
  const order = await orderRepository.updateStatus(id, status);
  return { order };
};
