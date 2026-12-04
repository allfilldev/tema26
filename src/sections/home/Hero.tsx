import { heroSlides, heroTitle } from '@/content/home'
import { HeroSlider } from './HeroSlider'

/** Hero Beranda. H1 tersembunyi secara visual, copy slide memakai `p` (PRD 6). */
export function Hero() {
  return <HeroSlider title={heroTitle} slides={heroSlides} />
}
