import { Navbar } from '@/components/navbar'
import { ContactSection } from '@/components/sections/contact'
import { Footer } from '@/components/footer'
import { usePageMeta } from '@/lib/use-page-meta'

export default function ContactPage() {
  usePageMeta(
    'Contact Us | Sunny Harvest Renewable Energy',
    'Get in touch with Sunny Harvest for inquiries about our training programs and services.'
  )

  return (
    <>
      <Navbar />
      <div className="pt-24">
        <ContactSection />
      </div>
      <Footer />
    </>
  )
}
