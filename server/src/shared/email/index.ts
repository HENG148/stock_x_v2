import { EmailSender } from "../../shared/email/email.types";

export type LogSink = (line: string) => void;

export function consoleEmailSender(logSink: LogSink): EmailSender {
  return {
    async sendVerificationCode({ to, code, expiresInMinutes }) {
      logSink(`[email] to=${to} code=${code} (valid ${expiresInMinutes} min)`);
    },
  };
}