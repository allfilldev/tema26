import { Accordion } from '@/components/Accordion'
import { Section } from '@/components/Section'
import { SplitLines } from '@/components/Split'
import { faqTitle, homeFaqs } from '@/content/home'

/** FAQ Beranda: 5 pertanyaan. */
export function HomeFaq() {
  return (
    <Section tone="light" className="wrap grid grid-cols-1 gap-10 pt-24 lg:grid-cols-2 lg:pt-40">
      <h2 data-rv className="mask t-h2-sm m-0">
        <SplitLines lines={faqTitle} />
      </h2>
      <div data-rv className="rv">
        <Accordion items={homeFaqs} />
      </div>
    </Section>
  )
}
