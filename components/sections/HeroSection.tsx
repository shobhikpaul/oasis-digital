'use client'

import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { heroTitle, heroSubtitle, staggerContainer, staggerItem, ease } from '@/lib/animations'
import { COMPANY, STATS, WHATSAPP_URL } from '@/lib/constants'

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-black" />

      {/* Radial glow — top center */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] opacity-30 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(201,168,76,0.25) 0%, transparent 70%)',
        }}
      />

      {/* Grid background */}
      <div className="absolute inset-0 bg-grid opacity-100 pointer-events-none" />

      {/* Subtle vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 120% 80% at 50% 50%, transparent 40%, rgba(0,0,0,0.8) 100%)',
        }}
      />

      {/* Floating orbs */}
      <motion.div
        animate={{ y: [0, -20, 0], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 left-[10%] w-64 h-64 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      <motion.div
        animate={{ y: [0, 20, 0], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute bottom-1/3 right-[8%] w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(201,168,76,0.05) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      {/* Main content */}
      <div className="relative z-10 container-site text-center pt-24 pb-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Overline label */}
          <motion.div variants={staggerItem} className="mb-8">
            <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-gold-400/20 bg-gold-400/5">
              <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse-gold" />
              <span className="label-overline text-[10px]">Boston, Massachusetts</span>
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            variants={heroTitle}
            className="font-display font-light text-white mb-6"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3rem, 8vw, 7.5rem)',
              lineHeight: 1.0,
              letterSpacing: '-0.03em',
            }}
          >
            We build brands
            <br />
            <em className="not-italic text-gold-shimmer">that command</em>
            <br />
            attention.
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={heroSubtitle}
            className="text-ink-secondary max-w-2xl text-lg md:text-xl leading-relaxed mb-10"
          >
            Premium digital marketing, branding, and web design for ambitious companies.
            From Boston to everywhere your customers are.
          </motion.p>

          {/* CTA row */}
          <motion.div
            variants={staggerItem}
            className="flex flex-col sm:flex-row items-center gap-4 mb-16"
          >
            <a href="#contact" className="btn-primary px-8 py-4 text-base group">
              Start your project
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform duration-200"
              />
            </a>
            <a href="#work" className="btn-outline px-8 py-4 text-base">
              View our work
            </a>
          </motion.div>

          {/* Stats bar */}
          <motion.div
            variants={staggerItem}
            className="grid grid-cols-2 md:grid-cols-4 gap-px bg-surface-4 rounded-xl overflow-hidden border border-surface-4 w-full max-w-2xl"
          >
            {STATS.map((stat) => (
              <div
                key={stat.value}
                className="bg-surface-1 px-6 py-5 text-center hover:bg-surface-2 transition-colors duration-200"
              >
                <p
                  className="font-display text-2xl md:text-3xl font-light text-gold-400 mb-1"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {stat.value}
                </p>
                <p className="text-2xs text-ink-tertiary tracking-wide">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.a
          href="#services"
          aria-label="Scroll to services"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="text-ink-tertiary hover:text-gold-400 transition-colors"
        >
          <ChevronDown size={20} />
        </motion.a>
      </motion.div>
    </section>
  )
}
