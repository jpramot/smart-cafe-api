import { authBody } from "../types/auth";
import * as userService from "./user.service";
import * as employeeService from "./employee.service";
import * as becrypt from "../libs/bcrypt";
import * as jwt from "../libs/jwt";
import UnAuthorized from "../errors/un-authorize.error";
import { Role } from "../enums/role";
import LoginResponseDto from "../dtos/login.dto";
import BadRequest from "../errors/bad-request.error";

export const registerUser = async (body: authBody) => {
  const { username, password } = body;
  const existsUser = await userService.findUserByUsername(username);
  if (existsUser) throw new BadRequest("User already exists");
  const hashedPassword = await becrypt.hash(password);
  await userService.registerUser(username, hashedPassword);
};
export const login = async (body: authBody, role: Role): Promise<LoginResponseDto> => {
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
  return new LoginResponseDto(token, authenticated.username, authenticated.role);
};

const employeeLogin = async (body: authBody) => {
  const { username, password } = body;
  const existsEmployee = await employeeService.findEmployeeByUsername(username);
  if (!existsEmployee) throw new UnAuthorized("Invalid Credential");

  const isPasswordValid = await becrypt.compare(password, existsEmployee.password);
  if (!isPasswordValid) throw new UnAuthorized("Invalid Credential");

  return { username: existsEmployee.username, role: Role.EMPLOYEE };
};

const userLogin = async (body: authBody) => {
  const { username, password } = body;
  const existsUser = await userService.findUserByUsername(username);
  if (!existsUser) throw new UnAuthorized("Invalid Credential");

  const isPasswordValid = await becrypt.compare(password, existsUser.password);
  if (!isPasswordValid) throw new UnAuthorized("Invalid Credential");

  return { username: existsUser.username, role: Role.USER };
};

export const getMe = (username: string, role: Role) => {
  const payload = {
    username,
    role,
  };
  const token = jwt.sign(payload);
  return new LoginResponseDto(token, username, role);
};
