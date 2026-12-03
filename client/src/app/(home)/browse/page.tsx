import { BrowseSkeleton } from '@/src/components/layout/browse/components/browseSkeleton'
import { BrowseView } from '@/src/components/layout/browse/components/browseView'
import React, { Suspense } from 'react'

export default function Browse() {
  return (
    <Suspense fallback={<BrowseSkeleton />} >
      <BrowseView />
    </Suspense>
  )
}
