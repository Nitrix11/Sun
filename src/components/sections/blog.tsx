import { motion } from 'framer-motion'
import { Calendar, ArrowRight } from 'lucide-react'
import { GlassCard } from '../glass-card'
import { SectionTitle } from '../section-title'

const blogs = [
  {
    title: '5 Essential Safety Tips for Solar Installation',
    excerpt: 'Safety is paramount in solar installation. Learn the critical protocols that prevent accidents and ensure project success.',
    date: 'March 15, 2024',
    category: 'Safety',
    image: '⚡',
    color: 'from-orange-400 to-orange-600',
  },
  {
    title: 'How to Calculate Your Solar System Size',
    excerpt: 'Accurate system sizing is crucial for optimal performance. Discover the step-by-step process to size systems correctly.',
    date: 'March 10, 2024',
    category: 'Design',
    image: '📐',
    color: 'from-blue-400 to-blue-600',
  },
  {
    title: 'Maximizing Solar Panel Efficiency in Tropical Climates',
    excerpt: 'High temperatures and humidity require special considerations. Learn how to optimize performance in tropical regions.',
    date: 'March 5, 2024',
    category: 'Performance',
    image: '🌍',
    color: 'from-emerald-400 to-emerald-600',
  },
  {
    title: "The Future of Solar Technology: What's Coming",
    excerpt: 'Stay ahead of industry trends. Explore emerging technologies that are shaping the renewable energy landscape.',
    date: 'February 28, 2024',
    category: 'Innovation',
    image: '🚀',
    color: 'from-purple-400 to-purple-600',
  },
  {
    title: 'Common Solar Installation Mistakes and How to Avoid Them',
    excerpt: 'Learn from industry experience. Discover the most common errors and proven strategies to prevent them.',
    date: 'February 20, 2024',
    category: 'Best Practices',
    image: '✅',
    color: 'from-pink-400 to-pink-600',
  },
  {
    title: 'ROI Timeline: When Solar Panels Pay for Themselves',
    excerpt: 'Understand the financial benefits. Get insights into typical ROI timelines and maximizing your investment.',
    date: 'February 15, 2024',
    category: 'Economics',
    image: '💰',
    color: 'from-indigo-400 to-indigo-600',
  },
]

export function BlogSection() {
  return (
    <section id="blog" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Latest Insights"
          accent="Blog"
          subtitle="Expert knowledge and industry trends in renewable energy"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog, index) => (
            <GlassCard key={index} delay={index * 0.05} className="flex flex-col group cursor-pointer overflow-hidden">
              {/* Header with icon */}
              <div className={`w-16 h-16 bg-gradient-to-br ${blog.color} rounded-lg flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform`}>
                {blog.image}
              </div>

              {/* Content */}
              <h3 className="text-lg font-bold text-navy mb-3 group-hover:text-orange-500 transition-colors">
                {blog.title}
              </h3>
              <p className="text-slate-600 text-sm mb-4 flex-1">{blog.excerpt}</p>

              {/* Footer */}
              <div className="pt-4 border-t border-white/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-slate-600" />
                    <span className="text-xs text-slate-600">{blog.date}</span>
                  </div>
                  <span className="text-xs font-semibold text-orange-500 bg-orange-100/50 px-3 py-1 rounded-full">
                    {blog.category}
                  </span>
                </div>
              </div>

              {/* Hover indicator */}
              <motion.div
                className="mt-4 flex items-center gap-2 text-orange-500 font-semibold group-hover:gap-3 transition-all"
              >
                Read More
                <ArrowRight size={16} />
              </motion.div>
            </GlassCard>
          ))}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-orange-500 text-white rounded-lg font-semibold hover:shadow-lg transition-shadow">
            Read All Articles
          </button>
        </motion.div>
      </div>
    </section>
  )
}
