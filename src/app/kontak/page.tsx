import { JsonLd } from '@/components/JsonLd'
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from '@/lib/seo'
import { contactFaq } from '@/content/contact'
import { KontakHero } from '@/sections/kontak/Hero'
import { KontakOffice } from '@/sections/kontak/Office'
import { KontakUnits } from '@/sections/kontak/Units'
import { KontakFaq, KontakForm } from '@/sections/kontak/Form'

export const metadata = pageMetadata({
  title: 'Kontak',
  description:
    'Hubungi Graha lewat WhatsApp, email, atau Instagram. Kunjungi kantor pemasaran di Banyumanik, jadwalkan kunjungan unit contoh, atau kirim pesan lewat formulir.',
  path: '/kontak',
  image: '/images/graha/kantor.webp',
})

export default function KontakPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Beranda', path: '/' },
          { name: 'Kontak', path: '/kontak' },
        ])}
      />
      <JsonLd data={faqJsonLd(contactFaq.items)} />
      <KontakHero />
      <KontakOffice />
      <KontakUnits />
      <KontakForm />
      <KontakFaq />
    </>
  )
}
