export type UrlParams = Record<string, string | undefined>

export function buildHref(basePath: string, params: UrlParams, overrides: UrlParams = {}): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries({ ...params, ...overrides })) {
    if (value) search.set(key, value);
  }
  const qs = search.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

/** Only allow in-site paths ("/sell"), never "//evil.com" or "https://...". */
export function safeRedirectPath(value: string | null, fallback = "/"): string {
  return value && value.startsWith("/") && !value.startsWith("//") && !value.startsWith("/\\")
    ? value
    : fallback;
}

const money = new Intl.NumberFormat("en-US", {
  style: "currency", currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export function formatPrice(value: string): string {
  return money.format(Number(value));
}