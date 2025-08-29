import express, { Express } from "express";
import noResourceFound from "./middlewares/not-found.middleware";
import errorMiddleware from "./middlewares/error.middleware";
import authRoute from "./routes/auth.route";

const app: Express = express();

app.use(express.json());

app.use("/api/auth", authRoute);

app.use(noResourceFound);
app.use(errorMiddleware);

export default app;
