import { Express } from "express";
import express from "express"
import { pinoHttp } from "pino-http";
import { logger } from "./config/logger";
import { globalRateLimiter } from "./middlewares/rate-limit.middleware";
import cors from "cors"
import cookieParser from "cookie-parser";
import helmet from "helmet";
import { env } from "./config/env";
import { corsOptions } from "./config/cors";
import { notFoundHandler } from "./middlewares/not-found.middleware";
import { errorHandler } from "./middlewares/error.middleware";
import { authRoutes } from "./modules/auth/auth.route";
import { userRoutes } from "./modules/users/user.route";
import { categoryRoutes } from "./modules/category/category.route";
import { productRoutes } from "./modules/products/product.route";
import { ListingRoute } from "./modules/listing/listing.route";
import { bidsRoute } from "./modules/bids/bids.route";
import { watchlistRoute } from "./modules/watchlists/watchlist.route";
import { notificationRoutes } from "./modules/notification/notification.route";
import { overviewRoute } from "./modules/overview/overview.route";
import { analyticRoutes } from "./modules/analytic/analytic.route";

export function createApp(): Express {
  const app = express();
  app.disable("x-powered-by");
  if (env.TRUST_PROXY) app.set("trust proxy", 1);

  app.use(pinoHttp({ logger }));
  app.use(helmet())
  app.use(cors(corsOptions))
  app.use(globalRateLimiter);
  app.use(express.json({ limit: "100kb" }));
  app.use(cookieParser());

  const v1 = express.Router();
  v1.use("/auth", authRoutes);
  v1.use("/users", userRoutes);
  v1.use("/categories", categoryRoutes)
  v1.use("/products", productRoutes);
  v1.use("/listings", ListingRoute);
  v1.use("/bids", bidsRoute);
  v1.use("/watchlist", watchlistRoute)
  // v1.use("/notification", notificationRoutes)
  v1.use("/admin/overview", overviewRoute)
  v1.use("/admin/analytic", analyticRoutes)
  app.use('/api/v1', v1);

  app.use(notFoundHandler);
  app.use(errorHandler)

  return app;
}