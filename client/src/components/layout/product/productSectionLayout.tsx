"use client"

import { ReactNode } from 'react'
import { InfoTooltip } from '../../ui/infoTooltip';
import Link from 'next/link';

interface RecommendLayoutProps {
  title: string;
  tooltip?: string;
  seeAllHref?: string;
  children: ReactNode;
}

export default function ProductsSectionLayout({ title, tooltip, seeAllHref, children}: RecommendLayoutProps) {
  return (
    <>
      <section className='mx-auto max-w-350 px-6 py-5'>
        <header className='mb-6 flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <h2 className='text-[19px] font-semibold tracking-tight text-gray-900'>{title}</h2>
            {tooltip && <InfoTooltip text={tooltip} />}
          </div>
          {seeAllHref && (
            <Link
              href={seeAllHref}
              className='group flex items-center gap-1.5 text-sm font-semibold text-gray-900 no-underline transition-colors hover:text-gray-600'
            >
              See all
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          )}
        </header>
        {children}
      </section>
    </>
  )
}
