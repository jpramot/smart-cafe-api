import prisma from "../libs/prisma";

export const findById = async (id: number) => prisma.user.findUnique({ where: { id } });

export const findByUsername = async (username: string) =>
  prisma.user.findUnique({ where: { username } });

export const createNewUser = async (username: string, password: string) =>
  prisma.user.create({ data: { username, password } });
