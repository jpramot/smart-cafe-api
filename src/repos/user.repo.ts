import prisma from "../libs/prisma";

export const findById = async (id: number) => prisma.user.findUnique({ where: { id } });

export const findByUsername = async (username: string) =>
  prisma.user.findUnique({ where: { username } });
