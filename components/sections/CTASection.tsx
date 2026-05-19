'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { staggerContainer, staggerItem, viewportOnce } from '@/lib/animations'
import { WHATSAPP_URL, COMPANY } from '@/lib/constants'

export default function CTASection() {
  return (
    <section className="section-py border-t border-surface-4 relative overflow-hidden bg-surface-0">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 70% at 50% 50%, rgba(201,168,76,0.07) 0%, transparent 70%)',
        }}
      />
      {/* Grid */}
      <div className="absolute inset-0 bg-grid opacity-60 pointer-events-none" />

      <div className="container-site relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="max-w-3xl mx-auto text-center"
        >
          {/* Overline */}
          <motion.p variants={staggerItem} className="label-overline mb-6">
            Ready to grow?
          </motion.p>

          {/* Heading */}
          <motion.h2
            variants={staggerItem}
            className="font-display font-light text-white mb-6"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
            }}
          >
            Let's build something
            <br />
            <span className="text-gold-shimmer">exceptional together.</span>
          </motion.h2>

          <motion.p
            variants={staggerItem}
            className="text-ink-secondary text-lg leading-relaxed mb-10"
          >
            Most of our clients see measurable results within 60 days.
            Start with a free strategy call — no pitch, just clarity.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={staggerItem}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#contact"
              className="btn-primary px-9 py-4 text-base group"
            >
              Book a strategy call
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform duration-200"
              />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline px-9 py-4 text-base"
            >
              WhatsApp us now
            </a>
          </motion.div>

          {/* Trust note */}
          <motion.p
            variants={staggerItem}
            className="mt-8 text-xs text-ink-tertiary"
          >
            No commitment required · 30-day satisfaction guarantee · Based in {COMPANY.address}
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
