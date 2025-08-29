import { Router } from "express";
import * as authController from "../../controllers/auth.controller";
import validator from "../../validation/validator";
import { authSchema } from "../../validation/auth-schema";

const authUserRoute: Router = Router();

authUserRoute.post("/login", validator(authSchema), authController.loginUser);
authUserRoute.post("/register", authController.registerUser);

export default authUserRoute;
