import { SplitLines } from '@/components/Split'
import { cn } from '@/lib/cn'

type SectionHeadProps = {
  heading: readonly string[]
  lead: string
  /** `lg` = t-h2, `sm` = t-h2-sm. */
  size?: 'lg' | 'sm'
  tone?: 'light' | 'dark'
  className?: string
}

/** Judul per baris di kiri dan paragraf pengantar di kanan, satu pemicu reveal. Dipakai Kemitraan dan Kontak. */
export function SectionHead({ heading, lead, size = 'lg', tone = 'light', className }: SectionHeadProps) {
  return (
    <div data-rv className={cn('flex flex-col justify-between gap-8 md:flex-row md:flex-wrap md:items-end md:gap-10', className)}>
      <h2 className={cn('mask m-0', size === 'lg' ? 't-h2' : 't-h2-sm')}>
        <SplitLines lines={heading} />
      </h2>
      <p
        className={cn(
          'rv m-0 max-w-[420px] text-lg md:text-xl',
          tone === 'dark' ? 'leading-[1.4] text-dark-soft' : 'leading-[1.35] text-body',
        )}
        style={{ transitionDelay: '.2s' }}
      >
        {lead}
      </p>
    </div>
  )
}
