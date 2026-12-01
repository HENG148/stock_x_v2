import { Router } from "express";
import { authenticate } from "../../middlewares/authenticate.middleware";
import { validate } from "../../middlewares/validate.middleware";
import { listAllOrderQuerySchema, listMyOrderQuerySchema, updateOrderStatusSchema } from "./orders.validation";
import { orderController } from "./orders.controller";
import { authorize } from "../../middlewares/authorize.middleware";
import { uuidParamSchema } from "../../shared/validators/common";

export const orderRoutes = Router();

orderRoutes.use(authenticate);

orderRoutes.get("/me", validate({ query: listMyOrderQuerySchema }), orderController.listMine);
orderRoutes.get("/", authorize("admin"), validate({ query: listAllOrderQuerySchema }), orderController.listAll);
orderRoutes.get("/:id", validate({ params: uuidParamSchema }), orderController.getById);
orderRoutes.patch("/:id/status", validate({ params: uuidParamSchema, body: updateOrderStatusSchema }), orderController.updateStatus);