import { Footer } from "@/src/components/layout/footer/footer";
import { Navbar } from "@/src/components/layout/header/navbar";
import { NavbarAccountSkeleton } from "@/src/components/layout/header/navbar-account";
import { Suspense } from "react";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Suspense fallback={<NavbarAccountSkeleton />}>
        <Navbar />
      </Suspense>
      {children}
      <Footer />
    </>
  )
}