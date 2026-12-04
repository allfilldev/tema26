'use client'

import { useId, useState } from 'react'
import { PlusIcon } from './Icons'
import { cn } from '@/lib/cn'
import type { Faq } from '@/content/types'

type AccordionProps = {
  items: Faq[]
  defaultOpen?: number
  tone?: 'light' | 'dark'
  className?: string
}

/** Daftar FAQ buka tutup, satu terbuka sekaligus (PRD 4, 12). Tinggi dianimasikan lewat grid rows. */
export function Accordion({ items, defaultOpen = 0, tone = 'light', className }: AccordionProps) {
  const [open, setOpen] = useState(defaultOpen)
  const base = useId()
  const line = tone === 'dark' ? 'border-dark-2' : 'border-line'
  const answer = tone === 'dark' ? 'text-dark-soft' : 'text-body'
  return (
    <div className={cn('border-t', line, className)}>
      {items.map((item, i) => {
        const isOpen = i === open
        const btnId = `${base}-q${i}`
        const panelId = `${base}-a${i}`
        return (
          <div key={i} className={cn('border-b', line, isOpen && 'open-q')}>
            <h3 className="m-0 text-inherit">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-6 py-7 text-left text-xl font-normal tracking-[-0.02em] md:text-2xl"
              >
                {item.q}
                <PlusIcon className="pl shrink-0" />
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={btnId} className={cn('acc', isOpen && 'open')} inert={!isOpen}>
              <div>
                <p className={cn('m-0 max-w-[720px] pb-8 text-[17px] leading-normal', answer)}>{item.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
