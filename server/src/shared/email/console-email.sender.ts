import { LogSink } from "../../shared/email";
import { EmailSender } from "./email.types";

export function consoleEmailSender(logger: LogSink): EmailSender {
  return {
    async sendVerificationCode({ to, code, expiresInMinutes }) {
      logger(`Verification code for ${to}: ${code} (expires in ${expiresInMinutes} min)`);
    },
  };
}