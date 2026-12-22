const HISTORY_KEY = "search_history";
const MAX_HISTORY = 8;

function read(): string[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(HISTORY_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter((h): h is string => typeof h === "string") : [];
  } catch {
    return [];
  }
}

function write(items: string[]): string[] {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(items));
  } catch {
    // Storage can be blocked or full; history is a convenience only.
  }
  return items;
}

export function getHistory(): string[] {
  return read();
}

export function saveHistory(query: string): string[] {
  return write([query, ...read().filter((h) => h !== query)].slice(0, MAX_HISTORY));
}

export function removeHistory(query: string): string[] {
  return write(read().filter((h) => h !== query));
}

export function clearHistory(): string[] {
  return write([]);
}