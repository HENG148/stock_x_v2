"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLogout } from "@/src/features/auth/hooks/useLogout";

interface AvatarMenuProps {
  name: string;
  email: string;
  role: "customer" | "admin";
}

export function AvatarMenu({ name, email, role }: AvatarMenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const logout = useLogout();

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  function handleLogout() {
    logout.mutate(undefined, {
      onSuccess: () => {
        setOpen(false);
        router.push("/");
      },
    });
  }

  const initial = (name.trim()[0] ?? "?").toUpperCase();
  const itemClass = "block w-full text-left px-4 py-2 text-sm text-gray-800 hover:bg-gray-50 no-underline";

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label="Account menu"
        onClick={() => setOpen((o) => !o)}
        className="w-9 h-9 rounded-full bg-gray-900 text-white text-sm font-bold flex items-center justify-center"
      >
        {initial}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-60 rounded-xl border border-gray-200 bg-white shadow-lg py-1">
          <div className="px-4 py-2.5 border-b border-gray-100">
            <p className="text-sm font-semibold text-gray-900 truncate">{name}</p>
            <p className="text-xs text-gray-500 truncate">{email}</p>
          </div>
          <Link href="/profile" className={itemClass} onClick={() => setOpen(false)}>Profile</Link>
          <Link href="/orders" className={itemClass} onClick={() => setOpen(false)}>My orders</Link>
          <Link href="/bids" className={itemClass} onClick={() => setOpen(false)}>My bids</Link>
          <Link href="/listings" className={itemClass} onClick={() => setOpen(false)}>My listings</Link>
          <Link href="/watchlist" className={itemClass} onClick={() => setOpen(false)}>Watchlist</Link>
          {role === "admin" && (
            <Link href="/admin" className={itemClass} onClick={() => setOpen(false)}>Admin</Link>
          )}
          <button
            type="button"
            disabled={logout.isPending}
            onClick={handleLogout}
            className={`${itemClass} border-t border-gray-100 disabled:opacity-50`}
          >
            {logout.isPending ? "Logging out..." : "Log out"}
          </button>
          {logout.isError && (
            <p role="alert" className="px-4 pb-2 text-xs text-red-600">
              Couldn&apos;t log out. Please try again.
            </p>
          )}
        </div>
      )}
    </div>
  );
}