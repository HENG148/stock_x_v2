import { env } from "../config/env";

type Method = "GET" | "POST" | "PATCH" | "PUT" | "DELETE";

interface RequestOptions {
  method?: Method;
  query?: Record<string, string | number | undefined>;
  body?: unknown;
  signal?: AbortSignal;
}

export class ApiError extends Error {
  readonly status: number;
  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export async function api<T>(
  path: string,
  { method = "GET", query, body, signal}: RequestOptions = {}
): Promise<T> {
  const url = new URL(`/api/v1${path}`, env.apiUrl);
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined && value !== "") url.searchParams.set(key, String(value));
  }

  const res = await fetch(url, {
    method, signal,
    credentials: "include",
    headers: body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  
  if (!res.ok) {
    const detail = (await res.json().catch(() => null)) as { message?: string } | null;
    throw new ApiError(res.status, detail?.message ?? res.statusText);
  }

  // const text = await res.text();
  // return (text ? JSON.parse(text) : undefined) as T;
  
  const text = await res.text();
  if (!text) return undefined as T;

  const json = JSON.parse(text) as { data?: T };
  return (json.data ?? json) as T;
}