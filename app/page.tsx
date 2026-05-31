import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { SignatureCollection } from '@/components/signature-collection'
import { BrandStory } from '@/components/brand-story'
import { CustomCakes } from '@/components/custom-cakes'
import { CorporateGifting } from '@/components/corporate-gifting'
import { Gallery } from '@/components/gallery'
import { WhyChooseUs } from '@/components/why-choose-us'
import { HowToOrder } from '@/components/how-to-order'
import { Testimonials } from '@/components/testimonials'
import { FinalCta } from '@/components/final-cta'
import { SiteFooter } from '@/components/site-footer'
import { FloatingWhatsApp } from '@/components/floating-whatsapp'

export default function Page() {
  return (
    <main className="overflow-x-hidden bg-background">
      <SiteHeader />
      <Hero />
      <SignatureCollection />
      <BrandStory />
      <CustomCakes />
      <CorporateGifting />
      <Gallery />
      <WhyChooseUs />
      <HowToOrder />
      <Testimonials />
      <FinalCta />
      <SiteFooter />
      <FloatingWhatsApp />
    </main>
  )
}
