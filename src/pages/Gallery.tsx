import { Navbar } from '@/components/navbar'
import { GallerySection } from '@/components/sections/gallery'
import { Footer } from '@/components/footer'
import { usePageMeta } from '@/lib/use-page-meta'

export default function GalleryPage() {
  usePageMeta(
    'Project Gallery | Sunny Harvest Renewable Energy',
    'View our completed solar installation projects and training facilities.'
  )

  return (
    <>
      <Navbar />
      <div className="pt-24">
        <GallerySection />
      </div>
      <Footer />
    </>
  )
}
