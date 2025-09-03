import request from "supertest";
import app from "../src/index";
import { prismaMock } from "./utils/prisma-mock";

describe("Auth", () => {
  it("should be login to website", async () => {
    const mockUser = {
      id: 1,
      username: "anna",
      password: "$2a$12$ur3hSJwLSolT5nFwyrAwUuPTQdVJ3UDtC3evxyttXmOo6hGGEXA1y",
      createdAt: new Date(),
    };

    prismaMock.user.findUnique.mockResolvedValue(mockUser);

    const res = await request(app).post("/api/auth/user/login").send({
      username: "anna",
      password: "123456",
    });

    expect(res.status).toBe(200);
    expect(res.body.username).toBe("anna");
    expect(res.body.role).toBe("USER");
    expect(res.body.token).toBeDefined();
  });

  it("should thorw 401 When not-found user with username", async () => {
    jest.spyOn(prismaMock.user, "findUnique").mockResolvedValue(null);
    const res = await request(app).post("/api/auth/user/login").send({
      username: "anna",
      password: "123456",
    });

    expect(res.status).toBe(401);
    expect(res.body.message).toBe("Invalid Credential");
  });

  it("should thorw 401 When wrong password", async () => {
    const mockUser = {
      id: 1,
      username: "anna",
      password: "$2a$12$ur3hSJwLSolT5nFwyrAwUuPTQdVJ3UDtC3evxyttXmOo6hGGEXA1y",
      createdAt: new Date(),
    };

    prismaMock.user.findUnique.mockResolvedValue(mockUser);

    const res = await request(app).post("/api/auth/user/login").send({
      username: "anna",
      password: "1234567",
    });

    expect(res.status).toBe(401);
    expect(res.body.message).toBe("Invalid Credential");
  });

  it("shoul thorw 400 when username is empty", async () => {
    const res = await request(app).post("/api/auth/user/login").send({
      username: "",
      password: "123456",
    });

    expect(res.status).toBe(400);
  });

  it("shoul thorw 400 when password is empty", async () => {
    const res = await request(app).post("/api/auth/user/login").send({
      username: "anna",
      password: "",
    });

    expect(res.status).toBe(400);
  });
});
