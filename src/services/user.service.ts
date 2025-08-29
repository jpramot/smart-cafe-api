import * as userRepository from "../repos/user.repo";
export const findUserByUsername = async (username: string) =>
  await userRepository.findByUsername(username);
