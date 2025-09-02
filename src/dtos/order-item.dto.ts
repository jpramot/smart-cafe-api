export default class OrderItemsDto {
  name: string;
  toppings: { name: string; price: number }[] = [];
  quantity: number;
  price: number;

  constructor(
    name: string,
    toppings: { name: string; price: number }[],
    quantity: number,
    price: number
  ) {
    this.quantity = quantity;
    this.name = name;
    this.toppings = toppings;
    this.price = price;
  }
}
