import * as employeeRepository from "../repos/employee.repo";

export const findEmployeeByUsername = async (username: string) =>
  employeeRepository.findByUsername(username);
