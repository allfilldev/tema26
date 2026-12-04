'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { FilterTabs } from '@/components/FilterTabs'
import { ArrowIcon } from '@/components/Icons'
import { cn } from '@/lib/cn'

export type ProjectCard = {
  slug: string
  name: string
  location: string
  status: string
  type: string
  size: string
  price: string
  image: string
  href: string
  label: string
}

const ALL = 'Semua'

/** Filter status dan kartu proyek 2 kolom zig-zag di Beranda. */
export function ProjectList({ projects, statuses }: { projects: ProjectCard[]; statuses: string[] }) {
  const [filter, setFilter] = useState<string>(ALL)
  const list = projects.filter((p) => filter === ALL || p.status === filter)
  return (
    <>
      <div data-rv className="rv mt-12 lg:mt-16">
        <FilterTabs options={[ALL, ...statuses]} value={filter} onChange={setFilter} label="Filter status proyek" />
      </div>
      <p role="status" className="sr-only">
        {list.length} proyek ditampilkan
      </p>
      <div className="mt-12 grid grid-cols-1 items-start gap-x-10 gap-y-16 lg:grid-cols-2 lg:gap-y-[72px]">
        {list.map((p, i) => {
          const external = /^https?:\/\//.test(p.href)
          const linkProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
          return (
            <article key={p.slug} data-rv className={cn('hz', i % 2 === 1 && 'lg:mt-[140px]')}>
              <Link href={p.href} tabIndex={-1} aria-hidden="true" className="relative block" {...linkProps}>
                <div className="clip relative aspect-[4/3] bg-placeholder">
                  <div className="zm absolute inset-0">
                    <Image src={p.image} alt="" fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" />
                  </div>
                </div>
                <span className="absolute top-5 left-5 bg-paper px-2.5 py-2 font-mono text-xs text-ink">{p.status}</span>
              </Link>
              <div className="rv" style={{ transitionDelay: '.25s' }}>
                <div className="mt-6 flex flex-wrap items-start justify-between gap-6">
                  <div>
                    <h3 className="m-0 text-[26px] font-normal tracking-[-0.03em] md:text-[30px]">{p.name}</h3>
                    <p className="mt-2 mb-0 text-base text-muted">{p.location}</p>
                  </div>
                  <Link
                    href={p.href}
                    className="btn inline-flex min-h-11 items-center gap-8 bg-ink px-4 py-3.5 text-[15px] text-paper"
                    aria-label={`${p.label}: ${p.name}`}
                    {...linkProps}
                  >
                    {p.label}
                    <ArrowIcon />
                  </Link>
                </div>
                <dl className="mt-5 mb-0 grid grid-cols-1 gap-4 border-t border-line pt-4 text-[15px] sm:grid-cols-3">
                  <div>
                    <dt className="text-[13px] text-muted">Tipe</dt>
                    <dd className="mt-1 ml-0">{p.type}</dd>
                  </div>
                  <div>
                    <dt className="text-[13px] text-muted">Luas</dt>
                    <dd className="mt-1 ml-0">{p.size}</dd>
                  </div>
                  <div>
                    <dt className="text-[13px] text-muted">Harga</dt>
                    <dd className="mt-1 ml-0">{p.price}</dd>
                  </div>
                </dl>
              </div>
            </article>
          )
        })}
      </div>
    </>
  )
}
