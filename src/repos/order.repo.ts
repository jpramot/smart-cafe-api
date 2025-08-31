import { OrderStatus } from "@prisma/client";
import prisma from "../libs/prisma";
import { CreateOrderData } from "../types/order";
import tr from "zod/v4/locales/tr.cjs";

export const findAll = async () =>
  prisma.order.findMany({
    include: {
      items: {
        select: {
          quantity: true,
          drink: {
            select: { name: true },
          },
          toppings: {
            select: {
              topping: {
                select: { name: true },
              },
            },
          },
        },
      },
    },
  });

export const findById = async (id: number) =>
  prisma.order.findUnique({
    where: { id },
    include: {
      items: {
        select: {
          quantity: true,
          drink: {
            select: { name: true },
          },
          toppings: {
            select: {
              topping: {
                select: { name: true },
              },
            },
          },
        },
      },
    },
  });

export const create = async (data: CreateOrderData) => {
  const order = await prisma.order.create({ data });
  return order;
};

export const updateStatus = async (id: number, status: OrderStatus) =>
  prisma.order.update({
    where: { id },
    data: { status },
    include: {
      items: {
        select: {
          quantity: true,
          drink: {
            select: { name: true },
          },
          toppings: {
            select: {
              topping: {
                select: { name: true },
              },
            },
          },
        },
      },
    },
  });
