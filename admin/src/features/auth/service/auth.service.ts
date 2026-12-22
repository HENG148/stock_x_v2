import { api } from "@/src/lib/api";
import { LoginInput, SessionUser } from "../auth.types";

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
  })
}