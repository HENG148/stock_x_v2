import { Router } from "express";
import { authenticate } from "../../middlewares/authenticate.middleware";
import { authorize } from "../../middlewares/authorize.middleware";
import { overviewController } from "./overview.controller";

export const overviewRoute = Router();

overviewRoute.use(authenticate, authorize("admin"));
overviewRoute.get("/", overviewController.get);