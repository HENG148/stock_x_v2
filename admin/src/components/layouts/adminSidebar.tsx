"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [{ href: "/products", label: "Products" }];

export function AdminSidebar() {
  const pathname = usePathname();
  
  return (
    <aside className="w-56 shrink-0 border-r border-gray-200 p-4">
      <p className=" mb-4 px-3 text-sm font-bold text-gray-900">Admin</p>
      <nav className="flex flex-col gap-1">
        {LINKS.map((li) => (
          <Link key={li.href}
            href={li.href}
          className={`rounded-lg px-3 py-2 text-sm font-medium no-underline ${
              pathname.startsWith(li.href) ? "bg-gray-900 text-white" : "text-gray-700 hover:bg-gray-100"
              }`}
          >
            {li.label}
          </Link>
        ))}
      </nav>
    </aside>
  )
}