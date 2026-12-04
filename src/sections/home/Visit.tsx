import { Button } from '@/components/Button'
import { Section } from '@/components/Section'
import { SplitLines } from '@/components/Split'
import { WaForm } from '@/components/WaForm'
import { visit } from '@/content/home'
import { site } from '@/content/site'
import { waLink } from '@/lib/wa'

/** Jadwalkan kunjungan: kontak dan form bernomor 01 sampai 05 yang membuka WhatsApp. */
export function Visit() {
  const c = site.contact
  const info = [
    { label: 'WhatsApp', value: c.whatsappDisplay },
    { label: 'Email', value: c.email },
    { label: 'Kantor pemasaran', value: c.address },
    { label: 'Jam layanan', value: c.hours },
  ]
  return (
    <Section tone="light" id="kontak" className="wrap section-y grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-10">
      <div data-rv>
        <h2 className="mask t-h2-sm m-0">
          <SplitLines lines={visit.title} />
        </h2>
        <p className="rv mt-8 mb-0 max-w-[460px] text-lg leading-[1.4] text-body md:text-xl" style={{ transitionDelay: '.15s' }}>
          {visit.body}
        </p>
        <div className="rv mt-8" style={{ transitionDelay: '.25s' }}>
          <Button href={waLink(visit.waMessage)} icon="chat" size="lg">
            {visit.waLabel}
          </Button>
        </div>
        <dl className="rv mt-14 mb-0 grid max-w-[460px] gap-5 text-base" style={{ transitionDelay: '.35s' }}>
          {info.map((it) => (
            <div key={it.label}>
              <dt className="text-[13px] text-muted">{it.label}</dt>
              <dd className="mt-1 ml-0 leading-[1.45]">{it.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <WaForm rv="form" title={visit.form.title} intro={visit.form.intro} submitLabel={visit.form.submitLabel} fields={visit.form.fields} />
    </Section>
  )
}
