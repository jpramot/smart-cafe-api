import OrderItemsDto from "./order-item.dto";

export default class OrderDTO {
  id: number;
  username: string;
  createdAt: Date;
  status: string;
  totalPrice: number;
  items: OrderItemsDto[] = [];

  constructor(
    id: number,
    username: string,
    createdAt: Date,
    totalPrice: number,
    status: string,
    items: OrderItemsDto[]
  ) {
    this.items = items;
    this.id = id;
    this.username = username;
    this.createdAt = createdAt;
    this.status = status;
    this.totalPrice = totalPrice;
  }
}
