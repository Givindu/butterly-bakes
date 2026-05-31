import { MessageCircle, Sliders, Gift } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { Arrow, ChocoBall, ChocoScatter } from '@/components/decorations'

const steps = [
  {
    no: '01',
    icon: MessageCircle,
    title: 'Message us on WhatsApp',
    desc: 'Send us a quick message with what you have in mind.',
  },
  {
    no: '02',
    icon: Sliders,
    title: 'Customize your order',
    desc: 'Choose flavours, size, design and a personal message.',
  },
  {
    no: '03',
    icon: Gift,
    title: 'Receive your sweet treats',
    desc: 'We bake fresh and get your treats ready for the big day.',
  },
]

export function HowToOrder() {
  return (
    <section className="relative overflow-hidden bg-secondary py-20 md:py-28">
      <ChocoBall className="absolute left-10 top-14 hidden size-10 animate-float-mid md:block" />
      <ChocoScatter
        items={[
          { type: 'crumb', className: 'left-[24%] top-[14%] size-5', anim: 'animate-float-tiny', delay: '0.3s' },
          { type: 'chunk', className: 'right-[6%] top-[20%] size-8 hidden md:block', anim: 'animate-drift' },
          { type: 'ball', className: 'right-[18%] bottom-[12%] size-6', anim: 'animate-bob', delay: '0.7s' },
          { type: 'brownie', className: 'left-[4%] bottom-[16%] size-9 hidden lg:block', anim: 'animate-sway', delay: '0.5s' },
        ]}
      />
      <div className="mx-auto max-w-7xl px-4">
        <Reveal className="mx-auto mb-16 max-w-2xl text-center">
          <p className="font-hand text-3xl text-primary">it&apos;s this easy</p>
          <h2 className="mt-1 font-display text-4xl font-bold tracking-tight text-foreground md:text-6xl">
            How To Order
          </h2>
        </Reveal>

        <div className="relative grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal
              key={s.no}
              delay={i * 120}
              className="relative flex flex-col items-center rounded-[2.5rem] border border-orange-100 bg-background px-6 py-10 text-center shadow-sm"
            >
              <span className="absolute -top-6 left-1/2 flex size-12 -translate-x-1/2 items-center justify-center rounded-full bg-primary font-display text-lg font-bold text-primary-foreground shadow-lg">
                {s.no}
              </span>
              <span className="mt-4 flex size-20 items-center justify-center rounded-full bg-orange-50 text-primary">
                <s.icon className="size-9" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold text-foreground">
                {s.title}
              </h3>
              <p className="mt-2 font-sans text-base leading-relaxed text-muted-foreground">
                {s.desc}
              </p>

              {i < steps.length - 1 && (
                <Arrow className="absolute -right-6 top-1/2 z-10 hidden h-12 w-16 md:block" />
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
