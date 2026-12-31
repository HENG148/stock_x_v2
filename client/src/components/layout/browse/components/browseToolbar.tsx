import Link from "next/link";
import type { ReactNode } from "react";

interface BrowseToolbarProps {
  title: string;
  total?: number;
  children: ReactNode;
}

export function BrowseToolbar({ title, total, children }: BrowseToolbarProps) {
  return (
    <div className="mb-5 flex items-center justify-between gap-3">
      <div>
        <nav aria-label="Breadcrumb" className="flex gap-2 text-sm text-gray-600">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <span>/</span>
          <span aria-current="page" className="underline underline-offset-4">
            {title}
          </span>
        </nav>
        <p className="mt-1 min-h-4 text-xs text-gray-500">
          {total !== undefined && `${total} ${total === 1 ? "product" : "products"}`}
        </p>
      </div>
      {children}
    </div>
  );
}