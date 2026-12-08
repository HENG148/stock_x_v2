"use client"

import { useRouter } from "next/navigation";
import { ReactNode, useEffect } from "react";
import { useSession } from "../../auth/hooks/useSession";

export function AdminGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { user, isLoading } = useSession();
  const isAdmin = user?.role === "admin";

  useEffect(() => {
    if (!isLoading && !isAdmin) router.replace("/login");
  }, [isLoading, isAdmin, router]);

  if (isLoading) return <p className="p-6 text-sm text-gray-500">Checking access...</p>;
  if (!isAdmin) return null;
  return <>{children}</>
}