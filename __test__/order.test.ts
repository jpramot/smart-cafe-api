import app from "../src/index";
import request from "supertest";
import { prismaMock } from "./utils/prisma-mock";
import * as menuService from "../src/services/menu.service";
import * as orderRepository from "../src/repos/order.repo";
import { OrderStatus } from "@prisma/client";

const mockUser = {
  id: 1,
  username: "anna",
  password: "$2a$12$ur3hSJwLSolT5nFwyrAwUuPTQdVJ3UDtC3evxyttXmOo6hGGEXA1y",
  createdAt: new Date(),
};

const mockBarista = {
  id: 1,
  username: "tony",
  password: "$2a$12$ur3hSJwLSolT5nFwyrAwUuPTQdVJ3UDtC3evxyttXmOo6hGGEXA1y",
};

const mockMenu = {
  id: 1,
  name: "Classic Espresso",
  price: 45,
  image:
    "https://res.cloudinary.com/dmzla7cgd/image/upload/v1756455515/espresso-coffee-cup_rebjai.png",
  description: "Rich, bold espresso shot",
  category: "Coffee",
};

const mockOrder = {
  id: 1,
  userId: 1,
  createdAt: new Date(),
  status: "PREPARING" as OrderStatus,
  items: [
    {
      drinkId: 1,
      quantity: 1,
      toppings: [],
      orderId: 1,
    },
  ],
  totalPrice: 50,
};

const mockOrders = [
  {
    id: 1,
    userId: 1,
    createdAt: new Date(),
    status: "PREPARING" as OrderStatus,
    items: [
      {
        drinkId: 1,
        quantity: 1,
        toppings: [],
        orderId: 1,
      },
    ],
    totalPrice: 50,
  },
  {
    id: 2,
    userId: 1,
    createdAt: new Date(),
    status: "PREPARING" as OrderStatus,
    items: [
      {
        drinkId: 1,
        quantity: 1,
        toppings: [],
        orderId: 1,
      },
    ],
    totalPrice: 50,
  },
];

const mockOrderUpdated = {
  id: 1,
  userId: 1,
  createdAt: new Date(),
  status: "READY" as OrderStatus,
  items: [
    {
      drinkId: 1,
      quantity: 1,
      toppings: [],
      orderId: 1,
    },
  ],
  totalPrice: 50,
};

describe("Order", () => {
  let token: string;
  let baristaToken: string;

  beforeEach(async () => {
    prismaMock.user.findUnique.mockResolvedValue(mockUser);
    prismaMock.employee.findUnique.mockResolvedValue(mockBarista);

    const res = await request(app).post("/api/auth/user/login").send({
      username: "anna",
      password: "123456",
    });
    token = res.body.token;

    const response = await request(app).post("/api/auth/barista/login").send({
      username: "tony",
      password: "123456",
    });
    baristaToken = response.body.token;
  });

  //* Create Order Related Test
  it("should create new order", async () => {
    const body = {
      items: [
        {
          menuId: 1,
          quantity: 1,
          topping: [],
        },
      ],
      totalPrice: 50,
    };

    jest.spyOn(menuService, "findMenuById").mockResolvedValue({ menu: mockMenu, toppings: [] });
    prismaMock.order.create.mockResolvedValue(mockOrder);

    const res = await request(app)
      .post("/api/orders")
      .set("Authorization", `Bearer ${token}`)
      .send(body);
    expect(res.body).toBeDefined;
    expect(res.status).toBe(201);
  });

  it("should throw 401 when token is missing", async () => {
    const body = {
      items: [
        {
          menuId: 1,
          quantity: 1,
          topping: [],
        },
      ],
      totalPrice: 50,
    };
    const res = await request(app).post("/api/orders").send(body);
    expect(res.status).toBe(401);
    expect(res.body.message).toBe("Token is missing");
  });

  it("should throw 400 when body is empty", async () => {
    const res = await request(app)
      .post("/api/orders")
      .set("Authorization", `Bearer ${token}`)
      .send({});
    expect(res.body.message).toBe("Validation error");
    expect(res.status).toBe(400);
  });

  it("should throw 403 when role is not USER", async () => {
    const body = {
      items: [
        {
          menuId: 1,
          quantity: 1,
          topping: [],
        },
      ],
      totalPrice: 50,
    };
    const res = await request(app)
      .post("/api/orders")
      .set("Authorization", `Bearer ${baristaToken}`)
      .send(body);
    expect(res.status).toBe(403);
    expect(res.body.message).toBe("Access Denied");
  });

  //* Get All Orders Related Test
  it("should return today orders", async () => {
    prismaMock.order.findMany.mockResolvedValue(mockOrders);
    const res = await request(app)
      .get("/api/orders/all")
      .set("Authorization", `Bearer ${baristaToken}`);
    expect(res.status).toBe(200);
    expect(res.body.orders.length).toBe(2);
  });

  it("should throw 401 when token is missing", async () => {
    const res = await request(app).get("/api/orders/all");
    expect(res.status).toBe(401);
    expect(res.body.message).toBe("Token is missing");
  });

  it("should throw 403 when role is not BARISTA", async () => {
    const res = await request(app).get("/api/orders/all").set("Authorization", `Bearer ${token}`);
    expect(res.status).toBe(403);
    expect(res.body.message).toBe("Access Denied");
  });

  //* Get Order Related Test
  it("should return order by id", async () => {
    prismaMock.order.findUnique.mockResolvedValue(mockOrder);
    const res = await request(app)
      .get("/api/orders?orderId=1")
      .set("Authorization", `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(1);
  });

  it("should thorw 400 when orderId is invalid", async () => {
    const res = await request(app)
      .get("/api/orders?orderId=a")
      .set("Authorization", `Bearer ${token}`);
    expect(res.status).toBe(400);
    expect(res.body.message).toBe("Invalid id");
  });

  it("should throw 401 when token is missing", async () => {
    const res = await request(app).get("/api/orders?orderId=1");
    expect(res.status).toBe(401);
    expect(res.body.message).toBe("Token is missing");
  });

  it("should throw 403 when role is not USER", async () => {
    const res = await request(app)
      .get("/api/orders?orderId=1")
      .set("Authorization", `Bearer ${baristaToken}`);
    expect(res.status).toBe(403);
    expect(res.body.message).toBe("Access Denied");
  });

  it("should throw 404 when order is not found", async () => {
    prismaMock.order.findUnique.mockResolvedValue(null);
    const res = await request(app)
      .get("/api/orders?orderId=123")
      .set("Authorization", `Bearer ${token}`);
    expect(res.status).toBe(404);
    expect(res.body.message).toBe("Order with id 123 not found");
  });

  //* Update Order Related Test
  it("should update order status", async () => {
    prismaMock.order.findUnique.mockResolvedValue(mockOrder);
    prismaMock.order.update.mockResolvedValue(mockOrderUpdated);
    const res = await request(app)
      .patch("/api/orders/1")
      .set("Authorization", `Bearer ${baristaToken}`)
      .send({ status: "READY" });
    console.log(res.body.message);
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("READY");
  });

  it("should throw 401 when token is missing", async () => {
    const res = await request(app).patch("/api/orders/1").send({ status: "READY" });
    expect(res.status).toBe(401);
    expect(res.body.message).toBe("Token is missing");
  });

  it("should throw 403 when role is not BARISTA", async () => {
    const res = await request(app)
      .patch("/api/orders/1")
      .set("Authorization", `Bearer ${token}`)
      .send({ status: "READY" });
    expect(res.status).toBe(403);
    expect(res.body.message).toBe("Access Denied");
  });

  it("should throw 400 when status is empty", async () => {
    const res = await request(app)
      .patch("/api/orders/1")
      .set("Authorization", `Bearer ${baristaToken}`)
      .send({ status: "" });
    expect(res.status).toBe(400);
    expect(res.body.message).toBe("Validation error");
  });

  it("shoule thorw 400 when orderId is invalid", async () => {
    let id = "a";
    const res = await request(app)
      .patch(`/api/orders/${id}`)
      .set("Authorization", `Bearer ${baristaToken}`)
      .send({ status: "READY" });
    expect(res.status).toBe(400);
    expect(res.body.message).toBe("Validation error");
  });

  it("should throw 404 when order is not found", async () => {
    let id = 156;
    jest.spyOn(orderRepository, "findByIdWithRoleAdmin").mockResolvedValue(null);
    const res = await request(app)
      .patch(`/api/orders/${id}`)
      .set("Authorization", `Bearer ${baristaToken}`)
      .send({ status: "READY" });
    expect(res.status).toBe(404);
    expect(res.body.message).toBe(`Order with id ${id} not found`);
  });
});
