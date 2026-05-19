# Oasis Digital — Marketing Website

Premium digital marketing agency website built with Next.js 14, Tailwind CSS, and Framer Motion.

## Stack

- **Next.js 14** (App Router)
- **Tailwind CSS** with custom design tokens
- **Framer Motion** for animations
- **TypeScript**
- **Deployed on Vercel**

## Design System

| Token | Value |
|-------|-------|
| Primary gold | `#C9A84C` |
| Surface base | `#0A0A0A` |
| Display font | Cormorant Garamond |
| Body font | DM Sans |
| Mono font | DM Mono |

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev
# → http://localhost:3000

# 3. Build for production
npm run build
npm start
```

## Project Structure

```
oasis-digital/
├── app/
│   ├── layout.tsx          # Root layout, metadata, fonts
│   └── page.tsx            # Homepage (assembles all sections)
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Sticky nav with mobile menu
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── WorkSection.tsx
│   │   ├── PricingSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   ├── CTASection.tsx
│   │   └── ContactSection.tsx
│   └── ui/
│       └── WhatsAppFAB.tsx
├── lib/
│   ├── utils.ts            # cn() helper
│   ├── animations.ts       # Framer Motion variants
│   └── constants.ts        # All site content/data
├── styles/
│   └── globals.css         # Tailwind + design tokens
└── tailwind.config.ts      # Full design system config
```

## Customization

**Update content:** All text, services, pricing, and testimonials live in `lib/constants.ts`.

**Update colors:** Modify the `gold` and `surface` scales in `tailwind.config.ts`.

**Update fonts:** Change `@import` in `styles/globals.css` and `--font-*` variables.

**Wire up contact form:** In `components/sections/ContactSection.tsx`, replace the `setTimeout` mock with a real POST to Resend, Formspree, or your API route.

## Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production deploy
vercel --prod
```

Or connect your GitHub repo to Vercel for automatic deployments on push.

## Next Modules

- Module 2: Dashboard (Supabase auth + client portal)
- Module 3: Payment integration (Stripe)
- Module 4: Legal pages
