'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, MapPin, Mail, MessageSquare } from 'lucide-react'
import { staggerContainer, staggerItem, fadeUp, viewportOnce } from '@/lib/animations'
import { COMPANY, WHATSAPP_URL } from '@/lib/constants'

type FormState = 'idle' | 'sending' | 'success' | 'error'

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' })
  const [state, setState] = useState<FormState>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setState('sending')
    // Simulate send — wire up to a real endpoint (Resend, Formspree, etc.)
    await new Promise((r) => setTimeout(r, 1200))
    setState('success')
  }

  const inputClass =
    'w-full bg-surface-2 border border-surface-5 rounded-lg px-4 py-3 text-sm text-white placeholder:text-ink-tertiary focus:outline-none focus:border-gold-400/50 focus:bg-surface-3 transition-all duration-200'

  return (
    <section id="contact" className="section-py bg-surface-1 border-t border-surface-4">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Left — info */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <motion.p variants={staggerItem} className="label-overline mb-4">
              Get in touch
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-display font-light text-white mb-6"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
              }}
            >
              Start the
              <br />
              <span className="text-gold-gradient">conversation.</span>
            </motion.h2>

            <motion.p
              variants={staggerItem}
              className="text-ink-secondary leading-relaxed mb-10"
            >
              Tell us about your project and goals. We'll get back to you within one business day
              with honest feedback and a clear path forward.
            </motion.p>

            {/* Contact details */}
            <motion.div variants={staggerContainer} className="space-y-5">
              {[
                {
                  icon: Mail,
                  label: 'Email',
                  value: COMPANY.email,
                  href: `mailto:${COMPANY.email}`,
                },
                {
                  icon: MessageSquare,
                  label: 'WhatsApp',
                  value: COMPANY.phone,
                  href: WHATSAPP_URL,
                },
                {
                  icon: MapPin,
                  label: 'Location',
                  value: COMPANY.address,
                  href: undefined,
                },
              ].map(({ icon: Icon, label, value, href }) => (
                <motion.div key={label} variants={staggerItem} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-surface-2 border border-surface-5 flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className="text-gold-400" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-tertiary mb-0.5">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith('http') ? '_blank' : undefined}
                        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="text-sm text-white hover:text-gold-400 transition-colors"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm text-white">{value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {state === 'success' ? (
              <div className="card p-10 text-center">
                <div className="w-14 h-14 rounded-full bg-gold-400/10 border border-gold-400/25 flex items-center justify-center mx-auto mb-5">
                  <Send size={20} className="text-gold-400" />
                </div>
                <h3
                  className="font-display text-2xl font-light text-white mb-3"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Message sent!
                </h3>
                <p className="text-sm text-ink-secondary">
                  Thanks, {form.name}. We'll be in touch within one business day.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="card p-8 space-y-5"
                noValidate
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs text-ink-tertiary mb-2">
                      Your name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Jane Smith"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs text-ink-tertiary mb-2">
                      Email address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="jane@company.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="company" className="block text-xs text-ink-tertiary mb-2">
                    Company / Brand
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Acme Inc."
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs text-ink-tertiary mb-2">
                    Tell us about your project *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="We're looking to rebrand and launch a new website by Q3..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={state === 'sending'}
                  className="btn-primary w-full py-4 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {state === 'sending' ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-4 h-4 border border-black/30 border-t-black/80 rounded-full animate-spin" />
                      Sending…
                    </span>
                  ) : (
                    <>Send message <Send size={14} /></>
                  )}
                </button>

                <p className="text-center text-2xs text-ink-tertiary">
                  We respond within 1 business day.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
