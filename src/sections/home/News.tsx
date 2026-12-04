import { Photo } from '@/components/Photo'
import { Section } from '@/components/Section'
import { SplitLines } from '@/components/Split'
import { kabarIntro } from '@/content/home'
import { formatPostDate, posts } from '@/content/posts'
import { cn } from '@/lib/cn'

/** Kabar dari lapangan: 3 kartu zig-zag. Halaman Kabar menyusul, jadi kartu belum berupa tautan. */
export function News() {
  return (
    <Section tone="light" id="kabar" className="wrap pt-24 lg:pt-40">
      <h2 data-rv className="mask t-h2-sm m-0">
        <SplitLines lines={kabarIntro.title} />
      </h2>
      <div className="mt-12 grid grid-cols-1 items-start gap-10 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
        {posts.map((k, i) => (
          <article key={k.slug} data-rv className={cn(i === 1 && 'lg:mt-24')}>
            <Photo src={k.image} ratio="4/3" sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw" />
            <div className="rv" style={{ transitionDelay: '.3s' }}>
              <span className="mt-5 block font-mono text-xs text-muted">
                {k.category} · <time dateTime={k.date}>{formatPostDate(k.date)}</time>
              </span>
              <h3 className="mt-2.5 mb-0 text-[22px] leading-[1.25] font-normal tracking-[-0.02em]">{k.title}</h3>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
