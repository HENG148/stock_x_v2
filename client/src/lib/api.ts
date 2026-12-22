import { env } from "@/src/config/env";

type Method = "GET" | "POST" | "PATCH" | "PUT" | "DELETE";

interface RequestOptions {
  method?: Method;
  query?: Record<string, string | number | undefined>;
  body?: unknown;
  signal?: AbortSignal;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface Page<T> {
  items: T[];
  pagination: Pagination;
}

export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isPagination(value: unknown): value is Pagination {
  return (
    isRecord(value) &&
    typeof value.page === "number" &&
    typeof value.limit === "number" &&
    typeof value.total === "number" &&
    typeof value.totalPages === "number"
  );
}

/** Reads the message from { message }, { error: "text" } or { error: { message } }. */
function messageFrom(detail: unknown): string {
  if (isRecord(detail)) {
    if (typeof detail.message === "string" && detail.message) return detail.message;
    if (typeof detail.error === "string" && detail.error) return detail.error;
    if (
      isRecord(detail.error) &&
      typeof detail.error.message === "string" &&
      detail.error.message
    ) {
      return detail.error.message;
    }
  }
  return "Request failed.";
}

async function request(
  path: string,
  { method = "GET", query, body, signal }: RequestOptions,
): Promise<unknown> {
  const url = new URL(`/api/v1${path}`, env.apiUrl);
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined && value !== "") url.searchParams.set(key, String(value));
  }

  const res = await fetch(url, {
    method,
    signal,
    credentials: "include",
    headers: body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  if (!res.ok) {
    const detail: unknown = await res.json().catch(() => null);
    throw new ApiError(res.status, messageFrom(detail));
  }

  const text = await res.text();
  if (!text) return undefined;

  try {
    return JSON.parse(text);
  } catch {
    throw new ApiError(res.status, "Unexpected response from the server.");
  }
}

export async function api<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const json = await request(path, options);
  return (isRecord(json) && "data" in json ? json.data : json) as T;
}

export async function apiPage<T>(path: string, options: RequestOptions = {}): Promise<Page<T>> {
  const json = await request(path, options);
  if (!isRecord(json) || !Array.isArray(json.data) || !isPagination(json.meta)) {
    throw new ApiError(500, "Unexpected response from the server.");
  }
  return { items: json.data as T[], pagination: json.meta };
}

export function errorMessage(err: unknown, byStatus: Record<number, string> = {}): string {
  if (!(err instanceof ApiError))
    return "Can't reach the server. Check your connection and try again.";
  const custom = byStatus[err.status];
  if (custom) return custom;
  if (err.status === 429) return "Too many attempts. Please wait a moment and try again.";
  if (err.status >= 500) return "Something went wrong on our side. Please try again.";
  return err.message;
}