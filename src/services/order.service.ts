import { OrderStatus } from "@prisma/client";
import NotFound from "../errors/not-found.error";
import * as orderRepository from "../repos/order.repo";
import * as menuService from "./menu.service";
import * as toppingService from "./topping.service";
import { CreateOrderBody } from "../types/order";
import OrdersDto from "../dtos/orders.dto";
import OrderDTO from "../dtos/order.dto";
import OrderItemsDto from "../dtos/order-item.dto";

export const findAll = async () => {
  const orders = await orderRepository.findAll();
  const orderDtos = orders.map((order) => createOrderDTO(order));
  return new OrdersDto(orderDtos);
};

export const findById = async (id: number, userId: number) => {
  const order = await orderRepository.findById(id, userId);
  if (!order) throw new NotFound("Order", "id", String(id));
  return createOrderDTO(order);
};

export const createNewOrder = async (body: CreateOrderBody, userId: number) => {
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
  const items = await Promise.all(orderItemsData);

  const data = {
    userId,
    totalPrice: body.totalPrice,
    items: {
      create: items,
    },
  };
  const order = await orderRepository.create(data);
  return { order };
};

export const updateStatus = async (id: number, status: "COMPLETED", userId: number) => {
  if (status == "COMPLETED") status = OrderStatus.COMPLETED;
  const existsOrder = await orderRepository.findById(id, userId);
  if (!existsOrder) throw new NotFound("Order", "id", String(id));
  const order = await orderRepository.updateStatus(id, status);

  return createOrderDTO(order);
};

const createOrderDTO = (order: any): OrderDTO => {
  const toppings = order.items.map((item: any) => {
    return item.toppings.map((topping: any) => {
      return topping.topping.name;
    });
  });
  const items = order.items.map((item: any) => {
    return new OrderItemsDto(item.drink.name, toppings.flat());
  });
  return new OrderDTO(
    order.id,
    order.userId,
    order.createdAt,
    order.totalPrice,
    order.status,
    items
  );
};
