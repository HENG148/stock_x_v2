import { DbExecutor } from "../../config/database";
import { Executor, VerificationRepo } from "./verification.types";
import { emailVerificationCodes as t } from "../../db/schema";
import { and, count, desc, eq, gt, gte, isNull, lt, or, sql } from "drizzle-orm";

export function createVerificationRepo(db: DbExecutor): VerificationRepo {
  return {
    async create(input) {
      const [row] = await db.insert(t).values(input).returning();
      if (!row) throw new Error("Failed to create email verification");
      return row
    },

    async findLatestByEmail(email) {
      const [row] = await db.select().from(t).where(eq(t.email, email)).orderBy(desc(t.createdAt)).limit(1);
      return row;
    },

    async countCreatedSince(email, since) {
      const [row] = await db
        .select({ value: count() })
        .from(t)
        .where(and(eq(t.email, email), gte(t.createdAt, since)));
      return row?.value ?? 0;
    },

    async incrementAttempts(id) {
      const [row] = await db
        .update(t)
        .set({ attempts: sql`${t.attempts} + 1` })
        .where(eq(t.id, id))
        .returning({ attempts: t.attempts });
      if (!row) throw new Error("Verification record not found");
      return row.attempts;
    },

    async markVerified(id, tokenHash, tokenExpiresAt, now) {
      const rows = await db
        .update(t)
        .set({ verifiedAt: now, tokenHash, tokenExpiresAt })
        .where(and(eq(t.id, id), isNull(t.verifiedAt)))
        .returning({ id: t.id });
      return rows.length === 1;
    },

    async consumeToken(email, tokenHash, now, executor) {
      const rows = await (executor ?? db)
        .update(t)
        .set({ consumedAt: now })
        .where(
          and(
            eq(t.email, email),
            eq(t.tokenHash, tokenHash),
            isNull(t.consumedAt),
            gt(t.tokenExpiresAt, now)
          )
        )
        .returning({ id: t.id });
      return rows.length === 1;
    },

    async deleteExpired(before) {
      const rows = await db
        .delete(t)
        .where(
          and(lt(t.expiresAt, before),
            or(isNull(t.tokenExpiresAt),
              lt(t.tokenExpiresAt, before))),
        )
        .returning({ id: t.id });
      return rows.length
    }
  }
}