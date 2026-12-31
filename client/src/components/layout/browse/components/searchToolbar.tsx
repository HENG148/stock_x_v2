import Link from "next/link";
import type { ReactNode } from "react";

interface SearchToolbarProps {
  query: string;
  total?: number;
  urlParams: Record<string, string>;
  basePath: string;
  children: ReactNode;
}

export function SearchToolbar({ query, total, urlParams, basePath, children }: SearchToolbarProps) {
  const rest = new URLSearchParams(urlParams);
  rest.delete("s");
  const path = basePath === "/search" ? "/browse" : basePath;
  const removeHref = rest.size > 0 ? `${path}?${rest}` : path
  // const removeHref = rest.size > 0 ? `${basePath}?${rest}` : basePath;

  return (
    <div className="mb-5 flex items-start justify-between gap-3">
      <div>
        <nav aria-label="Breadcrumb" className="flex gap-2 text-sm text-gray-600">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <span>/</span>
          <span aria-current="page" className="underline underline-offset-4">
            Search
          </span>
        </nav>
        <h1 className="mt-2 min-h-7 text-lg text-gray-900">
          {total !== undefined && (
            <>
              Browse <strong>{total}</strong> {total === 1 ? "result" : "results"} for &quot;{query}&quot;
            </>
          )}
        </h1>
        <div className="mt-2 flex flex-wrap gap-2">
          <Link href="/browse" className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-900 hover:bg-gray-200">
            Clear All
          </Link>
          <Link href={removeHref} aria-label={`Remove search ${query}`} className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-900 hover:bg-gray-200">
            Search: &quot;{query}&quot; ✕
          </Link>
        </div>
      </div>
      {children}
    </div>
  );
}