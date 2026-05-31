import Image from 'next/image'
import { Heart } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { Blob, Sparkle, Arrow, ChocoScatter } from '@/components/decorations'

export function BrandStory() {
  return (
    <section
      id="story"
      className="relative overflow-hidden bg-secondary py-20 md:py-28"
    >
      <Blob className="-right-24 top-10 h-80 w-80 opacity-60" color="var(--orange-100)" />
      <ChocoScatter
        items={[
          { type: 'chunk', className: 'left-[6%] top-[16%] size-8 hidden md:block', anim: 'animate-drift' },
          { type: 'crumb', className: 'left-[46%] top-[8%] size-5', anim: 'animate-float-tiny', delay: '0.5s' },
          { type: 'ball', className: 'right-[8%] bottom-[20%] size-7', anim: 'animate-bob', delay: '0.3s' },
          { type: 'brownie', className: 'right-[2%] top-[40%] size-9 hidden lg:block', anim: 'animate-sway', delay: '0.7s' },
          { type: 'crumb', className: 'left-[12%] bottom-[12%] size-4', anim: 'animate-float-tiny', delay: '1s' },
        ]}
      />
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 lg:grid-cols-2">
        {/* Images */}
        <Reveal className="relative mx-auto h-[420px] w-full max-w-md md:h-[500px]">
          <div className="absolute left-0 top-0 h-3/4 w-3/5 overflow-hidden rounded-[2.5rem] border-8 border-background shadow-2xl">
            <Image
              src="/gallery-2.png"
              alt="Hands breaking a fudgy brownie in half"
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute bottom-0 right-0 h-3/5 w-3/5 overflow-hidden rounded-[2.5rem] border-8 border-background shadow-2xl">
            <Image
              src="/gallery-1.png"
              alt="Array of gourmet brownies on parchment"
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute -right-2 top-2 z-10 flex size-24 animate-float-mid items-center justify-center rounded-full bg-primary text-center font-display text-sm font-bold leading-tight text-primary-foreground shadow-xl md:size-28">
            100% Fresh & Handmade
          </div>
          <Sparkle className="absolute bottom-6 left-2 size-7 animate-wiggle" />
        </Reveal>

        {/* Text */}
        <Reveal delay={120} className="relative text-center lg:text-left">
          <p className="font-hand text-3xl text-primary">our story</p>
          <h2 className="mt-1 font-display text-4xl font-bold leading-[1.05] tracking-tight text-foreground md:text-6xl">
            Baked with{' '}
            <span className="text-primary text-shadow-soft">Butter</span> &amp;{' '}
            <span className="relative inline-block text-primary text-shadow-soft">
              Love
              <Heart className="absolute -right-8 -top-2 size-6 fill-primary text-primary" />
            </span>
          </h2>

          <p className="mt-6 text-pretty font-sans text-lg leading-relaxed text-muted-foreground">
            Butterly Bakes is a Sri Lankan specialty dessert brand built around
            one simple obsession — <strong className="text-foreground">gourmet brownies</strong>.
            From rich brownie birthday cakes to thoughtfully curated dessert
            boxes, every single order is handcrafted, customized, and baked
            fresh just for you.
          </p>
          <p className="mt-4 text-pretty font-sans text-lg leading-relaxed text-muted-foreground">
            We cater to birthdays, anniversaries, corporate gifts, and every
            celebration worth making sweeter.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            {['Birthdays', 'Anniversaries', 'Corporate Gifts', 'Celebrations'].map(
              (t) => (
                <span
                  key={t}
                  className="rounded-full border border-orange-200 bg-background px-4 py-2 font-sans text-sm font-bold text-primary"
                >
                  {t}
                </span>
              ),
            )}
          </div>
          <Arrow className="absolute -bottom-10 right-8 hidden h-16 w-24 rotate-12 lg:block" />
        </Reveal>
      </div>
    </section>
  )
}
