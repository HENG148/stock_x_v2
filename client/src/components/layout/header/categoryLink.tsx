"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";

export interface BarLink {
  href: string;
  label: string;
  accent?: boolean;
}

function isActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function CategoryBarLinks({ links }: { links: BarLink[] }) {
  const pathname = usePathname();
  if (links.length === 0) return null;

  return (
    <nav aria-label="Categories" className="bg-white">
      <div className="max-w-360 mx-auto px-6 flex items-center overflow-x-auto scrollbar-hide">
        {links.map((link) => {
          const active = isActive(pathname, link.href);
          const base =
            "shrink-0 px-4 py-3 text-[14px] whitespace-nowrap no-underline border-b-2 transition-colors";
          const tone = link.accent
            ? `font-semibold text-[#d4380d] ${
                active ? "border-[#d4380d]" : "border-transparent hover:border-[#d4380d]"
              }`
            : `font-medium ${
                active
                  ? "text-gray-900 border-gray-900"
                  : "text-gray-600 border-transparent hover:text-gray-900 hover:border-gray-900"
              }`;

          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={`${base} ${tone}`}
            >
              {link.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}