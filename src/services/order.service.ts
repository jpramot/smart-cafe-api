import { OrderStatus } from "@prisma/client";
import NotFound from "../errors/not-found.error";
import * as orderRepository from "../repos/order.repo";
import * as menuService from "./menu.service";
import * as toppingService from "./topping.service";
import { CreateOrderBody } from "../types/order";
import OrdersDto from "../dtos/orders.dto";
import OrderDTO from "../dtos/order.dto";
import OrderItemsDto from "../dtos/order-item.dto";
import BadRequest from "../errors/bad-request.error";

export const findAll = async () => {
  //| get today and tomorrow
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  //| get all orders within today and tomorrow
  const orders = await orderRepository.findAll(today, tomorrow);
  const orderDtos = orders.map((order) => createOrderDTO(order));
  return new OrdersDto(orderDtos);
};

export const findById = async (id: number, userId: number) => {
  //| check if id is valid
  if (isNaN(id)) throw new BadRequest("Invalid id");

  //| check if order exists
  const order = await orderRepository.findById(id, userId);
  if (!order) throw new NotFound("Order", "id", String(id));
  return createOrderDTO(order);
};

export const createNewOrder = async (body: CreateOrderBody, userId: number) => {
  //| check if menu exists
  const orderItemsData = body.items.map(async (item) => {
    const { menu } = await menuService.findMenuById(item.menuId);
    if (item.topping.length > 0) {
      await toppingService.validateTopping(item.topping);
      const toppings = item.topping.map((toppingId) => ({ toppingId }));
      const createdItem = {
        drinkId: menu.id,
        quantity: item.quantity,
        price: menu.price,
        toppings: {
          create: toppings,
        },
      };
      return createdItem;
    }
    const createdItem = {
      drinkId: menu.id,
      quantity: item.quantity,
      price: menu.price,
    };
    return createdItem;
  });

  //| create order
  const items = await Promise.all(orderItemsData);

  const data = {
    userId,
    totalPrice: body.totalPrice,
    items: {
      create: items,
    },
  };
  const order = await orderRepository.create(data);
  return createOrderDTO(order);
};

export const updateStatus = async (id: number, status: "READY") => {
  if (status == "READY") status = OrderStatus.READY;
  const existsOrder = await orderRepository.findByIdWithRoleAdmin(id);
  if (!existsOrder) throw new NotFound("Order", "id", String(id));
  const order = await orderRepository.updateStatus(id, status);

  return createOrderDTO(order);
};

const createOrderDTO = (order: any): OrderDTO => {
  const items = order.items.map((item: any) => {
    const itemToppings = item.toppings.map((topping: any) => {
      return { name: topping?.topping.name, price: topping?.topping.price };
    });

    return new OrderItemsDto(item.drink?.name, itemToppings, item.quantity, item.price);
  });
  return new OrderDTO(
    order.id,
    order.user?.username,
    order.createdAt,
    order.totalPrice,
    order.status,
    items
  );
};
