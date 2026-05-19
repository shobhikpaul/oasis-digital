import Navbar          from '@/components/layout/Navbar'
import Footer          from '@/components/layout/Footer'
import WhatsAppFAB     from '@/components/ui/WhatsAppFAB'
import HeroSection     from '@/components/sections/HeroSection'
import ServicesSection from '@/components/sections/ServicesSection'
import WorkSection     from '@/components/sections/WorkSection'
import PricingSection  from '@/components/sections/PricingSection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import CTASection      from '@/components/sections/CTASection'
import ContactSection  from '@/components/sections/ContactSection'

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        <HeroSection />
        <ServicesSection />
        <WorkSection />
        <PricingSection />
        <TestimonialsSection />
        <CTASection />
        <ContactSection />
      </main>

      <Footer />
      <WhatsAppFAB />
    </>
  )
}
