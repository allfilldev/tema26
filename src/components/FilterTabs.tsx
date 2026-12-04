'use client'

import { cn } from '@/lib/cn'

type FilterTabsProps<T extends string> = {
  options: readonly T[]
  value: T
  onChange: (v: T) => void
  label: string
  tone?: 'light' | 'dark'
  className?: string
}

/** Tombol filter kotak dengan `aria-pressed` (PRD 12). */
export function FilterTabs<T extends string>({ options, value, onChange, label, tone = 'light', className }: FilterTabsProps<T>) {
  return (
    <div role="group" aria-label={label} className={cn('flex flex-wrap gap-2', className)}>
      {options.map((o) => {
        const on = o === value
        return (
          <button
            key={o}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(o)}
            className={cn(
              'min-h-11 cursor-pointer border px-[18px] py-3 text-[15px] transition-colors duration-300',
              tone === 'light'
                ? on
                  ? 'border-ink bg-ink text-paper'
                  : 'border-line-strong bg-transparent text-ink hover:border-ink'
                : on
                  ? 'border-paper bg-paper text-ink'
                  : 'border-dark-3 bg-transparent text-paper hover:border-paper',
            )}
          >
            {o}
          </button>
        )
      })}
    </div>
  )
}
