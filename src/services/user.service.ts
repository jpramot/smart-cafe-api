import * as userRepository from "../repos/user.repo";
export const findUserByUsername = async (username: string) =>
  await userRepository.findByUsername(username);

export const registerUser = async (username: string, password: string) =>
  await userRepository.createNewUser(username, password);
