import { Button } from '@/components/Button'
import { Photo } from '@/components/Photo'
import { Section } from '@/components/Section'
import { SplitWords } from '@/components/Split'
import { company } from '@/content/company'

/** CTA penutup di atas foto parallax. */
export function TentangCta() {
  const { cta } = company
  return (
    <Section
      tone="dark"
      className="relative mt-24 flex h-[600px] flex-col items-center justify-center gap-10 overflow-hidden px-5 text-center text-paper md:px-10 lg:mt-44 lg:h-[720px]"
    >
      <div className="absolute inset-0">
        <Photo src={cta.image} sizes="100vw" clip={false} parallax overlay="full" className="h-full" />
      </div>
      <div data-rv className="relative flex flex-col items-center gap-10">
        <h2 className="mask t-h2 m-0 max-w-[1000px] md:text-[clamp(56px,7vw,112px)]">
          <SplitWords text={cta.title} step={0.07} />
        </h2>
        <div className="rv flex flex-wrap justify-center gap-3" style={{ transitionDelay: '.5s' }}>
          <Button href={cta.primary.href} variant="light" size="lg">
            {cta.primary.label}
          </Button>
          <Button href={cta.secondary.href} variant="glass" size="lg">
            {cta.secondary.label}
          </Button>
        </div>
      </div>
    </Section>
  )
}
