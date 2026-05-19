import type { Metadata } from 'next'
import '../styles/globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Oasis Digital — Premium Digital Marketing Agency | Boston, MA',
    template: '%s | Oasis Digital',
  },
  description:
    'Boston-based digital marketing agency specializing in branding, social media management, website design, and content creation. Premium results for ambitious brands.',
  keywords: [
    'digital marketing agency Boston',
    'branding agency',
    'social media management',
    'website design Boston',
    'content creation',
    'SEO Boston',
  ],
  authors: [{ name: 'Oasis Digital' }],
  creator: 'Oasis Digital',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://oasisdigital.com',
    siteName: 'Oasis Digital',
    title: 'Oasis Digital — Premium Digital Marketing Agency',
    description:
      'Boston-based digital marketing agency. We build brands that command attention.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Oasis Digital — Premium Digital Marketing Agency',
    description: 'Boston-based digital marketing agency. We build brands that command attention.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-black text-white antialiased">
        {children}
      </body>
    </html>
  )
}
