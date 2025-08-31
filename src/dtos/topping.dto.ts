export default class ToppingDto {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;

  constructor(id: number, name: string, price: number, image: string, category: string) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.image = image;
    this.category = category;
  }
}
