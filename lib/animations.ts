import type { Variants } from 'framer-motion'

/** Shared easing curves */
export const ease = {
  out:    [0.16, 1, 0.3, 1] as const,
  in:     [0.7, 0, 0.84, 0] as const,
  inOut:  [0.87, 0, 0.13, 1] as const,
  spring: [0.34, 1.56, 0.64, 1] as const,
}

/** Fade up — standard section reveal */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: ease.out },
  },
}

/** Fade in — simple opacity */
export const fadeIn: Variants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, ease: ease.out } },
}

/** Fade left — slide in from right */
export const fadeLeft: Variants = {
  hidden:  { opacity: 0, x: 32 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: ease.out } },
}

/** Stagger container — wraps staggered children */
export const staggerContainer: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}

/** Stagger children with fast stagger */
export const staggerFast: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
}

/** Child item for staggered lists */
export const staggerItem: Variants = {
  hidden:  { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: ease.out } },
}

/** Scale in — for cards and badges */
export const scaleIn: Variants = {
  hidden:  { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.45, ease: ease.out } },
}

/** Hero title — big, weighted entrance */
export const heroTitle: Variants = {
  hidden:  { opacity: 0, y: 40, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.9, ease: ease.out },
  },
}

/** Hero subtitle — slightly delayed */
export const heroSubtitle: Variants = {
  hidden:  { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: ease.out, delay: 0.2 },
  },
}

/** Viewport config — triggers when 10% is visible */
export const viewportOnce = { once: true, margin: '-80px' } as const
