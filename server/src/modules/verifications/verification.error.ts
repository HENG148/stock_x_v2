import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";

export type VerificationErrorCode = "INVALID_CODE" | "TOO_MANY_ATTEMPTS" | "TOO_MANY_REQUESTS" | "INVALID_VERIFICATION_TOKEN";

const STATUS: Record<VerificationErrorCode, number> = {
  INVALID_CODE: 400,
  TOO_MANY_ATTEMPTS: 429,
  TOO_MANY_REQUESTS: 429,
  INVALID_VERIFICATION_TOKEN: 400
}

interface ErrorDetails {
  retryAfterSecond?: number;
  attemptsRemaining?: number;
}

export class VerificationError extends Error {
  readonly code: VerificationErrorCode;
  readonly status: number;
  readonly retryAfterSeconds?: number;
  readonly attepmtsRemaining?: number;

  constructor(code: VerificationErrorCode, message:string, details: ErrorDetails = {}) {
    super(message);
    this.name = "VerificationError";
    this.code = code;
    this.status = STATUS[code];
    this.retryAfterSeconds = details.retryAfterSecond;
    this.attepmtsRemaining = details.attemptsRemaining;
  }
}

export function verificationErrorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  next: NextFunction
): void{
  if (err instanceof ZodError) {
    res.status(400).json({
      message: "Invalid request",
      issues: err.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message
      }))
    })
    return
  }

  if (err instanceof VerificationError) {
    if (err.retryAfterSeconds) res.setHeader("Retry-After", String(err.retryAfterSeconds));
    res.status(err.status).json({
      code: err.code,
      message: err.message,
      retryAfterSeconds: err.retryAfterSeconds,
      attemptsRemaining: err.attepmtsRemaining,
    });
    return;
  }
  next(err);
}