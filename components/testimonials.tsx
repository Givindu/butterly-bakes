import { Star, Quote } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { Sparkle, DotCluster } from '@/components/decorations'

const reviews = [
  {
    name: 'Tharushi P.',
    role: 'Birthday Order',
    text: 'The brownie cake was unreal! So fudgy and the personalized message made my sister cry happy tears. Best brownies in Sri Lanka, hands down.',
    rotate: 'md:-rotate-2',
  },
  {
    name: 'Dinesh R.',
    role: 'Corporate Gifting',
    text: 'Ordered dessert boxes for our whole team. Beautifully packaged and everyone kept asking where they were from. Will absolutely reorder.',
    rotate: 'md:rotate-1',
  },
  {
    name: 'Amaya S.',
    role: 'Anniversary',
    text: 'Ordering on WhatsApp was so easy and they customized everything exactly how I wanted. The brownies tasted like pure butter and love!',
    rotate: 'md:rotate-2',
  },
]

export function Testimonials() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <Sparkle className="absolute left-[15%] top-16 size-7 animate-wiggle" />
      <DotCluster className="absolute right-10 bottom-20 hidden h-16 w-16 md:block" />
      <div className="mx-auto max-w-7xl px-4">
        <Reveal className="mx-auto mb-16 max-w-2xl text-center">
          <p className="font-hand text-3xl text-primary">happy tummies</p>
          <h2 className="mt-1 font-display text-4xl font-bold tracking-tight text-foreground md:text-6xl">
            Customer Love
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal
              key={r.name}
              delay={i * 110}
              className={`relative rounded-[2rem] border border-orange-100 bg-background p-7 shadow-lg shadow-orange-500/5 transition-transform hover:rotate-0 ${r.rotate}`}
            >
              <Quote className="size-9 fill-orange-100 text-orange-100" />
              <div className="mt-2 flex gap-1">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="size-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="mt-4 text-pretty font-sans text-base leading-relaxed text-foreground/80">
                {r.text}
              </p>
              <div className="mt-6 flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-full bg-primary font-display text-lg font-bold text-primary-foreground">
                  {r.name.charAt(0)}
                </span>
                <div>
                  <p className="font-display text-base font-bold text-foreground">
                    {r.name}
                  </p>
                  <p className="font-sans text-sm text-muted-foreground">
                    {r.role}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
