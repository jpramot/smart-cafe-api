import prisma from "../src/libs/prisma";

const users = [
  { username: "alice", password: "$2a$12$e5jJX6SiL3rEytl5SqKa6OVk/HlMAu9uJIVBcP0i3Tr4RRzzl1zlm" },
  { username: "bob", password: "$2a$12$e5jJX6SiL3rEytl5SqKa6OVk/HlMAu9uJIVBcP0i3Tr4RRzzl1zlm" },
  { username: "charlie", password: "$2a$12$e5jJX6SiL3rEytl5SqKa6OVk/HlMAu9uJIVBcP0i3Tr4RRzzl1zlm" },
];

const employee = [
  { username: "tony", password: "$2a$12$e5jJX6SiL3rEytl5SqKa6OVk/HlMAu9uJIVBcP0i3Tr4RRzzl1zlm" },
  { username: "ruby", password: "$2a$12$e5jJX6SiL3rEytl5SqKa6OVk/HlMAu9uJIVBcP0i3Tr4RRzzl1zlm" },
  { username: "sunny", password: "$2a$12$e5jJX6SiL3rEytl5SqKa6OVk/HlMAu9uJIVBcP0i3Tr4RRzzl1zlm" },
];

async function mockData() {
  await prisma.user.deleteMany();
  await prisma.employee.deleteMany();
  await prisma.user.createMany({ data: users });
  await prisma.employee.createMany({ data: employee });
}

mockData()
  .then(() => console.log("created data success"))
  .catch((err) => {
    console.log(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
