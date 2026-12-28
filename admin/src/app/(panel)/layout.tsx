import { AdminSidebar } from "@/src/components/layouts/adminSidebar";
import { AdminGuard } from "@/src/features/admin/components/adminGuard";
import { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <AdminGuard>
      <div className="bg-background text-foreground flex h-screen overflow-hidden">
        <AdminSidebar />
        <main className="min-w-0 flex-1 p-6 overflow-y-auto">{children}</main>
      </div>
    </AdminGuard>
  )
}