import prisma from "../libs/prisma";

export const findAll = async () => prisma.menu.findMany();

export const findById = async (id: number) => prisma.menu.findUnique({ where: { id } });
