'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { staggerContainer, staggerItem, fadeUp, viewportOnce } from '@/lib/animations'
import { TESTIMONIALS } from '@/lib/constants'

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="section-py bg-surface-1 border-t border-surface-4">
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
            Client stories
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display font-light text-white max-w-2xl"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.25rem, 5vw, 4rem)',
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
            }}
          >
            Don't take
            <br />
            <span className="text-gold-gradient">our word for it.</span>
          </motion.h2>
        </motion.div>

        {/* Testimonials grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {TESTIMONIALS.map((testimonial, i) => (
            <motion.figure
              key={testimonial.id}
              variants={staggerItem}
              className={`card group p-8 flex flex-col ${
                i === 0 ? 'md:col-span-2 md:grid md:grid-cols-2 md:gap-12 md:items-center' : ''
              }`}
            >
              {/* Quote mark — large decorative */}
              <div
                className="font-display text-8xl leading-none text-surface-3 select-none mb-4 md:mb-0"
                style={{ fontFamily: 'var(--font-display)', lineHeight: 0.8 }}
                aria-hidden="true"
              >
                &ldquo;
              </div>

              <div className="flex flex-col flex-1">
                {/* Stars */}
                <div className="flex items-center gap-1 mb-5">
                  {Array.from({ length: testimonial.rating }).map((_, j) => (
                    <Star
                      key={j}
                      size={14}
                      className="text-gold-400 fill-gold-400"
                    />
                  ))}
                </div>

                {/* Quote text */}
                <blockquote
                  className="font-display font-light text-white mb-6 flex-1"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: i === 0 ? 'clamp(1.1rem, 2.5vw, 1.5rem)' : '1.1rem',
                    lineHeight: 1.5,
                    letterSpacing: '-0.01em',
                  }}
                >
                  {testimonial.quote}
                </blockquote>

                {/* Author */}
                <figcaption className="flex items-center gap-3">
                  {/* Avatar */}
                  <div className="w-10 h-10 rounded-full bg-gold-400/15 border border-gold-400/25 flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-medium text-gold-400 font-mono">
                      {testimonial.avatar}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{testimonial.name}</p>
                    <p className="text-xs text-ink-tertiary">{testimonial.title}</p>
                  </div>
                </figcaption>
              </div>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
