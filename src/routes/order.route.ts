import { Router } from "express";
import * as orderController from "../controllers/order.controller";
import { bodyValidator, paramsValidator } from "../validation/validator";
import { createOrderSchema, orderIdSchema, updateStatusSchema } from "../validation/order-schema";

const orderRoute: Router = Router();

orderRoute.post("/", bodyValidator(createOrderSchema), orderController.createOrder);
orderRoute.get("/", orderController.getAllOrders);
orderRoute.get("/:id", paramsValidator(orderIdSchema), orderController.getOrderById);
orderRoute.patch(
  "/:id",
  paramsValidator(orderIdSchema),
  bodyValidator(updateStatusSchema),
  orderController.updateOrder
);

export default orderRoute;
