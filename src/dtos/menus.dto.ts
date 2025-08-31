import MenuDto from "./menu.dto";

export default class MenusDto {
  menus: MenuDto[];
  constructor(menus: MenuDto[]) {
    this.menus = menus;
  }
}
