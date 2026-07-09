import { motion } from 'framer-motion'
import { BookOpen, Zap, Users, Award, ArrowRight } from 'lucide-react'
import { GlassCard } from '../glass-card'
import { SectionTitle } from '../section-title'
import { AnimatedButton } from '../animated-button'

const courses = [
  {
    icon: Zap,
    title: 'Solar PV Installation',
    description: 'Learn complete solar panel installation techniques, wiring, and safety protocols',
    topics: ['System Design', 'Electrical Connections', 'Roof Work', 'Safety Standards'],
    duration: '4 Weeks',
    level: 'Beginner',
    color: 'from-orange-400 to-orange-600',
  },
  {
    icon: BookOpen,
    title: 'Solar System Design',
    description: 'Master the design process for efficient solar energy systems',
    topics: ['Load Calculation', 'Component Selection', 'Energy Analysis', 'Software Tools'],
    duration: '6 Weeks',
    level: 'Intermediate',
    color: 'from-blue-400 to-blue-600',
  },
  {
    icon: Award,
    title: 'Advanced Maintenance',
    description: 'Become an expert in solar system maintenance and troubleshooting',
    topics: ['Performance Monitoring', 'Fault Detection', 'Optimization', 'Documentation'],
    duration: '3 Weeks',
    level: 'Advanced',
    color: 'from-emerald-400 to-emerald-600',
  },
  {
    icon: Users,
    title: 'Business Development',
    description: 'Learn to start and grow your solar energy business',
    topics: ['Market Analysis', 'Customer Relations', 'Pricing Strategy', 'Project Management'],
    duration: '4 Weeks',
    level: 'Professional',
    color: 'from-purple-400 to-purple-600',
  },
]

export function CoursesSection() {
  const handleEnroll = (courseName: string) => {
    const whatsappMessage = `Hi Sunny Harvest! I'm interested in enrolling in the "${courseName}" course. 

Please provide me with more details about:
- Course schedule and start date
- Pricing and payment options
- Prerequisites and requirements
- Certification details

I'm ready to begin my solar energy training journey!`

    const encodedMessage = encodeURIComponent(whatsappMessage)
    window.open(`https://wa.me/26378319410?text=${encodedMessage}`, '_blank')
  }

  return (
    <section id="courses" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Our Courses"
          accent="Programs"
          subtitle="Comprehensive training modules designed by industry professionals"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, index) => {
            const IconComponent = course.icon
            return (
              <GlassCard key={index} delay={index * 0.1} className="md:col-span-1">
                <div className={`w-12 h-12 bg-gradient-to-br ${course.color} rounded-lg flex items-center justify-center mb-4`}>
                  <IconComponent className="text-white" size={24} />
                </div>

                <h3 className="text-xl font-bold text-navy mb-3">{course.title}</h3>
                <p className="text-slate-600 text-sm mb-4">{course.description}</p>

                <div className="mb-4 space-y-2">
                  {course.topics.map((topic, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                      <span className="text-xs text-slate-600">{topic}</span>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-white/20">
                  <div>
                    <p className="text-xs text-slate-600">Duration</p>
                    <p className="font-semibold text-navy">{course.duration}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-600">Level</p>
                    <p className="font-semibold text-orange-500">{course.level}</p>
                  </div>
                </div>

                <motion.button
                  onClick={() => handleEnroll(course.title)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full mt-4 px-4 py-2 bg-gradient-to-r from-[#1F3B7A] to-[#FF8C00] text-white rounded-lg font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all"
                >
                  Enroll <ArrowRight size={16} />
                </motion.button>
              </GlassCard>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-lg text-slate-600 mb-6">Ready to transform your career?</p>
          <AnimatedButton size="lg">
            View All Courses <ArrowRight size={20} />
          </AnimatedButton>
        </motion.div>
      </div>
    </section>
  )
}
