import { Croissant, Sparkles, Brush, HandHeart, Package, MessageCircle } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { DotCluster, ChocoScatter } from '@/components/decorations'

const reasons = [
  { icon: Croissant, title: 'Freshly Baked', desc: 'Every order is baked fresh, never sitting on a shelf.' },
  { icon: Sparkles, title: 'Premium Ingredients', desc: 'Real butter, rich chocolate — no shortcuts, ever.' },
  { icon: Brush, title: 'Custom Made', desc: 'Designed around your occasion, flavour & theme.' },
  { icon: HandHeart, title: 'Handmade With Care', desc: 'Crafted by hand, with butter and a whole lot of love.' },
  { icon: Package, title: 'Beautiful Packaging', desc: 'Gift-ready boxes that look as good as they taste.' },
  { icon: MessageCircle, title: 'Easy WhatsApp Ordering', desc: 'Order in seconds — just send us a message.' },
]

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <DotCluster className="absolute right-8 top-20 hidden h-16 w-16 md:block" />
      <ChocoScatter
        items={[
          { type: 'chunk', className: 'left-[3%] top-[30%] size-8 hidden lg:block', anim: 'animate-drift' },
          { type: 'crumb', className: 'left-[30%] top-[10%] size-4', anim: 'animate-float-tiny', delay: '0.4s' },
          { type: 'ball', className: 'right-[5%] bottom-[18%] size-7 hidden md:block', anim: 'animate-bob', delay: '0.6s' },
          { type: 'brownie', className: 'right-[2%] top-[44%] size-9 hidden lg:block', anim: 'animate-sway' },
          { type: 'crumb', className: 'left-[8%] bottom-[10%] size-4', anim: 'animate-float-tiny', delay: '0.9s' },
        ]}
      />
      <div className="mx-auto max-w-7xl px-4">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <p className="font-hand text-3xl text-primary">why butterly?</p>
          <h2 className="mt-1 font-display text-4xl font-bold tracking-tight text-foreground md:text-6xl">
            Why Choose Us
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal
              key={r.title}
              delay={i * 70}
              className="group relative overflow-hidden rounded-[2rem] border border-orange-100 bg-background p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl hover:shadow-orange-500/10"
            >
              <span className="flex size-14 items-center justify-center rounded-2xl bg-orange-50 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <r.icon className="size-6" />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-foreground">
                {r.title}
              </h3>
              <p className="mt-2 font-sans text-base leading-relaxed text-muted-foreground">
                {r.desc}
              </p>
              <span className="pointer-events-none absolute -bottom-6 -right-4 font-display text-7xl font-bold text-orange-50">
                {String(i + 1).padStart(2, '0')}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
