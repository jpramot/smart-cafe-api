import prisma from "../src/libs/prisma";

const users = [
  {
    id: 1,
    username: "alice",
    password: "$2a$12$e5jJX6SiL3rEytl5SqKa6OVk/HlMAu9uJIVBcP0i3Tr4RRzzl1zlm",
  },
  {
    id: 2,
    username: "bob",
    password: "$2a$12$e5jJX6SiL3rEytl5SqKa6OVk/HlMAu9uJIVBcP0i3Tr4RRzzl1zlm",
  },
  {
    id: 3,
    username: "charlie",
    password: "$2a$12$e5jJX6SiL3rEytl5SqKa6OVk/HlMAu9uJIVBcP0i3Tr4RRzzl1zlm",
  },
];

const employee = [
  {
    id: 1,
    username: "tony",
    password: "$2a$12$e5jJX6SiL3rEytl5SqKa6OVk/HlMAu9uJIVBcP0i3Tr4RRzzl1zlm",
  },
  {
    id: 2,
    username: "ruby",
    password: "$2a$12$e5jJX6SiL3rEytl5SqKa6OVk/HlMAu9uJIVBcP0i3Tr4RRzzl1zlm",
  },
  {
    id: 3,
    username: "sunny",
    password: "$2a$12$e5jJX6SiL3rEytl5SqKa6OVk/HlMAu9uJIVBcP0i3Tr4RRzzl1zlm",
  },
];

const manus = [
  {
    id: 1,
    name: "Classic Espresso",
    price: 45,
    image:
      "https://res.cloudinary.com/dmzla7cgd/image/upload/v1756455515/espresso-coffee-cup_rebjai.png",
    description: "Rich, bold espresso shot",
    category: "Coffee",
  },
  {
    id: 2,
    name: "Café Latte",
    price: 65,
    image:
      "https://res.cloudinary.com/dmzla7cgd/image/upload/v1756455515/chai-latte-spiced-tea_mkokgz.png",
    description: "Smooth espresso with steamed milk",
    category: "Coffee",
  },
  {
    id: 3,
    name: "Cappuccino",
    price: 60,
    image:
      "https://res.cloudinary.com/dmzla7cgd/image/upload/v1756455515/cappuccino-coffee-with-foam_e39bim.png",
    description: "Equal parts espresso, steamed milk, and foam",
    category: "Coffee",
  },
  {
    id: 4,
    name: "Americano",
    price: 50,
    image:
      "https://res.cloudinary.com/dmzla7cgd/image/upload/v1756455161/americano-black-coffee_xschkz.png",
    description: "Espresso with hot water",
    category: "Coffee",
  },
  {
    id: 5,
    name: "Mocha",
    price: 75,
    image:
      "https://res.cloudinary.com/dmzla7cgd/image/upload/v1756455517/mocha-coffee-with-chocolate_uafcpu.png",
    description: "Espresso with chocolate and steamed milk",
    category: "Coffee",
  },
  {
    id: 6,
    name: "Caramel Macchiato",
    price: 80,
    image:
      "https://res.cloudinary.com/dmzla7cgd/image/upload/v1756455515/caramel-macchiato_bqyb6h.png",
    description: "Vanilla syrup, steamed milk, espresso, and caramel",
    category: "Coffee",
  },
  {
    id: 7,
    name: "Green Tea Latte",
    price: 70,
    image:
      "https://res.cloudinary.com/dmzla7cgd/image/upload/v1756455516/green-tea-latte-matcha_usydeg.png",
    description: "Creamy matcha green tea with steamed milk",
    category: "Tea",
  },
  {
    id: 8,
    name: "Chai Latte",
    price: 65,
    image:
      "https://res.cloudinary.com/dmzla7cgd/image/upload/v1756455515/chai-latte-spiced-tea_mkokgz.png",
    description: "Spiced tea blend with steamed milk",
    category: "Tea",
  },
  {
    id: 9,
    name: "Hot Chocolate",
    price: 55,
    image:
      "https://res.cloudinary.com/dmzla7cgd/image/upload/v1756455516/hot-chocolate-with-marshmallows_y0itbz.png",
    description: "Rich chocolate drink with whipped cream",
    category: "Other",
  },
  {
    id: 10,
    name: "Iced Coffee",
    price: 55,
    image:
      "https://res.cloudinary.com/dmzla7cgd/image/upload/v1756455516/iced-cold-brew_aercaa.png",
    description: "Cold brew coffee served over ice",
    category: "Cold",
  },
  {
    id: 11,
    name: "Frappé",
    price: 85,
    image:
      "https://res.cloudinary.com/dmzla7cgd/image/upload/v1756455521/frappe-iced-coffee-drink_qthedx.png",
    description: "Blended iced coffee with whipped cream",
    category: "Cold",
  },
  {
    id: 12,
    name: "fruit-smoothie-bowl",
    price: 95,
    image:
      "https://res.cloudinary.com/dmzla7cgd/image/upload/v1756455515/fruit-smoothie-bowl_uhhlhj.png",
    description: "Acai smoothie bowl with fresh fruits",
    category: "Other",
  },
];

const toppings = [
  {
    id: 1,
    name: "Extra Shot",
    price: 15,
    image: "https://res.cloudinary.com/dmzla7cgd/image/upload/v1756456139/espresso-shot_wovsjz.png",
    category: "Coffee",
  },
  {
    id: 2,
    name: "Decaf",
    price: 0,
    image: "https://res.cloudinary.com/dmzla7cgd/image/upload/v1756456139/espresso-shot_wovsjz.png",
    category: "Coffee",
  },
  {
    id: 3,
    name: "Oat Milk",
    price: 10,
    image:
      "https://res.cloudinary.com/dmzla7cgd/image/upload/v1756456138/oat-milk-carton_ssqujo.png",
    category: "Milk",
  },
  {
    id: 4,
    name: "Almond Milk",
    price: 10,
    image:
      "https://res.cloudinary.com/dmzla7cgd/image/upload/v1756456137/almond-milk-pouring_nk3ivd.png",
    category: "Milk",
  },
  {
    id: 5,
    name: "Soy Milk",
    price: 10,
    image:
      "https://res.cloudinary.com/dmzla7cgd/image/upload/v1756456137/almond-milk-pouring_nk3ivd.png",
    category: "Milk",
  },
  {
    id: 6,
    name: "Coconut Milk",
    price: 12,
    image: "https://res.cloudinary.com/dmzla7cgd/image/upload/v1756456141/coconut-milk_bdiafw.png",
    category: "Milk",
  },
  {
    id: 7,
    name: "Extra Hot",
    price: 0,
    image:
      "https://res.cloudinary.com/dmzla7cgd/image/upload/v1756456139/hot-temperature_izjmgv.png",
    category: "Temperature",
  },
  {
    id: 8,
    name: "Extra Foam",
    price: 5,
    image: "https://res.cloudinary.com/dmzla7cgd/image/upload/v1756456143/milk-foam_jcqmpv.png",
    category: "Texture",
  },
  {
    id: 9,
    name: "No Foam",
    price: 0,
    image: "https://res.cloudinary.com/dmzla7cgd/image/upload/v1756456143/milk-foam_jcqmpv.png",
    category: "Texture",
  },
  {
    id: 10,
    name: "Vanilla Syrup",
    price: 8,
    image: "https://res.cloudinary.com/dmzla7cgd/image/upload/v1756456143/vanilla-syrup_vrvfbt.png",
    category: "Syrup",
  },
  {
    id: 11,
    name: "Caramel Syrup",
    price: 8,
    image: "https://res.cloudinary.com/dmzla7cgd/image/upload/v1756456138/caramel-syrup_v91okz.png",
    category: "Syrup",
  },
  {
    id: 12,
    name: "Hazelnut Syrup",
    price: 8,
    image:
      "https://res.cloudinary.com/dmzla7cgd/image/upload/v1756456138/hazelnut-syrup_g13e2j.png",
    category: "Syrup",
  },
  {
    id: 13,
    name: "Sugar Free Vanilla",
    price: 8,
    image: "https://res.cloudinary.com/dmzla7cgd/image/upload/v1756456143/vanilla-syrup_vrvfbt.png",
    category: "Syrup",
  },
  {
    id: 14,
    name: "Whipped Cream",
    price: 10,
    image: "https://res.cloudinary.com/dmzla7cgd/image/upload/v1756456139/whipped-cream_n6easx.png",
    category: "Topping",
  },
  {
    id: 15,
    name: "Cinnamon Powder",
    price: 5,
    image: "https://res.cloudinary.com/dmzla7cgd/image/upload/v1756456139/whipped-cream_n6easx.png",
    category: "Topping",
  },
];

async function mockData() {
  await prisma.user.deleteMany();
  await prisma.employee.deleteMany();
  await prisma.menu.deleteMany();
  await prisma.topping.deleteMany();
  await prisma.user.createMany({ data: users });
  await prisma.employee.createMany({ data: employee });
  await prisma.menu.createMany({ data: manus });
  await prisma.topping.createMany({ data: toppings });
}

mockData()
  .then(() => console.log("created data success"))
  .catch((err) => {
    console.log(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
