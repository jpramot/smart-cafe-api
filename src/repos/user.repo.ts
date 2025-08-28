import prisma from "../libs/prisma";

export const findUserById = async (id: number) => prisma.user.findUnique({ where: { id } });
