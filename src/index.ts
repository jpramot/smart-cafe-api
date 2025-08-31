import express, { Express } from "express";
import cors from "cors";
import noResourceFound from "./middlewares/not-found.middleware";
import errorMiddleware from "./middlewares/error.middleware";
import authUserRoute from "./routes/auth/auth.user.route";
import authEmployeeRoute from "./routes/auth/auth.employee.route";
import menuRoute from "./routes/menu.route";
import orderRoute from "./routes/order.route";
import authMiddleware from "./middlewares/auth.middleware";

const app: Express = express();

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
    methods: ["GET", "POST", "PATCH", "DELETE"],
  })
);

app.use(express.json());

app.use("/api/auth/user", authUserRoute);
app.use("/api/auth/barista", authEmployeeRoute);
app.use("/api/menus", menuRoute);
app.use("/api/orders", authMiddleware, orderRoute);

app.use(noResourceFound);
app.use(errorMiddleware);

export default app;
