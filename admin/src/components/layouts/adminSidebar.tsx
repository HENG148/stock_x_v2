"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LINKS } from "@/src/constants/navigation";
import { LogoutButton } from "@/src/features/auth/components/logoutButton";
import { ThemeToggle } from "../themes/themeToggle";

export function AdminSidebar() {
  const pathname = usePathname();
  
    return (
    <aside className="flex min-h-screen w-56 shrink-0 flex-col border-r border-border p-4">
      <Link href="/" className="mb-4 px-3 text-base font-bold text-foreground">
        Admin
      </Link>

      <nav className="mt-3 flex flex-col gap-1">
        {LINKS.map((li) => (
          <Link
            key={li.href}
            href={li.href}
            className={`rounded-lg px-3 py-2 text-sm font-medium no-underline ${
              pathname.startsWith(li.href)
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted"
            }`}
          >
            {li.label}
          </Link>
        ))}
      </nav>
      <div className="mt-auto flex flex-col gap-3 ">
        <ThemeToggle />
        <div className="border-t border-border pt-3">
          <LogoutButton />
        </div>
      </div>
    </aside>
  );
}