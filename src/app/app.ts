import path from "node:path";

import express, { type Express } from "express";
import helmet from "helmet";

import logMiddleware from "../middlewares/logMiddleware";

import homeRouter from "../routers/homeRouter";
import HomeController from "../controllers/HomeController";

const app: Express = express();

app.set("view engine", "pug");
app.set("views", path.join(process.cwd(), "views"));

app.use(helmet());
app.use(express.json());
app.use(logMiddleware);

app.use(express.static(path.join(process.cwd(), "public")));

// shared variables for every view
app.use((req, res, next) => {
    res.locals.year = new Date().getFullYear();
    res.locals.currentPath = req.path;
    next();
});

app.use('/', homeRouter);

app.use(HomeController.notFound);

export default app;
