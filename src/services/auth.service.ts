import { authBody } from "../types/auth";
import * as userService from "./user.service";
import * as employeeService from "./employee.service";
import * as becrypt from "../libs/bcrypt";
import * as jwt from "../libs/jwt";
import NotFound from "../errors/not-found.error";
import UnAuthorized from "../errors/un-authorize";
import { Role } from "../enums/role";

export const login = async (body: authBody, role: Role) => {
  let authenticated;
  if (role === Role.EMPLOYEE) {
    authenticated = await employeeLogin(body);
  } else {
    authenticated = await userLogin(body);
  }

  const payload = {
    username: authenticated.username,
    role: authenticated.role,
  };
  const token = jwt.sign(payload);
  return { ...authenticated, token };
};

const employeeLogin = async (body: authBody) => {
  const { username, password } = body;
  const existsEmployee = await employeeService.findEmployeeByUsername(username);
  if (!existsEmployee) throw new NotFound("Employee", "username", username);

  const isPasswordValid = await becrypt.compare(password, existsEmployee.password);
  if (!isPasswordValid) throw new UnAuthorized("Invalid Credential");

  return { username: existsEmployee.username, role: Role.EMPLOYEE };
};

const userLogin = async (body: authBody) => {
  const { username, password } = body;
  const existsUser = await userService.findUserByUsername(username);
  if (!existsUser) throw new NotFound("User", "username", username);

  const isPasswordValid = await becrypt.compare(password, existsUser.password);
  if (!isPasswordValid) throw new UnAuthorized("Invalid Credential");

  return { username: existsUser.username, role: Role.USER };
};
