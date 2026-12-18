import { Router } from "express";
import { validate } from "../../middlewares/validate.middleware";
import { addToWatchlistSchema, listWatchlistQuerySchema, watchlistProductParamSchema } from "./watchlist.validation";
import { watchlistController } from "./watchlist.controller";
import { authenticate } from "../../middlewares/authenticate.middleware";

export const watchlistRoute = Router();

watchlistRoute.use(authenticate)

watchlistRoute.post("/", validate({ body: addToWatchlistSchema }), watchlistController.add);
watchlistRoute.get("/", validate({ query: listWatchlistQuerySchema }), watchlistController.list);
watchlistRoute.delete("/:productId", validate({params: watchlistProductParamSchema}), watchlistController.remove)