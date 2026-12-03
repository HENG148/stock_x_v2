import { api } from "@/src/lib/api";
import { SessionUser } from "@/src/types/api";
import { LoginInput } from "../auth.types";

export const authService = {
  async me(): Promise<SessionUser> {
    const { user } = await api<{ user: SessionUser }>("/auth/me");
    return user;
  },

  login: (input: LoginInput) => api<void>("/auth/login", {
    method: "POST",
    body: input
  })
}