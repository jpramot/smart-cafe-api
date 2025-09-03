import { PrismaClient } from "@prisma/client";
import { mockDeep, mockReset } from "jest-mock-extended";

// สร้าง mock prisma
export const prismaMock = mockDeep<PrismaClient>();

// Mock PrismaClient constructor
jest.mock("@prisma/client", () => ({
  PrismaClient: jest.fn(() => prismaMock),
  OrderStatus: {
    PREPARING: "PREPARING",
    READY: "READY",
    COMPLETED: "COMPLETED",
  },
}));

// Reset mock after each test
afterEach(() => {
  mockReset(prismaMock);
});

export { prismaMock as prisma };
