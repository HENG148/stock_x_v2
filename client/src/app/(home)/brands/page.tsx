import { BrandsView } from "@/src/features/brand/components/brandView";
import { Suspense } from "react";

export default function BrandPage() {
  return (
    <main className="mx-auto max-w-300 px-5 py-8">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">Brands</h1>
      <Suspense fallback={<p className="text-sm text-gray-500">Loading brands...</p>}>
        <BrandsView />
      </Suspense>
    </main>
  )
}