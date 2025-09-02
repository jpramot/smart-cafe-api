import { OrderStatus } from "@prisma/client";
import prisma from "../libs/prisma";
import { CreateOrderData } from "../types/order";

export const findAll = async (today: Date, tomorrow: Date) =>
  prisma.order.findMany({
    where: {
      createdAt: {
        gte: today,
        lte: tomorrow,
      },
    },
    include: {
      user: {
        select: { username: true },
      },
      items: {
        select: {
          quantity: true,
          price: true,
          drink: {
            select: { name: true },
          },
          toppings: {
            select: {
              topping: {
                select: { name: true, price: true },
              },
            },
          },
        },
      },
    },
  });

export const findById = async (id: number, userId: number) =>
  prisma.order.findUnique({
    where: { id, userId },
    include: {
      user: {
        select: { username: true },
      },
      items: {
        select: {
          quantity: true,
          price: true,
          drink: {
            select: { name: true },
          },
          toppings: {
            select: {
              topping: {
                select: { name: true, price: true },
              },
            },
          },
        },
      },
    },
  });

export const findByIdWithRoleAdmin = async (id: number) =>
  prisma.order.findUnique({
    where: { id },
    include: {
      user: {
        select: { username: true },
      },
      items: {
        select: {
          quantity: true,
          price: true,
          drink: {
            select: { name: true },
          },
          toppings: {
            select: {
              topping: {
                select: { name: true, price: true },
              },
            },
          },
        },
      },
    },
  });

export const create = async (data: CreateOrderData) => {
  const order = await prisma.order.create({
    data,
    include: {
      user: {
        select: { username: true },
      },
      items: {
        select: {
          quantity: true,
          price: true,
          drink: {
            select: { name: true },
          },
          toppings: {
            select: {
              topping: {
                select: { name: true, price: true },
              },
            },
          },
        },
      },
    },
  });
  return order;
};

export const updateStatus = async (id: number, status: OrderStatus) =>
  prisma.order.update({
    where: { id },
    data: { status },
    include: {
      user: {
        select: { username: true },
      },
      items: {
        select: {
          quantity: true,
          price: true,
          drink: {
            select: { name: true },
          },
          toppings: {
            select: {
              topping: {
                select: { name: true, price: true },
              },
            },
          },
        },
      },
    },
  });
