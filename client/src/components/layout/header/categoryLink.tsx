'use client'

import { findActiveHref } from '@/src/lib/activeHref'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'

export interface BarLink {
  href: string
  label: string
  accent?: boolean
}

export default function CategoryBarLinks({ links }: { links: BarLink[] }) {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const activeHref = findActiveHref(
    links.map((link) => link.href),
    pathname,
    searchParams,
  )

  return (
    <nav aria-label="Categories" className="bg-white">
      <div className="max-w-360 mx-auto px-6 flex items-center overflow-x-auto scrollbar-hide">
        {links.map((link) => {
          const active = link.href === activeHref
          const tone = link.accent
            ? `font-semibold text-[#d4380d] px-3.5 ${
                active ? 'border-[#d4380d]' : 'border-transparent hover:border-[#d4380d]'
              }`
            : `font-medium px-4 ${
                active
                  ? 'text-gray-900 border-gray-900'
                  : 'text-gray-600 border-transparent hover:text-gray-900 hover:border-gray-900'
              }`

          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? 'page' : undefined}
              className={`shrink-0 py-3 text-[14.5px] whitespace-nowrap no-underline border-b-2 transition-colors ${tone}`}
            >
              {link.label}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}