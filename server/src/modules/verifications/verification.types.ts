import { PgQueryResultHKT } from "drizzle-orm/pg-core";
import { PgDatabase } from "drizzle-orm/pg-core";
import { emailVerificationCodes } from "../../db/schema";

export type Executor = Pick<PgDatabase<PgQueryResultHKT>, "select" | "insert" | "update" | "delete">;
export type VerificationRecord = typeof emailVerificationCodes.$inferSelect;

export interface NewVerification {
  email: string;
  codeHash: string;
  salt: string;
  expiresAt: Date;
  createdAt: Date;
}

export interface VerificationType {
  create(input: NewVerification): Promise<VerificationRecord>;
  findLatestByEmail(email: string): Promise<VerificationRecord | undefined>;
  countCreatedSince(email: string, since: Date): Promise<number>;
  incrementAttempts(id: string): Promise<number>;
  markVerified(id: string, tokenHash: string, tokenExpiresAt: Date, now: Date): Promise<boolean>;
  /** Atomic, single use. True when a valid, unused token for this email was consumed. */
  consumeToken(email: string, tokenHash: string, now: Date, executor?: Executor): Promise<boolean>;
  deleteExpired(before: Date): Promise<number>;
}

export interface VerificationConfig {
  codeTtlSeconds: number;
  resendCooldownSeconds: number;
  maxAttempts: number;
  maxSendsPerHour: number;
  tokenTtlSeconds: number;
}

export const defaultVerificationConfig: VerificationConfig = {
  codeTtlSeconds: 600,
  resendCooldownSeconds: 60,
  maxAttempts: 5,
  maxSendsPerHour: 5,
  tokenTtlSeconds: 900
}

export interface SendCodeResult {
  resendAvailableInSeconds: number 
}

export interface VerifyCodeResult {
  verificationToken: string;
  expiresInSeconds: number;
}