import { motion } from 'framer-motion'
import { useState } from 'react'
import { SectionTitle } from '../section-title'

const galleryImages = [
  {
    src: '/hero-image.jpg',
    title: 'Team Training',
    category: 'Training',
  },
  {
    src: '/installation-image.jpg',
    title: 'Roof Installation',
    category: 'Installation',
  },
  {
    src: '/equipment-image.jpg',
    title: 'Equipment Setup',
    category: 'Equipment',
  },
  {
    src: '/hero-image.jpg',
    title: 'Field Work',
    category: 'Training',
  },
  {
    src: '/installation-image.jpg',
    title: 'System Testing',
    category: 'Installation',
  },
  {
    src: '/equipment-image.jpg',
    title: 'Maintenance',
    category: 'Equipment',
  },
]

const categories = ['All', 'Training', 'Installation', 'Equipment']

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredImages = activeCategory === 'All'
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeCategory)

  return (
    <section id="gallery" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Project Gallery"
          accent="Showcase"
          subtitle="Real installations and training projects from around the region"
        />

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center gap-4 mb-12 flex-wrap"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-blue-600 to-orange-500 text-white shadow-lg'
                  : 'bg-white text-navy hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {filteredImages.map((image, index) => (
            <motion.div
              key={index}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group relative overflow-hidden rounded-2xl h-64 cursor-pointer"
            >
              <img
                src={image.src}
                alt={image.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <p className="text-white font-semibold text-lg">{image.title}</p>
                <p className="text-orange-300 text-sm">{image.category}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-orange-500 text-white rounded-lg font-semibold hover:shadow-lg transition-shadow">
            View All Projects
          </button>
        </motion.div>
      </div>
    </section>
  )
}
