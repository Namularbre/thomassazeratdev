import express, { type Router } from "express";

import HomeController from "../controllers/HomeController";

const homeRouter: Router = express.Router();

homeRouter.get("/", HomeController.index);

homeRouter.get('/whoami', HomeController.whoami);

homeRouter.get('/experience', HomeController.experience);

homeRouter.get('/stack', HomeController.stack);

export default homeRouter;
