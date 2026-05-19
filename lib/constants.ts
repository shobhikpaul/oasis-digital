// ── Navigation ───────────────────────────────────────────────────────
export const NAV_LINKS = [
  { label: 'Services',     href: '#services' },
  { label: 'Work',         href: '#work' },
  { label: 'Pricing',      href: '#pricing' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact',      href: '#contact' },
] as const

// ── Services ─────────────────────────────────────────────────────────
export const SERVICES = [
  {
    id: 'digital-marketing',
    icon: 'TrendingUp',
    title: 'Digital Marketing',
    description:
      'Data-driven campaigns across search, display, and programmatic channels. We build full-funnel strategies that convert intent into revenue.',
    tags: ['SEO', 'PPC', 'Analytics', 'Email'],
  },
  {
    id: 'branding',
    icon: 'Layers',
    title: 'Brand Identity',
    description:
      'From mark to manifesto — we craft identities that command rooms. Visual systems built to scale across every touchpoint.',
    tags: ['Logo Design', 'Brand Strategy', 'Style Guides', 'Positioning'],
  },
  {
    id: 'social-media',
    icon: 'Share2',
    title: 'Social Media',
    description:
      'Content that stops the scroll. Strategy, creation, scheduling, and reporting across Instagram, LinkedIn, TikTok, and X.',
    tags: ['Strategy', 'Content', 'Community', 'Paid Social'],
  },
  {
    id: 'web-design',
    icon: 'Monitor',
    title: 'Website Design',
    description:
      'High-converting, visually arresting websites. We build in Next.js, Webflow, and Framer — every pixel considered, every interaction intentional.',
    tags: ['Next.js', 'Webflow', 'UI/UX', 'CRO'],
  },
  {
    id: 'content',
    icon: 'PenLine',
    title: 'Content Creation',
    description:
      'Long-form articles, video scripts, short-form social, and brand copywriting. Content that earns attention and builds authority.',
    tags: ['Copywriting', 'Video', 'Blog', 'Brand Voice'],
  },
] as const

// ── Stats ─────────────────────────────────────────────────────────────
export const STATS = [
  { value: '120+', label: 'Clients served' },
  { value: '$4.2M', label: 'Revenue generated' },
  { value: '98%', label: 'Client retention' },
  { value: '5★', label: 'Average rating' },
] as const

// ── Pricing Packages ─────────────────────────────────────────────────
export const PRICING = [
  {
    id: 'social',
    name: 'Social Starter',
    price: 997,
    period: '/mo',
    description: 'Professional social media presence that builds your audience consistently.',
    highlight: false,
    features: [
      '3 platforms managed',
      '16 posts per month',
      'Custom graphics & copy',
      'Monthly analytics report',
      'Community management',
      '1 strategy call / month',
    ],
    cta: 'Get started',
  },
  {
    id: 'growth',
    name: 'Growth Suite',
    price: 2497,
    period: '/mo',
    description: 'The complete digital presence package for scaling brands.',
    highlight: true,
    badge: 'Most Popular',
    features: [
      'Everything in Social Starter',
      'Custom website (5 pages)',
      'SEO foundation & audit',
      'Google Ads management',
      '32 posts per month',
      'Bi-weekly strategy calls',
      'Priority Slack support',
    ],
    cta: 'Start growing',
  },
  {
    id: 'brand',
    name: 'Brand Authority',
    price: 4997,
    period: '/mo',
    description: 'Full-service marketing for brands ready to dominate their market.',
    highlight: false,
    features: [
      'Everything in Growth Suite',
      'Complete brand identity',
      'Content production team',
      'Email marketing system',
      'PR & media outreach',
      'Dedicated account manager',
      'Weekly reporting dashboard',
    ],
    cta: 'Let\'s talk',
  },
] as const

// ── Portfolio Projects ────────────────────────────────────────────────
export const PROJECTS = [
  {
    id: 'luxe-salon',
    category: 'Branding + Web',
    title: 'Luxe Salon Group',
    description: 'Complete rebrand and website for a 12-location salon chain. 280% increase in online bookings.',
    result: '+280% bookings',
    color: '#1A1410',
    accentColor: '#C9A84C',
  },
  {
    id: 'harbourview',
    category: 'Digital Marketing',
    title: 'Harbourview Hotels',
    description: 'Full-funnel paid media campaign. $380K in direct bookings in 90 days.',
    result: '$380K revenue',
    color: '#0F1A1A',
    accentColor: '#4C9AC9',
  },
  {
    id: 'northfield',
    category: 'Social Media',
    title: 'Northfield Medical',
    description: 'Social media strategy that grew their patient acquisition by 4x in six months.',
    result: '4× patient growth',
    color: '#141018',
    accentColor: '#9A4CC9',
  },
  {
    id: 'ironclad',
    category: 'Web Design',
    title: 'Ironclad Fitness',
    description: 'Conversion-optimized website and membership funnel. 65% lower CAC.',
    result: '−65% CAC',
    color: '#181010',
    accentColor: '#C94C4C',
  },
] as const

// ── Testimonials ──────────────────────────────────────────────────────
export const TESTIMONIALS = [
  {
    id: 1,
    quote:
      'Oasis Digital didn\'t just redesign our brand — they redefined how we show up in the market. Revenue from digital channels tripled in the first year.',
    name: 'Sarah Chen',
    title: 'CEO, Luxe Salon Group',
    avatar: 'SC',
    rating: 5,
  },
  {
    id: 2,
    quote:
      'The team understood our hospitality brand immediately. The campaign they built was elegant, targeted, and drove $380K in direct bookings in our first quarter together.',
    name: 'Marcus Rivera',
    title: 'Director of Marketing, Harbourview Hotels',
    avatar: 'MR',
    rating: 5,
  },
  {
    id: 3,
    quote:
      'We\'d worked with three agencies before Oasis. None of them came close to the strategic depth and creative quality they brought from day one.',
    name: 'Dr. Priya Nair',
    title: 'Founder, Northfield Medical Group',
    avatar: 'PN',
    rating: 5,
  },
  {
    id: 4,
    quote:
      'The website they built for us looks like nothing else in our industry. Our conversion rate doubled in the first month. Worth every cent.',
    name: 'James Holloway',
    title: 'Owner, Ironclad Fitness',
    avatar: 'JH',
    rating: 5,
  },
] as const

// ── WhatsApp ──────────────────────────────────────────────────────────
export const WHATSAPP_NUMBER = '+16175550191'
export const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hi Oasis Digital! I'd like to discuss a project."
)
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}?text=${WHATSAPP_MESSAGE}`

// ── Company ───────────────────────────────────────────────────────────
export const COMPANY = {
  name:    'Oasis Digital',
  tagline: 'We build brands that command attention.',
  email:   'hello@oasisdigital.com',
  phone:   '+1 (617) 555-0191',
  address: 'Boston, Massachusetts',
  social: {
    instagram: 'https://instagram.com/oasisdigital',
    linkedin:  'https://linkedin.com/company/oasisdigital',
    twitter:   'https://twitter.com/oasisdigital',
  },
} as const
