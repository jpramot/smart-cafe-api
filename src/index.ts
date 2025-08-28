import express, { Express } from "express";
import noResourceFound from "./middlewares/not-found.middleware";
import errorMiddleware from "./middlewares/error.middleware";

const app: Express = express();

app.use(express.json());

app.use("/api", () => {});

app.use(noResourceFound);
app.use(errorMiddleware);

export default app;
