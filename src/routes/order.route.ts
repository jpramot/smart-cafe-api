import { Router } from "express";
import * as orderController from "../controllers/order.controller";
import { bodyValidator, paramsValidator } from "../validation/validator";
import { createOrderSchema, orderIdSchema, updateStatusSchema } from "../validation/order-schema";
import checkPermissionMiddleware from "../middlewares/check-permission.middleware";
import { Role } from "../enums/role";

const orderRoute: Router = Router();

orderRoute.post(
  "/",
  checkPermissionMiddleware(Role.USER),
  bodyValidator(createOrderSchema),
  orderController.createOrder
);
orderRoute.get("/", checkPermissionMiddleware(Role.EMPLOYEE), orderController.getAllOrders);
orderRoute.get(
  "/:id",
  checkPermissionMiddleware(Role.USER),
  paramsValidator(orderIdSchema),
  orderController.getOrderById
);
orderRoute.patch(
  "/:id",
  checkPermissionMiddleware(Role.EMPLOYEE),
  paramsValidator(orderIdSchema),
  bodyValidator(updateStatusSchema),
  orderController.updateOrder
);

export default orderRoute;
