'use client'

import { motion } from 'framer-motion'
import { TrendingUp, Layers, Share2, Monitor, PenLine, ArrowUpRight } from 'lucide-react'
import { staggerContainer, staggerItem, fadeUp, viewportOnce } from '@/lib/animations'
import { SERVICES } from '@/lib/constants'

const ICON_MAP = { TrendingUp, Layers, Share2, Monitor, PenLine }

type IconName = keyof typeof ICON_MAP

export default function ServicesSection() {
  return (
    <section id="services" className="section-py bg-surface-0">
      <div className="container-site">

        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-16 md:mb-20"
        >
          <motion.p variants={staggerItem} className="label-overline mb-4">
            What we do
          </motion.p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <motion.h2
              variants={fadeUp}
              className="font-display font-light text-white"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.25rem, 5vw, 4rem)',
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
              }}
            >
              Five disciplines,
              <br />
              <span className="text-gold-gradient">one focused team.</span>
            </motion.h2>
            <motion.p
              variants={staggerItem}
              className="text-ink-secondary max-w-sm text-sm leading-relaxed md:text-right"
            >
              We don't scatter across every trend. We've mastered five disciplines and we do them
              exceptionally well.
            </motion.p>
          </div>
        </motion.div>

        {/* Services grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {SERVICES.map((service, i) => {
            const Icon = ICON_MAP[service.icon as IconName]
            const isLast = i === SERVICES.length - 1
            const isSecondLast = i === SERVICES.length - 2

            return (
              <motion.div
                key={service.id}
                variants={staggerItem}
                className={`card card-gold group relative p-7 flex flex-col cursor-default ${
                  // Last item spans 2 columns on desktop if SERVICES.length % 3 === 2
                  SERVICES.length % 3 === 2 && isLast
                    ? 'lg:col-span-1'
                    : SERVICES.length % 3 === 2 && isSecondLast
                    ? 'lg:col-span-1'
                    : ''
                }`}
              >
                {/* Icon */}
                <div className="w-11 h-11 rounded-lg bg-surface-2 border border-surface-5 flex items-center justify-center mb-5 group-hover:border-gold-400/30 group-hover:bg-surface-3 transition-all duration-300">
                  <Icon size={18} className="text-gold-400" />
                </div>

                {/* Title */}
                <h3
                  className="font-display text-xl font-light text-white mb-3"
                  style={{ fontFamily: 'var(--font-display)', letterSpacing: '-0.01em' }}
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-ink-secondary leading-relaxed mb-5 flex-1">
                  {service.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-surface-2 border border-surface-5 text-2xs text-ink-tertiary font-mono tracking-wide"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Arrow link */}
                <div className="flex items-center gap-1.5 text-2xs text-ink-tertiary group-hover:text-gold-400 transition-colors duration-200">
                  <span className="tracking-wide uppercase font-mono" style={{ letterSpacing: '0.12em' }}>
                    Learn more
                  </span>
                  <ArrowUpRight
                    size={12}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
                  />
                </div>

                {/* Hover line accent */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gold-gradient opacity-0 group-hover:opacity-40 transition-opacity duration-300 rounded-b-xl" />
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
