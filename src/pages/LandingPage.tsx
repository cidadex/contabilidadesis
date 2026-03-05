import { Hero } from '@/sections/landing/Hero';
import { Features } from '@/sections/landing/Features';
import { HowItWorks } from '@/sections/landing/HowItWorks';
import { Pricing } from '@/sections/landing/Pricing';
import { Testimonials } from '@/sections/landing/Testimonials';
import { FAQ } from '@/sections/landing/FAQ';
import { CTA } from '@/sections/landing/CTA';
import { Footer } from '@/sections/landing/Footer';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <Features />
      <HowItWorks />
      <Pricing />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}
