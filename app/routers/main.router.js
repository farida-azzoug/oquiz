//  régler le router
import { Router } from "express";
import * as mainController from "../controllers/main.controller.js";

export const mainRouter = Router();

mainRouter.get("/", mainController.displayHome);
