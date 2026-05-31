import Image from 'next/image'
import { Briefcase, Users, Building2, Gift, MessageCircle } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { Sparkle } from '@/components/decorations'
import { whatsappLink } from '@/lib/site'

const items = [
  { icon: Briefcase, label: 'Client Gifts' },
  { icon: Users, label: 'Employee Appreciation' },
  { icon: Building2, label: 'Corporate Events' },
  { icon: Gift, label: 'Dessert Gift Boxes' },
]

export function CorporateGifting() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-orange-500 to-orange-700 p-8 md:p-14">
          {/* decorative dots */}
          <div className="bg-soft-dots pointer-events-none absolute inset-0 opacity-30" />
          <Sparkle className="absolute right-10 top-8 size-8 text-primary-foreground/50 animate-wiggle" />

          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <div className="text-center text-primary-foreground lg:text-left">
              <p className="font-hand text-3xl text-orange-100">for your team</p>
              <h2 className="mt-1 font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl">
                Corporate Gifting,
                <br />
                Beautifully Boxed.
              </h2>
              <p className="mx-auto mt-5 max-w-md text-pretty font-sans text-lg text-orange-50/90 lg:mx-0">
                Impress clients and celebrate your team with premium dessert
                gift boxes — handcrafted, customizable, and ready to deliver
                across Sri Lanka.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-3">
                {items.map((it, i) => (
                  <Reveal
                    key={it.label}
                    delay={i * 80}
                    className="flex items-center gap-3 rounded-2xl bg-background/15 px-4 py-3 backdrop-blur"
                  >
                    <it.icon className="size-5 flex-shrink-0 text-primary-foreground" />
                    <span className="font-sans text-sm font-bold text-primary-foreground">
                      {it.label}
                    </span>
                  </Reveal>
                ))}
              </div>

              <a
                href={whatsappLink('Hi! I would like to enquire about corporate gifting.')}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-background px-7 py-4 font-sans text-base font-bold text-primary shadow-xl transition-transform hover:scale-105"
              >
                <MessageCircle className="size-5" />
                Enquire Now
              </a>
            </div>

            <Reveal delay={150} className="relative mx-auto aspect-square w-full max-w-sm">
              <div className="absolute inset-4 rounded-full bg-background/20 blur-2xl" />
              <Image
                src="/dessert-box.png"
                alt="Premium corporate dessert gift box with assorted brownies"
                width={600}
                height={600}
                className="drop-float relative z-10 h-full w-full animate-float-slow object-contain"
              />
            </Reveal>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
