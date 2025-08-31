import MenuDto from "./menu.dto";
import ToppingDto from "./topping.dto";

export default class MenuWithToppings {
  menu: MenuDto;
  toppings: ToppingDto[];

  constructor(menu: MenuDto, toppings: ToppingDto[]) {
    this.menu = menu;
    this.toppings = toppings;
  }
}
