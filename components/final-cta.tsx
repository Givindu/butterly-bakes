import Image from 'next/image'
import { MessageCircle } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { Sparkle, ChocoBall } from '@/components/decorations'
import { site, whatsappLink } from '@/lib/site'

export function FinalCta() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal className="relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-orange-400 via-orange-500 to-orange-700 px-6 py-16 text-center md:px-10 md:py-24">
          <div className="bg-soft-dots pointer-events-none absolute inset-0 opacity-25" />
          <Sparkle className="absolute left-10 top-10 size-9 text-primary-foreground/50 animate-wiggle" />
          <ChocoBall className="absolute right-12 top-12 hidden size-12 animate-float-mid md:block" />

          <Image
            src="/brownie-single.png"
            alt="Floating gourmet brownie"
            width={180}
            height={180}
            className="absolute -left-6 bottom-0 hidden w-40 animate-float-slow object-contain drop-shadow-2xl lg:block"
          />
          <Image
            src="/cookies.png"
            alt="Floating cookies"
            width={180}
            height={180}
            className="absolute -right-4 bottom-2 hidden w-40 animate-float-mid object-contain drop-shadow-2xl lg:block"
          />

          <div className="relative mx-auto max-w-3xl text-primary-foreground">
            <p className="font-hand text-3xl text-orange-100">go on, treat yourself</p>
            <h2 className="mt-2 text-balance font-display text-4xl font-bold leading-[1] tracking-tight md:text-6xl lg:text-7xl">
              Let&apos;s Make Your Celebration Sweeter.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-pretty font-sans text-lg text-orange-50/90">
              Order handcrafted brownies, brownie cakes, dessert boxes, and
              personalized treats today.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-4">
              <a
                href={whatsappLink('Hi Butterly Bakes! I would like to place an order.')}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-background px-8 py-4 font-sans text-lg font-bold text-primary shadow-2xl transition-transform hover:scale-105"
              >
                <MessageCircle className="size-5" />
                Order on WhatsApp
              </a>
              <p className="font-hand text-3xl text-primary-foreground">
                {site.whatsappDisplay}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
