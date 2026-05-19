import { Instagram, Linkedin, Twitter, Mail, MapPin } from 'lucide-react'
import { COMPANY, NAV_LINKS } from '@/lib/constants'

const LEGAL_LINKS = [
  { label: 'Privacy Policy', href: '/legal/privacy' },
  { label: 'Terms',          href: '/legal/terms' },
  { label: 'Refund Policy',  href: '/legal/refunds' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-surface-4 bg-surface-0">
      <div className="container-site py-16 md:py-20">

        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">

          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-3 h-3 rounded-sm bg-gold-gradient rotate-45" />
              <span
                className="font-display text-xl font-light text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {COMPANY.name}
              </span>
            </div>
            <p className="text-sm text-ink-secondary leading-relaxed mb-6 max-w-xs">
              {COMPANY.tagline} Premium digital marketing from Boston to the world.
            </p>
            {/* Social */}
            <div className="flex items-center gap-3">
              {[
                { Icon: Instagram, href: COMPANY.social.instagram, label: 'Instagram' },
                { Icon: Linkedin,  href: COMPANY.social.linkedin,  label: 'LinkedIn' },
                { Icon: Twitter,   href: COMPANY.social.twitter,   label: 'Twitter/X' },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-md border border-surface-5 flex items-center justify-center text-ink-tertiary hover:text-gold-400 hover:border-gold-400/30 transition-all duration-200"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="label-overline mb-5">Navigation</p>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-ink-secondary hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="label-overline mb-5">Get in touch</p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail size={15} className="text-gold-400 mt-0.5 flex-shrink-0" />
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="text-sm text-ink-secondary hover:text-white transition-colors"
                >
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-gold-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-ink-secondary">{COMPANY.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-8 border-t border-surface-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ink-tertiary">
            © {year} {COMPANY.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {LEGAL_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs text-ink-tertiary hover:text-ink-secondary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
