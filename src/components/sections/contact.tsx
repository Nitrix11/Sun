import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent, ChangeEvent } from 'react'
import { SectionTitle } from '../section-title'
import { AnimatedButton } from '../animated-button'

export function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()

    // Create WhatsApp message
    const whatsappMessage = `Hi Sunny Harvest! I'm interested in your solar training program.

Name: ${formData.name}
Email: ${formData.email}

Message: ${formData.message}

Please get back to me with more information.`

    // Encode message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage)

    // Open WhatsApp with pre-filled message
    window.open(`https://wa.me/26378319410?text=${encodedMessage}`, '_blank')

    // Reset form and show confirmation
    setFormData({ name: '', email: '', message: '' })
    setSubmitted(true)

    setTimeout(() => setSubmitted(false), 3000)
  }

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Get in Touch"
          accent="Contact Us"
          subtitle="Have questions? We'd love to hear from you. Reach out anytime."
        />

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Phone */}
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="text-white" size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-navy mb-1">Phone</h4>
                <p className="text-slate-600">+234 (XXX) XXX-XXXX</p>
                <p className="text-slate-600">Mon - Fri, 9am - 5pm</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <Mail className="text-white" size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-navy mb-1">Email</h4>
                <p className="text-slate-600">info@sunnyharvest.com</p>
                <p className="text-slate-600">support@sunnyharvest.com</p>
              </div>
            </div>

            {/* Location */}
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <MapPin className="text-white" size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-navy mb-1">Location</h4>
                <p className="text-slate-600">123 Energy Street</p>
                <p className="text-slate-600">Lagos, Nigeria 100001</p>
              </div>
            </div>

            {/* WhatsApp */}
            <a href="https://wa.me/26378319410" target="_blank" rel="noopener noreferrer" className="flex gap-4 hover:opacity-80 transition-opacity">
              <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <MessageSquare className="text-white" size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-navy mb-1">WhatsApp</h4>
                <p className="text-slate-600">078 319 4410</p>
                <p className="text-slate-600">Quick support available</p>
              </div>
            </a>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-effect rounded-2xl p-8 space-y-6"
            onSubmit={handleSubmit}
          >
            <div>
              <label className="block text-sm font-semibold text-navy mb-2">Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white/50"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-navy mb-2">Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white/50"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-navy mb-2">Message</label>
              <textarea
                name="message"
                placeholder="Your message here..."
                rows={4}
                value={formData.message}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white/50 resize-none"
                required
              />
            </div>

            {submitted && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-green-50 border border-green-200 rounded-lg p-4 text-green-700"
              >
                Opening WhatsApp with your message...
              </motion.div>
            )}

            <AnimatedButton type="submit" size="lg" className="w-full justify-center">
              Send via WhatsApp
            </AnimatedButton>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
