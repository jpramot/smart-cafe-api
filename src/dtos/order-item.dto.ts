export default class OrderItemsDto {
  name: string;
  toppings: string[] = [];

  constructor(name: string, toppings: string[]) {
    this.name = name;
    this.toppings = toppings;
  }
}
