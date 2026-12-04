import { Accordion } from '@/components/Accordion'
import { Section } from '@/components/Section'
import { SplitLines } from '@/components/Split'
import type { Faq } from '@/content/types'

/** FAQ proyek: 3 pertanyaan, accordion. */
export function ProjectFaq({ faqs }: { faqs: Faq[] }) {
  return (
    <Section tone="light" aria-labelledby="faq-proyek" className="wrap grid gap-10 pt-24 lg:grid-cols-2 lg:pt-[176px]">
      <h2 id="faq-proyek" data-rv className="mask t-h2-sm m-0">
        <SplitLines lines={['Tentang', 'proyek ini']} />
      </h2>
      <div data-rv>
        <div className="rv">
          <Accordion items={faqs} />
        </div>
      </div>
    </Section>
  )
}
