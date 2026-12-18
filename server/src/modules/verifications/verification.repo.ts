import { and, count, desc, eq, gt, isNull, lt, or, sql } from "drizzle-orm";
import { db, DbExecutor } from "../../config/database";
import { emailVerificationCodes as codes } from "../../db/schema";
import {
  Executor,
  NewVerification,
  VerificationRecord,
  VerificationType,
} from "./verification.types";

export class VerificationRepo implements VerificationType {
  constructor(private readonly executor: DbExecutor = db) {}

  async create(input: NewVerification): Promise<VerificationRecord> {
    const [row] = await this.executor.insert(codes).values(input).returning();
    if (!row) throw new Error("Failed to create verification code");
    return row;
  }

  async findLatestByEmail(email: string): Promise<VerificationRecord | undefined> {
    const [row] = await this.executor
      .select()
      .from(codes)
      .where(eq(codes.email, email))
      .orderBy(desc(codes.createdAt))
      .limit(1);
    return row;
  }

  async countCreatedSince(email: string, since: Date): Promise<number> {
    const [row] = await this.executor
      .select({ total: count() })
      .from(codes)
      .where(and(eq(codes.email, email), gt(codes.createdAt, since)));
    return row?.total ?? 0;
  }

  async incrementAttempts(id: string): Promise<number> {
    const [row] = await this.executor
      .update(codes)
      .set({ attempts: sql`${codes.attempts} + 1` })
      .where(eq(codes.id, id))
      .returning({ attempts: codes.attempts });
    // A missing row counts as over the limit
    return row?.attempts ?? Number.MAX_SAFE_INTEGER;
  }

  async markVerified(
    id: string,
    tokenHash: string,
    tokenExpiresAt: Date,
    now: Date,
  ): Promise<boolean> {
    const rows = await this.executor
      .update(codes)
      .set({ verifiedAt: now, tokenHash, tokenExpiresAt })
      .where(and(eq(codes.id, id), isNull(codes.verifiedAt)))
      .returning({ id: codes.id });
    return rows.length > 0;
  }

  async consumeToken(
    email: string,
    tokenHash: string,
    now: Date,
    executor: Executor = this.executor,
  ): Promise<boolean> {
    const rows = await executor
      .update(codes)
      .set({ consumedAt: now })
      .where(
        and(
          eq(codes.email, email),
          eq(codes.tokenHash, tokenHash),
          isNull(codes.consumedAt),
          gt(codes.tokenExpiresAt, now),
        ),
      )
      .returning({ id: codes.id });
    return rows.length > 0;
  }

  async deleteExpired(before: Date): Promise<number> {
    const rows = await this.executor
      .delete(codes)
      .where(
        and(
          lt(codes.expiresAt, before),
          // keep rows whose verification token is still usable
          or(isNull(codes.tokenExpiresAt), lt(codes.tokenExpiresAt, before)),
        ),
      )
      .returning({ id: codes.id });
    return rows.length;
  }
}

export const verificationRepository = new VerificationRepo();