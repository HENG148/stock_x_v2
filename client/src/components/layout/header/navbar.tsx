import Link from "next/link";
import { NavLink } from "./navLink";
import CategoryBar from "./categoryBar";
import { Suspense } from "react";
import { NavbarAccount, NavbarAccountSkeleton } from "./navbar-account";
import { connection } from "next/server"
import { NavSearch } from "./navSearch";

export async function Navbar() {
  await connection();

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200">
      <div className="border-b border-gray-100 py-1">
        <div className="max-w-360 mx-auto px-6 h-15 flex items-center gap-5">
          <Link
            href="/"
            className="shrink-0 text-3xl font-extrabold text-[#08a05c] tracking-tight no-underline"
          >
            Infinite.
          </Link>
          <div className="">
            <NavSearch />
          </div>
          <nav className="flex items-center gap-1 shrink-0 ml-auto">
            <NavLink href="/news">News</NavLink>
            <NavLink href="/about">About</NavLink>
            <NavLink href="/help">Help</NavLink>
            <NavLink href="/sell">Sell</NavLink>

            <Suspense fallback={<NavbarAccountSkeleton />}>
              <NavbarAccount />
            </Suspense>
          </nav>
        </div>
      </div>
      <Suspense fallback={<div aria-hidden className="h-10" />}>
        <CategoryBar />
      </Suspense>
    </header>
  )
}