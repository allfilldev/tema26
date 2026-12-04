import { Section } from '@/components/Section'
import { SplitLines } from '@/components/Split'
import { WaForm } from '@/components/WaForm'
import { Accordion } from '@/components/Accordion'
import { contactFaq, contactForm as d } from '@/content/contact'

/** Form pesan dengan pilihan topik. `id="form"` dituju CTA "Daftar minat" dari halaman Proyek. */
export function KontakForm() {
  return (
    <Section id="form" tone="light" className="wrap grid grid-cols-1 items-start gap-10 pt-24 lg:grid-cols-2 lg:pt-44">
      <div data-rv>
        <h2 className="mask t-h2-sm m-0">
          <SplitLines lines={d.heading} />
        </h2>
        <p className="rv m-0 mt-8 max-w-[460px] text-lg leading-[1.4] text-body md:text-xl" style={{ transitionDelay: '.15s' }}>
          {d.lead}
        </p>
      </div>
      <WaForm title={d.title} fields={d.fields} intro={d.intro} rv="form" />
    </Section>
  )
}

/** FAQ sebelum menghubungi. */
export function KontakFaq() {
  return (
    <Section tone="light" className="wrap grid grid-cols-1 gap-10 py-24 lg:grid-cols-2 lg:py-44">
      <h2 data-rv className="mask t-h2-sm m-0">
        <SplitLines lines={contactFaq.heading} />
      </h2>
      <div data-rv className="rv" style={{ transitionDelay: '.1s' }}>
        <Accordion items={contactFaq.items} />
      </div>
    </Section>
  )
}
