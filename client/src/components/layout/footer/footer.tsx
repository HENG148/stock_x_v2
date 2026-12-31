import Link from "next/link";
import { FOOTER_COLS, footerHref } from "./footerLink";

export function Footer() {
  return (
    <footer className="bg-gray-100 px-8 py-10 text-xs text-gray-500">
      <div className="mx-auto max-w-350">
        <p className="mb-8 text-2xl font-semibold text-gray-900">StockX.</p>

        <nav
          aria-label="Footer"
          className="mb-8 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-8"
        >
          {FOOTER_COLS.map((col) => (
            <div key={col.title}>
              <p className="mb-2 text-xs font-semibold text-gray-900">{col.title}</p>
              {col.links.map((link) => (
                <Link
                  key={link.label}
                  href={footerHref(col, link)}
                  className="block leading-loose no-underline hover:text-gray-900"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gray-200 py-5 text-[11px]">
          <span>Cambodia &nbsp;|&nbsp; English &nbsp;|&nbsp; $ USD</span>
          <span>© StockX. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}