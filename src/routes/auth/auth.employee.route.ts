import { Router } from "express";
import * as authController from "../../controllers/auth.controller";
import validator from "../../validation/validator";
import { authSchema } from "../../validation/auth-schema";

const authEmployeeRoute: Router = Router();

authEmployeeRoute.post("/login", validator(authSchema), authController.loginEmployee);

export default authEmployeeRoute;
