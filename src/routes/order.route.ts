import { Router } from "express";

const orderRoute: Router = Router();

orderRoute.post("/", () => {});
orderRoute.get("/", () => {});
orderRoute.get("/:id", () => {});
orderRoute.put("/:id", () => {});
orderRoute.delete("/:id", () => {});

export default orderRoute;
