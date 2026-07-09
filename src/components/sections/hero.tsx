import { motion } from 'framer-motion'
import { ArrowRight, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import { AnimatedButton } from '../animated-button'

export function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen pt-20 flex items-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50 -z-10" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-200/30 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 rounded-full mb-6"
          >
            <Zap className="w-4 h-4 text-orange-600" />
            <span className="text-sm font-semibold text-orange-600">Harness the Power of the Sun</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold mb-6 leading-tight"
          >
            <span className="text-navy">Professional Solar</span>
            <br />
            <span className="text-gradient-emerald">Training & Installation</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl text-slate-600 mb-8 leading-relaxed"
          >
            Learn from industry experts and master renewable energy technology. Our comprehensive training programs prepare you for a sustainable future.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link to="/courses">
              <AnimatedButton size="lg" className="justify-center w-full sm:w-auto">
                Enroll Now
                <ArrowRight size={20} />
              </AnimatedButton>
            </Link>
            <Link to="/about">
              <AnimatedButton variant="outline" size="lg" className="justify-center w-full sm:w-auto">
                Learn More
              </AnimatedButton>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="grid grid-cols-3 gap-6 mt-16 pt-8 border-t border-slate-200"
          >
            <div>
              <div className="text-3xl font-bold text-orange-500">500+</div>
              <p className="text-sm text-slate-600">Students Trained</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600">50+</div>
              <p className="text-sm text-slate-600">Projects Completed</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-emerald-600">10+</div>
              <p className="text-sm text-slate-600">Expert Instructors</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 40, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative w-full h-96 md:h-[500px]">
            {/* Glowing border effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-orange-400 via-blue-500 to-emerald-400 rounded-3xl blur-2xl opacity-20 -z-10" />

            <img
              src="/hero-image.jpg"
              alt="Professional solar installation team"
              className="absolute inset-0 w-full h-full object-cover rounded-3xl shadow-2xl"
            />

            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-3xl" />
          </div>

          {/* Floating card */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-2xl glass-effect-strong w-48"
          >
            <p className="font-semibold text-navy mb-2">Industry Certified</p>
            <p className="text-sm text-slate-600">Get recognized credentials</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
