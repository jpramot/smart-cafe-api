import prisma from "../src/libs/prisma";

const users = [
  { username: "alice", password: "123456" },
  { username: "bob", password: "abcdef" },
  { username: "charlie", password: "password" },
];

async function mockData() {
  await prisma.user.deleteMany();
  await prisma.user.createMany({ data: users });
}

mockData()
  .then(() => console.log("created data success"))
  .catch((err) => {
    console.log(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
