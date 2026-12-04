import { Button } from '@/components/Button'
import { Section } from '@/components/Section'
import { SplitLines } from '@/components/Split'
import { waLink } from '@/lib/wa'

const waMessage = 'Halo Graha, saya belum menemukan proyek yang cocok. Anggaran dan lokasi yang saya cari: ...'

/** CTA penutup "Belum menemukan yang cocok?". */
export function ProyekCta() {
  return (
    <Section tone="light" className="wrap section-y">
      <div data-rv className="grow">
        <span aria-hidden="true" className="bar block h-px bg-ink" />
        <div className="grid grid-cols-1 items-end gap-10 pt-10 lg:grid-cols-2">
          <h2 className="mask t-h2-sm m-0">
            <SplitLines lines={['Belum menemukan', 'yang cocok?']} />
          </h2>
          <div className="rv" style={{ transitionDelay: '.2s' }}>
            <p className="m-0 max-w-[460px] text-lg leading-[1.4] text-body md:text-xl">
              Ceritakan anggaran dan lokasi yang Anda inginkan. Kami beri tahu saat ada unit atau proyek baru yang sesuai.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={waLink(waMessage)} icon="chat" size="lg">
                Chat WhatsApp
              </Button>
              <Button href="/kontak" variant="outline" size="lg">
                Daftar minat proyek baru
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
