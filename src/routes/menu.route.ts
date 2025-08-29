import { Router } from "express";
import * as menuController from "../controllers/menu.controller";
import { paramsValidator } from "../validation/validator";
import { menuIdSchema } from "../validation/menu-schema";

const menuRoute: Router = Router();

menuRoute.get("/", menuController.getAllMenu);
menuRoute.get("/:id", paramsValidator(menuIdSchema), menuController.getMenuWithTopping);

export default menuRoute;
