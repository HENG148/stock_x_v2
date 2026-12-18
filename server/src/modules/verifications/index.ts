import { LogSink } from "../../shared/email";
import { consoleEmailSender, } from "../../shared/email/console-email.sender";
import { EmailSender } from "../../shared/email/email.types";

export type { EmailSender, VerificationEmail } from "../../shared/email/email.types";

interface EmailConfig {
  provider: "console";
  nodeEnv: string;
  logger: LogSink;
}

export function createEmailSender({ provider, nodeEnv, logger }: EmailConfig): EmailSender {
  if (provider === "console" && nodeEnv === "production") {
    throw new Error("EMAIL_PROVIDER=console is not allowed in production");
  }
  return consoleEmailSender(logger);
}