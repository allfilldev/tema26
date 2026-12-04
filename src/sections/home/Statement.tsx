import Image from 'next/image'
import { Button } from '@/components/Button'
import { Section } from '@/components/Section'
import { SplitWords } from '@/components/Split'
import { statement } from '@/content/home'

/** Statement: foto parallax, judul per kata, tombol ke /tentang. */
export function Statement() {
  return (
    <Section
      tone="dark"
      className="relative mt-24 flex h-[640px] flex-col items-center justify-center overflow-hidden px-5 text-center md:px-10 lg:mt-[176px] lg:h-[820px]"
    >
      <div className="plx absolute inset-x-0 -inset-y-[60px] bg-dark-3">
        <Image src={statement.image} alt="" fill sizes="100vw" className="object-cover" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-ink/42" />
      <div data-rv className="relative flex flex-col items-center gap-10">
        <h2 className="mask m-0 max-w-[1100px] text-[clamp(48px,8vw,128px)] leading-[0.95] font-normal tracking-[-0.05em]">
          <SplitWords text={statement.text} />
        </h2>
        <div className="rv" style={{ transitionDelay: '.6s' }}>
          <Button href={statement.cta.href} variant="light" size="lg" className="min-w-[240px] gap-16 text-[17px]">
            {statement.cta.label}
          </Button>
        </div>
      </div>
    </Section>
  )
}
