import { OrderStatus } from "@prisma/client";
import prisma from "../libs/prisma";

export const findAll = async () => prisma.order.findMany();

export const findById = async (id: number) => prisma.order.findUnique({ where: { id } });

export const updateStatus = async (id: number, status: OrderStatus) =>
  prisma.order.update({ where: { id }, data: { status } });
