import { JsonLd } from '@/components/JsonLd'
import { homeFaqs } from '@/content/home'
import { faqJsonLd, pageMetadata } from '@/lib/seo'
import { About } from '@/sections/home/About'
import { Flow } from '@/sections/home/Flow'
import { Hero } from '@/sections/home/Hero'
import { HomeFaq } from '@/sections/home/HomeFaq'
import { Legal } from '@/sections/home/Legal'
import { News } from '@/sections/home/News'
import { Progress } from '@/sections/home/Progress'
import { Projects } from '@/sections/home/Projects'
import { Statement } from '@/sections/home/Statement'
import { Stats } from '@/sections/home/Stats'
import { Steps } from '@/sections/home/Steps'
import { Testimonials } from '@/sections/home/Testimonials'
import { Visit } from '@/sections/home/Visit'

export const metadata = pageMetadata({
  title: 'Graha · Pengembang perumahan di Semarang',
  description:
    'Graha membangun perumahan subsidi dan menengah di Semarang sejak 2012: Graha Kenari Residence, Taman Sembada, Swarna Hills, dan Bukit Laras. Legalitas tuntas, progres dilaporkan setiap bulan.',
  path: '/',
})

/** Beranda: 13 section sesuai mockup Main (PRD 8). */
export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Stats />
      <Projects />
      <Steps />
      <Legal />
      <Statement />
      <Progress />
      <Flow />
      <Testimonials />
      <News />
      <HomeFaq />
      <Visit />
      <JsonLd data={faqJsonLd(homeFaqs)} />
    </>
  )
}
