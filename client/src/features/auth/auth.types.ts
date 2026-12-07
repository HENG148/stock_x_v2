import z from "zod";
import { codeStepSchema, infoStepSchema, loginSchema, passwordStepSchema } from "./schemas";

export interface SessionUser {
  id: string;
  name: string;
  emai: string;
  role: "customer" | "admin";
}

export interface SendCodeInput {
  email: string;
}

export interface SendCodeResult {
  resendAvailableInSeconds: number;
}

export interface VerifyCodeInput {
  email: string;
  code: string;
}

export interface VerifyCodeResult {
  verificationToken: string;
  expiredInSeconds: number;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  verificationToken: string
}

export type LoginInput = z.infer<typeof loginSchema>;
export type InfoStepValues = z.infer<typeof infoStepSchema>;
export type CodeStepValues = z.infer<typeof codeStepSchema>;
export type PasswordStepValues = z.infer<typeof passwordStepSchema>;