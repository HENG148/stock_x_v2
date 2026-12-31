import { BrowseSkeleton } from "@/src/components/layout/browse/components/browseSkeleton";
import { BrowseView } from "@/src/components/layout/browse/components/browseView";
import { Suspense } from "react";

export default function Search() {
  return (
    <Suspense fallback={<BrowseSkeleton />}>
      <BrowseView />
    </Suspense>
  )
}