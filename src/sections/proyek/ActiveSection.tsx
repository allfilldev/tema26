import { Section } from '@/components/Section'
import { SplitLines } from '@/components/Split'
import { activeProjects } from '@/content/projects'
import { ActiveProjects, type ActiveCard } from './ActiveProjects'

/** Section "Sedang dipasarkan". Data kartu diringkas di server agar props client kecil. */
export function ActiveSection() {
  const items: ActiveCard[] = activeProjects.map((p) => ({
    slug: p.slug,
    name: p.name,
    location: p.location,
    status: p.status,
    stock: p.stock,
    type: p.type,
    size: p.size,
    price: p.price,
    description: p.description,
    image: p.image,
    cta: p.cta,
  }))
  return (
    <Section tone="light" className="wrap pt-24 lg:pt-44">
      <ActiveProjects items={items}>
        <h2 data-rv className="mask t-h2 m-0">
          <SplitLines lines={['Sedang', 'dipasarkan']} />
        </h2>
      </ActiveProjects>
    </Section>
  )
}
