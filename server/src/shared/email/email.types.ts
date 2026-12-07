export interface VerificationEmail {
  to: string;
  code: string;
  expiresInMinutes: number;
}

export interface EmailSender {
  sendVerificationCode(message: VerificationEmail): Promise<void>;
}