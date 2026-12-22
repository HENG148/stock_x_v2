function parse(href: string) {
  const [path = "", query = ""] = href.split("?");
  return {
    path,
    params: [...new URLSearchParams(query).entries()]
  }
}

export function findActiveHref(
  hrefs: string[],
  pathname: string,
  search: URLSearchParams,
): string | undefined {
  let best: { href: string; score: number } | undefined;

  for (const href of hrefs) {
    const { path, params } = parse(href);
    const pathMatches = pathname === path || pathname.startsWith(`${path}/`);
    if (!pathMatches || !params.every(([key, value]) => search.get(key) === value)) continue;

    const score = path.length * 1000 + params.length;
    if (!best || score > best.score) best = { href, score };
  }
  return best?.href;
}