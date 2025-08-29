import { Router } from "express";
import * as authController from "../../controllers/auth.controller";

import { authSchema } from "../../validation/auth-schema";
import { bodyValidator } from "../../validation/validator";

const authEmployeeRoute: Router = Router();

authEmployeeRoute.post("/login", bodyValidator(authSchema), authController.loginEmployee);

export default authEmployeeRoute;
