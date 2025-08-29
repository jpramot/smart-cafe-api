import prisma from "../libs/prisma";

export const findByUsername = async (username: string) =>
  prisma.employee.findUnique({ where: { username } });
