"use client";

import Link from "next/link";
import { AvatarMenu } from "@/src/components/avatarMenu";
import { BellButton } from "@/src/components/ui/bellButton";
import { useSession } from "@/src/features/auth/hooks/useSession";
import { useEffect, useState } from "react";

export function NavbarAccount() {
  const { user, isLoading } = useSession();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if ( !mounted || !isLoading) return <NavbarAccountSkeleton />;

  if (!user) {
    return (
      <>
        <Link
          href="/login"
          className="px-4 py-1.5 rounded-full border-[1.5px] border-gray-800 text-[14px] font-semibold text-gray-900 no-underline hover:bg-gray-50 transition-colors"
        >
          Login
        </Link>
        <Link
          href="/register"
          className="px-4 py-1.5 rounded-full bg-gray-900 text-[14px] font-semibold text-white no-underline hover:bg-gray-700 transition-colors"
        >
          Sign up
        </Link>
      </>
    );
  }

  return (
    <div className="gap-3 flex items-center shrink-0">
      <BellButton />
      <AvatarMenu name={user.name} email={user.email} role={user.role} />
    </div>
  );
}

export function NavbarAccountSkeleton() {
  return <div aria-hidden className="h-8 w-28 rounded-full bg-gray-100 animate-pulse" />;
}