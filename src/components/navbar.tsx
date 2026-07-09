import { motion } from 'framer-motion'
import { Menu, X, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Courses', href: '/courses' },
    { label: 'About', href: '/about' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Testimonials', href: '/testimonials' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ]

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed w-full z-40 transition-all duration-300 ${
          scrolled ? 'bg-white/95 backdrop-blur-xl shadow-lg' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Logo */}
            <motion.div whileHover={{ scale: 1.05 }} className="flex-shrink-0">
              <Link to="/" className="flex items-center gap-2">
                <img
                  src="/logo-new.png"
                  alt="Sunny Harvest Renewable Energy"
                  width={50}
                  height={50}
                  className="rounded-full"
                />
                <span className="hidden sm:inline font-bold text-[#1F3B7A] text-lg">Sunny Harvest</span>
              </Link>
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <motion.div key={link.href} whileHover={{ color: '#FF8C00' }}>
                  <Link
                    to={link.href}
                    className="text-[#1F3B7A] font-medium transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-[#1F3B7A] to-[#FF8C00] text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2"
                >
                  <MessageCircle size={18} />
                  Get Started
                </motion.button>
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-[#1F3B7A] hover:text-[#FF8C00]"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          <motion.div
            initial={false}
            animate={isOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden lg:hidden"
          >
            <div className="px-2 py-4 space-y-2 bg-white/95 backdrop-blur-xl">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="block px-4 py-2 text-[#1F3B7A] hover:bg-slate-100 rounded-lg transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link to="/contact" className="w-full" onClick={() => setIsOpen(false)}>
                <button className="w-full bg-gradient-to-r from-[#1F3B7A] to-[#FF8C00] text-white px-6 py-2 rounded-lg font-semibold flex items-center justify-center gap-2 mt-4">
                  <MessageCircle size={18} />
                  Get Started
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.nav>

      {/* Floating WhatsApp Button */}
      <motion.a
        href="https://wa.me/26378319410"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1, rotate: 10 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-8 right-8 z-40 bg-green-500 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all"
        aria-label="Contact us on WhatsApp"
      >
        <MessageCircle size={24} />
      </motion.a>

      {/* Back to Top Button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: scrolled ? 1 : 0 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-24 right-8 z-40 bg-[#FF8C00] text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all"
        aria-label="Back to top"
        style={{ pointerEvents: scrolled ? 'auto' : 'none' }}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </motion.button>
    </>
  )
}
