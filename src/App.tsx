import { Routes, Route } from 'react-router-dom'
import { ScrollToTop } from '@/lib/scroll-to-top'
import HomePage from '@/pages/Home'
import AboutPage from '@/pages/About'
import CoursesPage from '@/pages/Courses'
import GalleryPage from '@/pages/Gallery'
import TestimonialsPage from '@/pages/Testimonials'
import BlogPage from '@/pages/Blog'
import ContactPage from '@/pages/Contact'

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/testimonials" element={<TestimonialsPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </>
  )
}

export default App
