import MenuWithToppings from "../dtos/menu-with-topping.dto";
import MenuDto from "../dtos/menu.dto";
import MenusDto from "../dtos/menus.dto";
import ToppingDto from "../dtos/topping.dto";
import NotFound from "../errors/not-found.error";
import * as menuRepo from "../repos/menu.repo";
import * as toppingService from "./topping.service";

export const findAllMenu = async () => {
  const menus = await menuRepo.findAll();
  const menusDto = menus.map(
    (menu) =>
      new MenuDto(menu.id, menu.name, menu.price, menu.description, menu.category, menu.image)
  );
  return new MenusDto(menusDto);
};

export const findMenuById = async (id: number) => {
  //| check if menu exists
  const menu = await menuRepo.findById(id);
  if (!menu) throw new NotFound("Menu", "id", String(id));

  //| if menu exists get all toppings
  const toppings = await toppingService.findAllTopping();

  const menuDto = new MenuDto(
    menu.id,
    menu.name,
    menu.price,
    menu.description,
    menu.category,
    menu.image
  );

  const toppingsDto = toppings.map(
    (topping) =>
      new ToppingDto(topping.id, topping.name, topping.price, topping.image, topping.category)
  );
  return new MenuWithToppings(menuDto, toppingsDto);
};
