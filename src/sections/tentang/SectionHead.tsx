import { SplitLines } from '@/components/Split'
import { cn } from '@/lib/cn'

/** Judul section per baris di kiri dan paragraf pengantar di kanan (pola mockup Tentang). */
export function SectionHead({ title, lead, size = 'lg', className }: { title: readonly string[]; lead: string; size?: 'lg' | 'sm'; className?: string }) {
  return (
    <div data-rv className={cn('flex flex-wrap items-end justify-between gap-x-10 gap-y-6', className)}>
      <h2 className={cn('mask m-0', size === 'lg' ? 't-h2' : 't-h2-sm')}>
        <SplitLines lines={title} />
      </h2>
      <p className="rv m-0 max-w-[420px] text-lg leading-[1.35] text-body md:text-xl" style={{ transitionDelay: '.2s' }}>
        {lead}
      </p>
    </div>
  )
}
