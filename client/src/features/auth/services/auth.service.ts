import { api } from "@/src/lib/api";
import { SessionUser } from "@/src/types/api";
import { LoginInput, RegisterInput, SendCodeInput, SendCodeResult, VerifyCodeInput, VerifyCodeResult } from "../auth.types";

export const authService = {
  async me(): Promise<SessionUser> {
    const { user } = await api<{ user: SessionUser }>("/auth/me");
    return user;
  },

  login: (input: LoginInput) => api<void>("/auth/login", {
    method: "POST",
    body: input
  }),

  logout: () => api<void>("/auth/logout", {
    method: "POST"
  }),

  sendCode: (input: SendCodeInput) => api<SendCodeResult>("/auth/register/send-code", {
    method: "POST",
    body: input
  }),

  verifyCode: (input: VerifyCodeInput) => api<VerifyCodeResult>("/auth/register/verify-code", {
    method: "POST",
    body: input
  }),

  register: (input: RegisterInput) => api<void>("/auth/register", {
    method: "POST",
    body: input
  })
}