import { cn } from '@/lib/cn'

type SectionProps = React.HTMLAttributes<HTMLElement> & {
  tone?: 'light' | 'dark'
  as?: 'section' | 'div' | 'footer'
}

/** Section dengan `data-tone` agar Header berganti warna (PRD 5). Section gelap otomatis berlatar hitam. */
export function Section({ tone = 'light', as: Tag = 'section', className, children, ...rest }: SectionProps) {
  return (
    <Tag data-tone={tone} className={cn(tone === 'dark' && 'bg-ink text-paper', className)} {...rest}>
      {children}
    </Tag>
  )
}
