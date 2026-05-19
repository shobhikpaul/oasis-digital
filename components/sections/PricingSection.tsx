'use client'

import { motion } from 'framer-motion'
import { Check, Zap } from 'lucide-react'
import { staggerContainer, staggerItem, fadeUp, viewportOnce } from '@/lib/animations'
import { PRICING, WHATSAPP_URL } from '@/lib/constants'
import { cn } from '@/lib/utils'

export default function PricingSection() {
  return (
    <section id="pricing" className="section-py bg-surface-0 border-t border-surface-4">
      <div className="container-site">

        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="text-center mb-16 md:mb-20"
        >
          <motion.p variants={staggerItem} className="label-overline mb-4">
            Packages & pricing
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display font-light text-white mb-5"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.25rem, 5vw, 4rem)',
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
            }}
          >
            Transparent pricing.
            <br />
            <span className="text-gold-gradient">No hidden surprises.</span>
          </motion.h2>
          <motion.p variants={staggerItem} className="text-ink-secondary max-w-lg mx-auto">
            Fixed monthly retainers, clear deliverables, and results you can measure.
            All plans include a 30-day satisfaction guarantee.
          </motion.p>
        </motion.div>

        {/* Pricing cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto"
        >
          {PRICING.map((plan) => (
            <motion.div
              key={plan.id}
              variants={staggerItem}
              className={cn(
                'relative flex flex-col rounded-xl p-7 border transition-all duration-300',
                plan.highlight
                  ? 'bg-surface-2 border-gold-400/40 shadow-gold-md'
                  : 'bg-surface-1 border-surface-4 hover:border-surface-5'
              )}
            >
              {/* Popular badge */}
              {plan.highlight && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gold-gradient text-ink-inverse text-2xs font-medium">
                    <Zap size={10} />
                    {plan.badge}
                  </div>
                </div>
              )}

              {/* Plan name */}
              <div className="mb-6">
                <p
                  className={cn(
                    'text-sm font-medium mb-1',
                    plan.highlight ? 'text-gold-400' : 'text-ink-secondary'
                  )}
                >
                  {plan.name}
                </p>
                <div className="flex items-baseline gap-1 mb-3">
                  <span
                    className="font-display font-light text-white"
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(2rem, 4vw, 2.75rem)',
                      letterSpacing: '-0.03em',
                    }}
                  >
                    ${plan.price.toLocaleString()}
                  </span>
                  <span className="text-sm text-ink-tertiary">{plan.period}</span>
                </div>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {plan.description}
                </p>
              </div>

              {/* Divider */}
              <div className={cn('h-px mb-6', plan.highlight ? 'bg-gold-400/20' : 'bg-surface-4')} />

              {/* Features */}
              <ul className="space-y-3 flex-1 mb-7">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span
                      className={cn(
                        'w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5',
                        plan.highlight
                          ? 'bg-gold-400/15 text-gold-400'
                          : 'bg-surface-3 text-ink-secondary'
                      )}
                    >
                      <Check size={9} strokeWidth={2.5} />
                    </span>
                    <span className="text-sm text-ink-secondary leading-snug">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'w-full text-center py-3.5 rounded-lg text-sm font-medium transition-all duration-200',
                  plan.highlight
                    ? 'btn-primary'
                    : 'btn-outline'
                )}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </motion.div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewportOnce}
          transition={{ delay: 0.3 }}
          className="text-center text-xs text-ink-tertiary mt-8"
        >
          Need a custom scope? We build tailored proposals for brands with specific needs.{' '}
          <a href="#contact" className="text-gold-400 hover:text-gold-300 transition-colors">
            Let's talk →
          </a>
        </motion.p>
      </div>
    </section>
  )
}
