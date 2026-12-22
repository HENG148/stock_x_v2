export function ProductSkeleton() {
  return (
    <main aria-busy className="min-h-screen bg-white">
      <div className="mx-auto max-w-300 px-6 py-6">
        <div className="h-4 w-48 animate-pulse rounded bg-gray-100" />
        <div className="mt-4 grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div className="aspect-square animate-pulse rounded-xl bg-gray-100" />
          <div className="space-y-4">
            <div className="h-5 w-24 animate-pulse rounded bg-gray-100" />
            <div className="h-8 w-3/4 animate-pulse rounded bg-gray-100" />
            <div className="h-24 animate-pulse rounded-xl bg-gray-100" />
          </div>
        </div>
      </div>
    </main>
  );
}