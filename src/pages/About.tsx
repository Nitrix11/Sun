import { Navbar } from '@/components/navbar'
import { AboutSection } from '@/components/sections/about'
import { Footer } from '@/components/footer'
import { usePageMeta } from '@/lib/use-page-meta'

export default function AboutPage() {
  usePageMeta(
    'About Us | Sunny Harvest Renewable Energy',
    'Learn about Sunny Harvest - a leading renewable energy training institute dedicated to sustainable solar solutions.'
  )

  return (
    <>
      <Navbar />
      <div className="pt-24">
        <AboutSection />
      </div>
      <Footer />
    </>
  )
}
