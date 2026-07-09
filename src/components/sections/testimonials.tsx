import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { GlassCard } from '../glass-card'
import { SectionTitle } from '../section-title'

const testimonials = [
  {
    name: 'John Okonkwo',
    role: 'Solar Technician',
    company: 'Energy Solutions Ltd',
    content: 'The training was comprehensive and hands-on. I went from zero knowledge to landing a job within 3 months of graduation.',
    rating: 5,
    image: '👨‍💼',
  },
  {
    name: 'Amara Okafor',
    role: 'Business Owner',
    company: 'Green Energy Installations',
    content: 'Sunny Harvest transformed my business. The business development course was invaluable for growing my solar company.',
    rating: 5,
    image: '👩‍💼',
  },
  {
    name: 'Chinedu Nwosu',
    role: 'Installation Manager',
    company: 'Tech Energy Corp',
    content: 'Best investment I made. The practical skills and certifications opened doors I never thought possible.',
    rating: 5,
    image: '👨‍🔧',
  },
  {
    name: 'Zainab Hassan',
    role: 'Solar Engineer',
    company: 'Africa Solar Group',
    content: 'The instructors really care about student success. The networking opportunities alone made the program worthwhile.',
    rating: 5,
    image: '👩‍🔬',
  },
  {
    name: 'David Obi',
    role: 'Project Coordinator',
    company: 'Renewable Futures',
    content: 'The quality of instruction is exceptional. Every module was practical and directly applicable to real-world projects.',
    rating: 5,
    image: '👨‍💻',
  },
  {
    name: 'Chioma Eyo',
    role: 'System Designer',
    company: 'SolarTech Africa',
    content: 'Five years later and still using what I learned. The fundamentals taught here are timeless.',
    rating: 5,
    image: '👩‍🏫',
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Success Stories"
          accent="From Our Graduates"
          subtitle="Hear from professionals who transformed their careers through our training"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <GlassCard key={index} delay={index * 0.05} className="flex flex-col">
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={16} className="fill-orange-400 text-orange-400" />
                ))}
              </div>

              {/* Content */}
              <p className="text-slate-700 mb-6 flex-1">{`"${testimonial.content}"`}</p>

              {/* Author */}
              <div className="pt-4 border-t border-white/20">
                <div className="flex items-center gap-3 mb-2">
                  <div className="text-2xl">{testimonial.image}</div>
                  <div>
                    <p className="font-semibold text-navy">{testimonial.name}</p>
                    <p className="text-xs text-slate-600">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-xs text-orange-600 font-medium">{testimonial.company}</p>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Stats Banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-3xl p-12 text-white text-center"
        >
          <h3 className="text-3xl font-bold mb-4">Join 500+ Successful Graduates</h3>
          <p className="text-lg mb-8 opacity-90">92% of our graduates are employed within 6 months</p>
          <button className="px-8 py-3 bg-white text-emerald-600 rounded-lg font-semibold hover:bg-slate-100 transition-colors">
            Start Your Journey
          </button>
        </motion.div>
      </div>
    </section>
  )
}
