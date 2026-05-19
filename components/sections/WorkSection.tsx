'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { staggerContainer, staggerItem, fadeUp, viewportOnce } from '@/lib/animations'
import { PROJECTS } from '@/lib/constants'

export default function WorkSection() {
  return (
    <section id="work" className="section-py bg-surface-1 border-t border-surface-4">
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
            Selected work
          </motion.p>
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
            Results that speak
            <br />
            <span className="text-gold-gradient">louder than promises.</span>
          </motion.h2>
        </motion.div>

        {/* Projects grid — alternating large/small */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.id}
              variants={staggerItem}
              className="group relative rounded-xl overflow-hidden cursor-pointer border border-surface-4 hover:border-surface-5 transition-all duration-300"
              style={{
                backgroundColor: project.color,
                aspectRatio: i % 3 === 0 ? '16/10' : '4/3',
              }}
            >
              {/* Background accent */}
              <div
                className="absolute top-0 right-0 w-64 h-64 opacity-10 rounded-full"
                style={{
                  background: `radial-gradient(circle, ${project.accentColor} 0%, transparent 70%)`,
                  filter: 'blur(40px)',
                  transform: 'translate(30%, -30%)',
                }}
              />

              {/* Grid texture */}
              <div className="absolute inset-0 bg-grid opacity-50" />

              {/* Content */}
              <div className="relative h-full flex flex-col justify-between p-8">
                {/* Top row */}
                <div className="flex items-start justify-between">
                  <span
                    className="px-3 py-1.5 rounded-full text-2xs font-mono tracking-widest border"
                    style={{
                      borderColor: `${project.accentColor}30`,
                      color: project.accentColor,
                      backgroundColor: `${project.accentColor}10`,
                    }}
                  >
                    {project.category}
                  </span>
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0"
                    style={{
                      backgroundColor: `${project.accentColor}20`,
                      border: `1px solid ${project.accentColor}30`,
                      color: project.accentColor,
                    }}
                  >
                    <ArrowUpRight size={15} />
                  </div>
                </div>

                {/* Bottom content */}
                <div>
                  {/* Result badge */}
                  <div
                    className="inline-block px-3 py-1.5 rounded-lg text-xs font-mono font-medium mb-4"
                    style={{
                      backgroundColor: `${project.accentColor}15`,
                      color: project.accentColor,
                      border: `1px solid ${project.accentColor}25`,
                    }}
                  >
                    {project.result}
                  </div>

                  <h3
                    className="font-display text-2xl md:text-3xl font-light text-white mb-2 group-hover:text-gold-300 transition-colors duration-200"
                    style={{ fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}
                  >
                    {project.title}
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed max-w-md">
                    {project.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 text-center"
        >
          <a href="#contact" className="btn-outline inline-flex">
            Start your project <ArrowUpRight size={15} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
