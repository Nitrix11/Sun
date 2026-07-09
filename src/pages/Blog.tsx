import { Navbar } from '@/components/navbar'
import { BlogSection } from '@/components/sections/blog'
import { Footer } from '@/components/footer'
import { usePageMeta } from '@/lib/use-page-meta'

export default function BlogPage() {
  usePageMeta(
    'Blog | Sunny Harvest Renewable Energy',
    'Latest news, insights, and articles about solar energy and renewable technology.'
  )

  return (
    <>
      <Navbar />
      <div className="pt-24">
        <BlogSection />
      </div>
      <Footer />
    </>
  )
}
