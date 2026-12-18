import { createHash, randomBytes, randomInt, timingSafeEqual } from "node:crypto";
import { defaultVerificationConfig, SendCodeResult, VerificationConfig, VerificationRecord, VerificationType, VerifyCodeResult } from "./verification.types";
import { VerificationError } from "./verification.error";
import { db, DbExecutor } from "../../config/database";
import { EmailSender } from "../../shared/email/email.types";
import { VerificationRepo } from "./verification.repo";
import { users } from "../../db/schema";
import { eq } from "drizzle-orm";
import { AppError } from "../../shared/error/app-error";

interface VerificationDeps {
  repo: VerificationRepo;
  emailSender: EmailSender;
  config?: Partial<VerificationConfig>;
  now?: () => Date;
  generateCode?: () => string;
  generateToken?: () => string;
}

export const normalizeEmail = (email: string): string => email.trim().toLowerCase();

const sha256 = (value: string): string => createHash("sha256").update(value).digest("hex");
const hashCode = (salt: string, email: string, code: string): string =>
  sha256(`${salt}:${email}:${code}`);
const hashToken = (token: string): string => sha256(token);
const addSeconds = (date: Date, seconds: number): Date => new Date(date.getTime() + seconds * 1000);
const secondsBetween = (from: Date, to: Date): number => (to.getTime() - from.getTime()) / 1000;
const defaultCode = (): string => String(randomInt(0, 1_000_000)).padStart(6, '0');
const defaultToken = (): string => randomBytes(32).toString('hex');

function codeMatches(record: VerificationRecord, email: string, code: string): boolean {
  const expected = Buffer.from(record.codeHash, 'hex');
  const actual = Buffer.from(hashCode(record.salt, email, code), 'hex');
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

const invalidCode = (attemptsRemaining?: number) =>
  new VerificationError('INVALID_CODE', 'Invalid or expired code.', { attemptsRemaining });

export function createVerificationService(deps: VerificationDeps) {
  const { repo, emailSender } = deps;
  const config = { ...defaultVerificationConfig, ...deps.config };
  const now = deps.now ?? (() => new Date());
  const generateCode = deps.generateCode ?? defaultCode;
  const generateToken = deps.generateToken ?? defaultToken;

  return {
    async sendCode(rawEmail: string): Promise<SendCodeResult> {
      const email = normalizeEmail(rawEmail);
      const current = now();

      const [existing] = await db
        .select({ id: users.id })
        .from(users)
        .where(eq(users.email, email))
        .limit(1)
      if (!existing) {
        throw AppError.badRequest("An account with this email is already exist. Please log in.", [
          {
            path: "body.email",
            message: "Email is already registered"
          }
        ])
      }

      const latest = await repo.findLatestByEmail(email);
      if (latest) {
        const wait = Math.ceil(
          config.resendCooldownSeconds - secondsBetween(latest.createdAt, current),
        );
        if (wait > 0) {
          throw new VerificationError(
            'TOO_MANY_REQUESTS',
            'Please wait before requesting another code.',
            {
              retryAfterSecond: wait,
            },
          );
        }
      }

      const hourAgo = addSeconds(current, -3600);
      if ((await repo.countCreatedSince(email, hourAgo)) >= config.maxSendsPerHour) {
        throw new VerificationError(
          'TOO_MANY_REQUESTS',
          'Too many codes requested. Try again later.',
        );
      }

      const code = generateCode();
      const salt = randomBytes(16).toString('hex');
      await repo.create({
        email,
        salt,
        codeHash: hashCode(salt, email, code),
        expiresAt: addSeconds(current, config.codeTtlSeconds),
        createdAt: current,
      });
      await emailSender.sendVerificationCode({
        to: email,
        code,
        expiresInMinutes: Math.ceil(config.codeTtlSeconds / 60),
      });

      return { resendAvailableInSeconds: config.resendCooldownSeconds };
    },

    async verifyCode(rawEmail: string, code: string): Promise<VerifyCodeResult> {
      const email = normalizeEmail(rawEmail);
      const current = now();

      const record = await repo.findLatestByEmail(email);
      if (!record || record.verifiedAt || record.expiresAt <= current) throw invalidCode();

      // Count the attempt first and atomically, so parallel guesses cannot exceed the limit.
      const attempts = await repo.incrementAttempts(record.id);
      if (attempts > config.maxAttempts) {
        throw new VerificationError(
          'TOO_MANY_ATTEMPTS',
          'Too many incorrect attempts. Request a new code.',
        );
      }
      if (!codeMatches(record, email, code)) throw invalidCode(config.maxAttempts - attempts);

      const token = generateToken();
      const tokenExpiresAt = addSeconds(current, config.tokenTtlSeconds);
      if (!(await repo.markVerified(record.id, hashToken(token), tokenExpiresAt, current))) {
        throw invalidCode(); // lost a race with a parallel successful verification
      }

      return { verificationToken: token, expiresInSeconds: config.tokenTtlSeconds };
    },

    async consumeToken(rawEmail: string, token: string, executor?: DbExecutor): Promise<void> {
      const consumed = await repo.consumeToken(
        normalizeEmail(rawEmail),
        hashToken(token),
        now(),
        executor,
      );
      if (!consumed) {
        throw new VerificationError(
          'INVALID_VERIFICATION_TOKEN',
          'Email verification is required or has expired. Please verify your email again.',
        );
      }
    },

    deleteExpired: () => repo.deleteExpired(now()),
  };
}

export type VerificationService = ReturnType<typeof createVerificationService>;
