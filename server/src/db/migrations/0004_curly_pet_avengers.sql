ALTER TABLE "email_verification_codes" ADD COLUMN "salt" varchar(32) NOT NULL;--> statement-breakpoint
ALTER TABLE "email_verification_codes" ADD COLUMN "verified_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "email_verification_codes" ADD COLUMN "token_hash" varchar(64);--> statement-breakpoint
ALTER TABLE "email_verification_codes" ADD COLUMN "token_expires_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "email_verification_codes" ADD COLUMN "consumed_at" timestamp with time zone;