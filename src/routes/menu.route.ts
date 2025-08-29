import { Router } from "express";
import * as menuController from "../controllers/menu.controller";

const menuRoute: Router = Router();

menuRoute.get("/", menuController.getAllMenu);
menuRoute.get("/:id", menuController.getMenuWithTopping);

export default menuRoute;
