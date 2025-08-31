import * as toppingRepository from "../repos/topping.ropo";
import Notfound from "../errors/not-found.error";

export const findAllTopping = async () => {
  const existsTopping = await toppingRepository.findAll();

  return existsTopping;
};

export const validateTopping = async (ids: number[]) => {
  const existsTopping = await toppingRepository.findAllById(ids);
  if (existsTopping.length !== ids.length) throw new Notfound("Topping", "id", String(ids));
};
