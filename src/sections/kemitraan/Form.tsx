import { Section } from '@/components/Section'
import { SplitLines } from '@/components/Split'
import { WaForm } from '@/components/WaForm'
import { partnerForm as d } from '@/content/partners'
import { site } from '@/content/site'

/** Form kemitraan: judul dan kontak di kiri, WaForm di kanan. */
export function KemitraanForm() {
  const c = site.contact
  const info = [
    { label: 'WhatsApp', value: c.whatsappDisplay },
    { label: 'Email', value: c.email },
    { label: 'Kantor', value: c.address },
  ]
  return (
    <Section id="form" tone="light" className="wrap grid grid-cols-1 items-start gap-10 py-24 lg:grid-cols-2 lg:py-44">
      <div data-rv>
        <h2 className="mask t-h2-sm m-0">
          <SplitLines lines={d.heading} />
        </h2>
        <p className="rv m-0 mt-8 max-w-[460px] text-lg leading-[1.4] text-body md:text-xl" style={{ transitionDelay: '.15s' }}>
          {d.lead}
        </p>
        <dl className="rv m-0 mt-12 grid max-w-[460px] gap-5 text-base" style={{ transitionDelay: '.25s' }}>
          {info.map((r) => (
            <div key={r.label}>
              <dt className="text-[13px] text-[#73767B]">{r.label}</dt>
              <dd className="m-0 mt-1 leading-[1.45]">{r.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <WaForm title={d.title} fields={d.fields} intro={d.intro} rv="form" />
    </Section>
  )
}
