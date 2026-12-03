import "server-only";
import { cookies } from "next/headers"
import { cache } from "react";
import { SessionUser } from "../types/api";

export const getCurrentUser = cache(async (): Promise<SessionUser | null> => {
  const cookieHeader = (await cookies()).toString();
  if (!cookieHeader) return null;

  try {
    const res = await fetch(`${process.env.API_URL}/api/v1/auth/me`, {
      headers: { cookie: cookieHeader },
      cache: "no-cache",
    });
    if (!res.ok) return null;
    const body = (await res.json()) as { user: SessionUser };
    return body.user;
  } catch {
    return null;
  }
})