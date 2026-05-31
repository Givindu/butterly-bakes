import Image from 'next/image'
import { Cake, MessageSquareHeart, Palette, PartyPopper, MessageCircle } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { DotCluster, ChocoBall } from '@/components/decorations'
import { whatsappLink } from '@/lib/site'

const features = [
  { icon: Cake, title: 'Birthday Brownie Cakes', desc: 'Towering layers of fudgy brownie goodness.' },
  { icon: MessageSquareHeart, title: 'Personalized Messages', desc: 'Sweet words piped just for them.' },
  { icon: Palette, title: 'Custom Designs', desc: 'Your theme, colours & toppings — your way.' },
  { icon: PartyPopper, title: 'Celebration Themes', desc: 'Styled for every milestone moment.' },
]

export function CustomCakes() {
  return (
    <section id="custom" className="relative overflow-hidden py-20 md:py-28">
      <ChocoBall className="absolute right-12 top-10 hidden size-12 animate-float-slow md:block" />
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 lg:grid-cols-2">
        {/* Text + features */}
        <Reveal className="order-2 lg:order-1">
          <p className="font-hand text-3xl text-primary">made just for you</p>
          <h2 className="mt-1 font-display text-4xl font-bold leading-[1.05] tracking-tight text-foreground md:text-5xl">
            Custom Brownie Cakes
          </h2>
          <p className="mt-5 max-w-lg text-pretty font-sans text-lg text-muted-foreground">
            Tell us the occasion and we&apos;ll design a one-of-a-kind brownie
            cake — personalized, decorated, and baked fresh to make the moment
            unforgettable.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {features.map((f, i) => (
              <Reveal
                key={f.title}
                delay={i * 80}
                className="flex items-start gap-3 rounded-3xl border border-orange-100 bg-secondary/60 p-4"
              >
                <span className="flex size-11 flex-shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                  <f.icon className="size-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-foreground">
                    {f.title}
                  </h3>
                  <p className="font-sans text-sm text-muted-foreground">
                    {f.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <a
            href={whatsappLink('Hi! I would like to customize a brownie cake.')}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-sans text-base font-bold text-primary-foreground shadow-xl shadow-orange-500/30 transition-transform hover:scale-105"
          >
            <MessageCircle className="size-5" />
            Design Your Cake
          </a>
        </Reveal>

        {/* Image */}
        <Reveal delay={120} className="relative order-1 mx-auto aspect-square w-full max-w-md lg:order-2 lg:max-w-lg">
          <div className="absolute inset-8 rounded-[3rem] bg-gradient-to-br from-orange-200 to-orange-400 opacity-70 blur-2xl" />
          <DotCluster className="absolute -left-2 bottom-10 h-16 w-16" />
          <Image
            src="/brownie-cake.png"
            alt="Personalized brownie birthday cake with candle"
            width={700}
            height={700}
            className="drop-float relative z-10 h-full w-full animate-float-slow object-contain"
          />
        </Reveal>
      </div>
    </section>
  )
}
