import { Navbar } from '@/components/navbar'
import { TestimonialsSection } from '@/components/sections/testimonials'
import { Footer } from '@/components/footer'
import { usePageMeta } from '@/lib/use-page-meta'

export default function TestimonialsPage() {
  usePageMeta(
    'Success Stories | Sunny Harvest Renewable Energy',
    'Read testimonials from our graduates and clients who have benefited from our training programs.'
  )

  return (
    <>
      <Navbar />
      <div className="pt-24">
        <TestimonialsSection />
      </div>
      <Footer />
    </>
  )
}
