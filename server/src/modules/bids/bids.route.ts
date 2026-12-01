import { Router } from "express";
import { authenticate } from "../../middlewares/authenticate.middleware";
import { validate } from "../../middlewares/validate.middleware";
import { createBidSchema, listOwnBidsQuerySchema, updateBidSchema } from "./bids.validation";
import { bidController } from "../bids/bids.controller";
import { uuidParamSchema } from "../../shared/validators/common";

export const bidsRoute = Router();

bidsRoute.use(authenticate);
bidsRoute.post("/", validate({ body: createBidSchema }), bidController.create);
bidsRoute.get("/me", validate({ query: listOwnBidsQuerySchema }), bidController.listOwn);
bidsRoute.get("/:id", validate({ params: uuidParamSchema }), bidController.getOwn);
bidsRoute.patch("/:id", validate({ params: uuidParamSchema, body: updateBidSchema }), bidController.update);
bidsRoute.post("/:id/cancel", validate({ params: uuidParamSchema }), bidController.cancel);