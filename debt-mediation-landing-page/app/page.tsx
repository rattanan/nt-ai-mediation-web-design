import { SiteHeader } from '@/components/landing/site-header'
import { Hero } from '@/components/landing/hero'
import { TrustBar } from '@/components/landing/trust-bar'
import { Features } from '@/components/landing/features'
import { Timeline } from '@/components/landing/timeline'
import { Benefits } from '@/components/landing/benefits'
import { Stats } from '@/components/landing/stats'
import { Security } from '@/components/landing/security'
import { Testimonials } from '@/components/landing/testimonials'
import { CTA } from '@/components/landing/cta'
import { SiteFooter } from '@/components/landing/site-footer'

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <TrustBar />
        <Features />
        <Timeline />
        <Benefits />
        <Stats />
        <Security />
        <Testimonials />
        <CTA />
      </main>
      <SiteFooter />
    </div>
  )
}
