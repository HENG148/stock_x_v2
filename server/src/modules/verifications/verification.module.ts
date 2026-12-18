import { db } from "../../config/database";
import { createVerificationService } from "./verification.service";
import { verificationController } from "./verification.controller";
import { consoleEmailSender } from "../../shared/email/console-email.sender";
import { logger } from "../../config/logger";
import { VerificationRepo } from "./verification.repo";

export const verificationService = createVerificationService({
  repo: new VerificationRepo(db),
  emailSender: consoleEmailSender((message) => logger.info(message))
});
export const verificationHandlers = verificationController(verificationService);