export const OTHER_KEY = "#";
export const LETTERS = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));

export function groupBrands(brands: readonly string[]): Map<string, string[]>{
  const groups = new Map<string, string[]>();
  for (const name of [...brands].sort((a, b) => a.localeCompare(b))) {
    const first = name.trim().charAt(0).toUpperCase();
    const key = LETTERS.includes(first) ? first : OTHER_KEY;
    groups.set(key, [...(groups.get(key) ?? []), name]);
  }
  return groups;
}

export function parseLetter(value: string | null): string {
  const upper = value?.toUpperCase() ?? "";
  return LETTERS.includes(upper) || upper === OTHER_KEY ? upper : "A";
}