import { Skeleton } from "@/src/components/ui/skeleton";

export function ProductCardSkeleton() {
  return (
    <div aria-hidden className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <Skeleton className=" aspect-square rounded-none" />
      <div className="space-y-2 p-3">
        <Skeleton className="h-2.5 w-12" />
        <Skeleton className="h-3.5 w-full" />
        <Skeleton className="h-2.5 w-2/3" />
        <Skeleton className="mt-3 h-2.5 w-14" />
        <Skeleton className="h-4 w-20" />
      </div>
    </div>
  )
}