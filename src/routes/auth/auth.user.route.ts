import { Router } from "express";
import * as authController from "../../controllers/auth.controller";
import { bodyValidator } from "../../validation/validator";
import { authRegisterSchema, authSchema } from "../../validation/auth-schema";
import authMiddleware from "../../middlewares/auth.middleware";

const authUserRoute: Router = Router();

authUserRoute.post("/login", bodyValidator(authSchema), authController.loginUser);
authUserRoute.post("/register", bodyValidator(authRegisterSchema), authController.registerUser);
authUserRoute.get("/me", authMiddleware, authController.getMe);

export default authUserRoute;
