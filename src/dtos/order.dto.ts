import OrderItemsDto from "./order-item.dto";

export default class OrderDTO {
  id: number;
  userId: number;
  createdAt: Date;
  status: string;
  totalPrice: number;
  items: OrderItemsDto[] = [];

  constructor(
    id: number,
    userId: number,
    createdAt: Date,
    totalPrice: number,
    status: string,
    items: OrderItemsDto[]
  ) {
    this.items = items;
    this.id = id;
    this.userId = userId;
    this.createdAt = createdAt;
    this.status = status;
    this.totalPrice = totalPrice;
  }
}
