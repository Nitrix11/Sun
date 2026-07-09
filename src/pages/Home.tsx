import { Navbar } from '@/components/navbar'
import { HeroSection } from '@/components/sections/hero'
import { Footer } from '@/components/footer'
import { usePageMeta } from '@/lib/use-page-meta'

export default function HomePage() {
  usePageMeta(
    'Sunny Harvest Renewable Energy | Solar Training & Installation',
    'Professional solar panel installation and renewable energy training institute. Learn solar technology, installation techniques, and system design from industry experts.'
  )

  return (
    <>
      <Navbar />
      <HeroSection />
      <Footer />
    </>
  )
}
