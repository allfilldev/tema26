import { Section } from '@/components/Section'
import { testimonialsIntro } from '@/content/home'
import { testimonials } from '@/content/testimonials'
import { TestimonialSlider } from './TestimonialSlider'

/** Testimoni: section hitam dengan slider kata penghuni. */
export function Testimonials() {
  return (
    <Section tone="dark" id="testimoni" className="section-y mt-24 lg:mt-40">
      <div className="wrap">
        <h2 className="sr-only">Testimoni penghuni</h2>
        <TestimonialSlider items={testimonials} label={testimonialsIntro.label} />
      </div>
    </Section>
  )
}
