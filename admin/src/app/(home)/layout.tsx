import { AdminSidebar } from "@/src/components/layouts/adminSidebar";
import { AdminGuard } from "@/src/features/admin/components/adminGuard";
import { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <AdminGuard>
      <div className="flex min-h-screen">
        <AdminSidebar />
        <main className="min-w-0 flex-1 p-6">{children}</main>
      </div>
    </AdminGuard>
  )
}