import { ApiError } from "./api";

export async function clientApi<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body !== undefined && !(init.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const res = await fetch(`/api/v1${path}`, {
    ...init,
    headers,
    credentials: "same-origin",
  });

  if (!res.ok) {
    const detail = (await res.json().catch(() => null)) as { message?: string } | null;
    throw new ApiError(res.status, detail?.message ?? res.statusText);
  }

  const text = await res.text();
  if (!text) return undefined as T;

  const json = JSON.parse(text) as { data?: T };
  return (json.data !== undefined ? json.data : json) as T;
}

// export async function clientApi<T>(path: string, init?: RequestInit): Promise<T> {
//   const res = await fetch(`/api/v1${path}`, {
//     ...init,
//     credentials: "same-origin",
//     headers: {
//       "Content-Type": "application/json", ...init?.headers
//     }
//   });
//   if (!res.ok) throw new Error(`Request failed: ${res.status}`);
//   if (res.status === 204) return undefined as T;
//   return (await res.json()) as T;
// }