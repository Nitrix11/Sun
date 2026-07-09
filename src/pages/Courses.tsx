import { Navbar } from '@/components/navbar'
import { CoursesSection } from '@/components/sections/courses'
import { Footer } from '@/components/footer'
import { usePageMeta } from '@/lib/use-page-meta'

export default function CoursesPage() {
  usePageMeta(
    'Our Courses | Sunny Harvest Renewable Energy',
    'Explore our professional solar energy training programs. Learn installation, maintenance, and system design from industry experts.'
  )

  return (
    <>
      <Navbar />
      <div className="pt-24">
        <CoursesSection />
      </div>
      <Footer />
    </>
  )
}
