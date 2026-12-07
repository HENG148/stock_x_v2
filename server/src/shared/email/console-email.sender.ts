import { EmailSender } from "./email.types";

export interface LogSink {
  info(context: Record<string, unknown>, message: string): void;
}

export function consoleEmailSender(logger: LogSink): EmailSender{
  return {
    sendVerificationCode({ to, code, expiresInMinutes }) {
      logger.info({ to, code, expiresInMinutes }, "verification email (console sender)"); 
      return Promise.resolve();
    }
  }
}