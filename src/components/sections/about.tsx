import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { SectionTitle } from '../section-title'
import { AnimatedButton } from '../animated-button'

const features = [
  'Industry-certified instructors with 15+ years experience',
  'Hands-on training with real solar equipment',
  'Job placement assistance after graduation',
  'Flexible learning schedules and online options',
  'Small class sizes for personalized attention',
  'Lifetime access to course materials and updates',
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-orange-400 rounded-3xl blur-2xl opacity-20 -z-10" />
              <img
                src="/installation-image.jpg"
                alt="Solar installation training"
                width={500}
                height={600}
                className="rounded-3xl shadow-2xl object-cover w-full h-auto"
              />
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <SectionTitle
              title="About Us"
              subtitle="Leading renewable energy education since 2015"
              align="left"
            />

            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              Sunny Harvest Renewable Energy is committed to training the next generation of solar professionals. Our mission is to make renewable energy accessible and affordable through quality education.
            </p>

            <div className="space-y-3 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="text-emerald-500 flex-shrink-0 mt-1" size={20} />
                  <span className="text-slate-700">{feature}</span>
                </motion.div>
              ))}
            </div>

            <AnimatedButton size="lg">
              Learn Our Story
            </AnimatedButton>
          </motion.div>
        </div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 grid md:grid-cols-4 gap-8 bg-gradient-to-r from-navy to-blue-800 rounded-3xl p-12"
        >
          <div className="text-center text-white">
            <div className="text-5xl font-bold text-orange-400 mb-2">500+</div>
            <p className="text-lg">Students Graduated</p>
          </div>
          <div className="text-center text-white">
            <div className="text-5xl font-bold text-orange-400 mb-2">98%</div>
            <p className="text-lg">Success Rate</p>
          </div>
          <div className="text-center text-white">
            <div className="text-5xl font-bold text-orange-400 mb-2">50+</div>
            <p className="text-lg">Projects Installed</p>
          </div>
          <div className="text-center text-white">
            <div className="text-5xl font-bold text-orange-400 mb-2">10+</div>
            <p className="text-lg">Expert Trainers</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
