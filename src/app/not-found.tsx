import { Button } from '@/components/Button'
import { Section } from '@/components/Section'
import { SplitLines } from '@/components/Split'

export const metadata = { title: 'Halaman tidak ditemukan · Graha' }

export default function NotFound() {
  return (
    <Section tone="light" className="wrap flex min-h-[80svh] flex-col justify-end pt-40 pb-24 md:pb-32">
      <span className="t-label up text-muted" style={{ animationDelay: '.2s' }}>
        Error 404
      </span>
      <h1 className="t-display mt-6 mb-0">
        <SplitLines mode="onload" delay={0.3} lines={['Halaman', 'tidak ditemukan']} />
      </h1>
      <div className="up mt-10 flex max-w-[520px] flex-col gap-8" style={{ animationDelay: '.6s' }}>
        <p className="m-0 text-xl leading-[1.4] text-body">Alamat yang Anda buka tidak ada atau sudah dipindahkan. Lihat proyek kami atau kembali ke beranda.</p>
        <div className="flex flex-wrap gap-3">
          <Button href="/" size="lg">
            Kembali ke beranda
          </Button>
          <Button href="/proyek" variant="outline" size="lg">
            Lihat proyek
          </Button>
        </div>
      </div>
    </Section>
  )
}
