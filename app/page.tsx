import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { Hero } from '@/components/landing/hero'
import { HowItWorks } from '@/components/landing/how-it-works'
import { Features } from '@/components/landing/features'
import { Business } from '@/components/landing/business'
import { InvestmentCase } from '@/components/landing/investment-case'
import { Pricing } from '@/components/landing/pricing'
import { FaqCta } from '@/components/landing/faq-cta'

export default function Page() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <Hero />
        <HowItWorks />
        <Features />
        <Business />
        <InvestmentCase />
        <Pricing />
        <FaqCta />
      </main>
      <SiteFooter />
    </div>
  )
}
