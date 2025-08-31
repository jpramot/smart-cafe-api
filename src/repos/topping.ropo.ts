import prisma from "../libs/prisma";

export const findById = async (id: number) => prisma.topping.findUnique({ where: { id } });

export const findAllById = async (ids: number[]) =>
  prisma.topping.findMany({ where: { id: { in: ids } } });

export const findAll = async () => prisma.topping.findMany();
