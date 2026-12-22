import Link from "next/link";

interface PaginationProps {
  page: number;
  total: number;
  pageSize: number;
  hrefFor: (page: number) => string;
  // basePath: string
}

export function Pagination({ page, total, pageSize, hrefFor }: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  if (totalPages === 1) return null;

  return (
    <nav className="mt-8 flex items-center justify-center gap-3" aria-label="Pagination">
      {page > 1 ? (
        <Link href={hrefFor(page - 1)} className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-700 no-underline hover:bg-gray-100">Previous</Link>
      ) : (
        <span className="rounded-lg border border-gray-100 px-3 py-1.5 text-sm font-medium text-gray-300">Previous</span>
      )}
      <span className="text-sm text-gray-600">Page {page} of {totalPages}</span>
      {page < totalPages ? (
        <Link href={hrefFor(page + 1)} className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-700 no-underline hover:bg-gray-100">Next</Link>
      ) : (
        <span className="rounded-lg border border-gray-100 px-3 py-1.5 text-sm font-medium text-gray-300">Next</span>
      )}
    </nav>
  );
}