import { Suspense } from 'react'
import type { Category } from '@/src/types/api'
import { NAV_LINKS } from '@/src/types/types'
import CategoryBarLinks, { type BarLink } from './categoryLink'

async function getTopCategories(): Promise<Category[]> {
  const base = process.env.API_URL
  if (!base) {
    console.error('[CategoryBar] API_URL is not set')
    return []
  }

  const url = `${base}/api/v1/categories`
  try {
    const res = await fetch(url, { next: { revalidate: 300 } })
    if (!res.ok) {
      console.error(`[CategoryBar] ${url} responded ${res.status}`)
      return []
    }

    const body = (await res.json()) as
      | Category[]
      | { items?: Category[]; data?: Category[] }
    const list = Array.isArray(body) ? body : (body.items ?? body.data ?? [])

    return Array.isArray(list) ? list.filter((c) => !c.parentId) : []
  } catch (err) {
    console.error(`[CategoryBar] could not load ${url}`, err)
    return []
  }
}

export default async function CategoryBar() {
  const categories = await getTopCategories()

  const categoryLinks: BarLink[] = categories.map((c) => ({
    href: `/categories/${c.slug}`,
    label: c.name,
  }))

  const accentLinks: BarLink[] = NAV_LINKS.map((l) => ({
    href: l.href,
    label: l.label,
    accent: l.accent
  }))

  return (
    <Suspense fallback={<div className="h-11.5" aria-hidden />}>
      {/* <CategoryBarLinks links={[...categoryLinks, ...accentLinks]} /> */}
      <CategoryBarLinks links={accentLinks} />
    </Suspense>
  )
}