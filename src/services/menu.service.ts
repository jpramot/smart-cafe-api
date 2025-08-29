import NotFound from "../errors/not-found.error";
import * as menuRepo from "../repos/menu.repo";

export const findAllMenu = async () => {
  const menus = await menuRepo.findAll();
  return { menus };
};

export const findMenuById = async (id: number) => {
  const menu = await menuRepo.findById(id);
  if (!menu) throw new NotFound("Menu", "id", String(id));
  return { menu };
};
