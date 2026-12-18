import { Router } from "express";
import { authRateLimiter } from "../../middlewares/rate-limit.middleware";
import { validate } from "../../middlewares/validate.middleware";
import { loginSchema, registerSchema } from "./auth.validation";
import { authController } from "./auth.controller";
import { authenticate } from "../../middlewares/authenticate.middleware";
import { sendCodeSchema, verifyCodeSchema } from "../verifications/verification.validation";
import { verificationController } from "../verifications/verification.controller";
import { verificationHandlers } from "../verifications/verification.module";

export const authRoutes = Router();

authRoutes.post("/register", authRateLimiter, validate({ body: registerSchema }),
  authController.register
);
authRoutes.post("/register/send-code", authRateLimiter, validate({ body: sendCodeSchema }), verificationHandlers.sendCode)
authRoutes.post("/register/verify-code", authRateLimiter, validate({ body: verifyCodeSchema}), verificationHandlers.verifyCode)
authRoutes.post("/login", authRateLimiter, validate({ body: loginSchema }), authController.login);
authRoutes.post("/logout", authController.logout);
authRoutes.get("/me", authenticate, authController.me);