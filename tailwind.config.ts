import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Core brand palette
        black: '#0A0A0A',
        white: '#FAFAFA',
        // Gold system — the signature accent
        gold: {
          50:  '#FDF8EC',
          100: '#FAF0D0',
          200: '#F4DC96',
          300: '#EEC85C',
          400: '#C9A84C',  // PRIMARY gold
          500: '#A8882E',
          600: '#876919',
          700: '#654E10',
          800: '#43340A',
          900: '#211A05',
        },
        // Surface system
        surface: {
          0:   '#0A0A0A',   // base black
          1:   '#111111',   // cards
          2:   '#1A1A1A',   // elevated cards
          3:   '#222222',   // hover states
          4:   '#2A2A2A',   // borders
          5:   '#333333',   // subtle borders
        },
        // Text system
        ink: {
          primary:   '#FAFAFA',
          secondary: '#A0A0A0',
          tertiary:  '#606060',
          inverse:   '#0A0A0A',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        body:    ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono:    ['var(--font-mono)', 'Courier New', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '1rem' }],
        xs:    ['0.75rem',  { lineHeight: '1.125rem' }],
        sm:    ['0.875rem', { lineHeight: '1.375rem' }],
        base:  ['1rem',     { lineHeight: '1.625rem' }],
        lg:    ['1.125rem', { lineHeight: '1.75rem' }],
        xl:    ['1.25rem',  { lineHeight: '1.875rem' }],
        '2xl': ['1.5rem',   { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.375rem' }],
        '4xl': ['2.25rem',  { lineHeight: '2.75rem' }],
        '5xl': ['3rem',     { lineHeight: '3.5rem' }],
        '6xl': ['3.75rem',  { lineHeight: '4.25rem' }],
        '7xl': ['4.5rem',   { lineHeight: '5rem' }],
        '8xl': ['6rem',     { lineHeight: '6.5rem' }],
        '9xl': ['8rem',     { lineHeight: '8.5rem' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
      },
      maxWidth: {
        'site': '1280px',
        'prose-lg': '72ch',
      },
      borderRadius: {
        'none': '0',
        'sm':   '2px',
        DEFAULT: '4px',
        'md':   '6px',
        'lg':   '8px',
        'xl':   '12px',
        '2xl':  '16px',
        '3xl':  '24px',
        'full': '9999px',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #EEC85C 0%, #C9A84C 40%, #A8882E 100%)',
        'gold-shimmer':  'linear-gradient(90deg, transparent 0%, rgba(201,168,76,0.15) 50%, transparent 100%)',
        'surface-gradient': 'linear-gradient(180deg, #111111 0%, #0A0A0A 100%)',
        'hero-radial': 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(201,168,76,0.08) 0%, transparent 70%)',
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      animation: {
        'shimmer': 'shimmer 2.5s ease-in-out infinite',
        'float':   'float 6s ease-in-out infinite',
        'pulse-gold': 'pulse-gold 3s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%, 100%': { backgroundPosition: '-200% center' },
          '50%':      { backgroundPosition: '200% center' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
        'pulse-gold': {
          '0%, 100%': { opacity: '0.6' },
          '50%':      { opacity: '1' },
        },
      },
      transitionTimingFunction: {
        'expo-out':  'cubic-bezier(0.16, 1, 0.3, 1)',
        'expo-in':   'cubic-bezier(0.7, 0, 0.84, 0)',
        'spring':    'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      boxShadow: {
        'gold-sm': '0 0 0 1px rgba(201,168,76,0.3)',
        'gold-md': '0 0 0 1px rgba(201,168,76,0.4), 0 4px 24px rgba(201,168,76,0.1)',
        'gold-lg': '0 0 0 1px rgba(201,168,76,0.5), 0 8px 48px rgba(201,168,76,0.15)',
        'card':    '0 1px 0 rgba(255,255,255,0.04) inset, 0 1px 3px rgba(0,0,0,0.4)',
        'card-hover': '0 1px 0 rgba(255,255,255,0.06) inset, 0 4px 24px rgba(0,0,0,0.5)',
      },
    },
  },
  plugins: [],
}

export default config
