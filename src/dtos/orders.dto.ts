import OrderDTO from "./order.dto";

export default class OrdersDto {
  orders: OrderDTO[];

  constructor(orders: OrderDTO[]) {
    this.orders = orders;
  }
}
