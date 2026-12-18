import { RequestHandler, Router } from "express";
import { verificationErrorHandler } from "./verification.error";
import { VerificationController } from "./verification.controller";

interface RouterOptions {
  rateLimit?: RequestHandler;
}

export function VerificationRouter(
  controller: VerificationController,
  { rateLimit}: RouterOptions = {},
): Router{
  const VerifyRouter = Router();
  const guards = rateLimit ? [rateLimit] : [];

  VerifyRouter.post("/send-code", ...guards, controller.sendCode);
  VerifyRouter.post('/verify-code', ...guards, controller.verifyCode);
  VerifyRouter.use(verificationErrorHandler);

  return VerifyRouter;
}