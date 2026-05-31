import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { Squiggle, DotCluster, ChocoScatter } from '@/components/decorations'
import { whatsappLink } from '@/lib/site'

type Item = {
  title: string
  desc: string
  img: string
  tag: string
  span: string
  bg: string
}

const items: Item[] = [
  {
    title: 'Signature Brownies',
    desc: 'Rich, fudgy, gourmet brownies in our most-loved flavours.',
    img: '/brownie-single.png',
    tag: 'Bestseller',
    span: 'lg:col-span-2 lg:row-span-2',
    bg: 'from-orange-100 to-orange-200',
  },
  {
    title: 'Brownie Birthday Cakes',
    desc: 'Layered brownie cakes made for the big celebration.',
    img: '/brownie-cake.png',
    tag: 'Celebrate',
    span: 'lg:col-span-2',
    bg: 'from-orange-50 to-orange-100',
  },
  {
    title: 'Dessert Boxes',
    desc: 'A curated box of sweet treats to gift & share.',
    img: '/dessert-box.png',
    tag: 'Gifting',
    span: '',
    bg: 'from-orange-100 to-orange-200',
  },
  {
    title: 'Custom Brownie Gifts',
    desc: 'Personalized brownies for every occasion.',
    img: '/brownie-hero.png',
    tag: 'Custom',
    span: '',
    bg: 'from-orange-50 to-orange-100',
  },
  {
    title: 'Cupcakes',
    desc: 'Soft, swirled & topped with love.',
    img: '/cupcakes.png',
    tag: 'Sweet',
    span: '',
    bg: 'from-orange-100 to-orange-200',
  },
  {
    title: 'Cookies',
    desc: 'Gooey, golden & irresistibly chunky.',
    img: '/cookies.png',
    tag: 'Crunch',
    span: '',
    bg: 'from-orange-50 to-orange-100',
  },
]

export function SignatureCollection() {
  return (
    <section id="collection" className="relative overflow-hidden py-20 md:py-28">
      <DotCluster className="absolute left-6 top-16 hidden h-16 w-16 md:block" />
      <ChocoScatter
        items={[
          { type: 'chunk', className: 'right-[5%] top-[12%] size-8 hidden md:block', anim: 'animate-drift' },
          { type: 'crumb', className: 'left-[40%] top-[8%] size-4', anim: 'animate-float-tiny', delay: '0.5s' },
          { type: 'ball', className: 'left-[2%] bottom-[24%] size-6 hidden lg:block', anim: 'animate-bob', delay: '0.8s' },
          { type: 'crumb', className: 'right-[12%] bottom-[10%] size-4', anim: 'animate-float-tiny', delay: '1.1s' },
        ]}
      />
      <div className="mx-auto max-w-7xl px-4">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <p className="font-hand text-3xl text-primary">our menu</p>
          <h2 className="relative mt-1 inline-block font-display text-4xl font-bold tracking-tight text-foreground md:text-6xl">
            Signature Collection
            <Squiggle className="absolute -bottom-4 left-1/2 h-4 w-40 -translate-x-1/2" />
          </h2>
          <p className="mt-6 text-pretty font-sans text-lg text-muted-foreground">
            Everything we bake is handcrafted, customized, and made fresh — with
            gourmet brownies as the heart of it all.
          </p>
        </Reveal>

        <div className="grid auto-rows-[200px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <Reveal
              key={item.title}
              delay={i * 70}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-[2rem] bg-gradient-to-br ${item.bg} p-6 ${item.span}`}
            >
              <div className="relative z-10 flex items-start justify-between">
                <span className="rounded-full bg-background/80 px-3 py-1 font-sans text-xs font-bold uppercase tracking-wide text-primary backdrop-blur">
                  {item.tag}
                </span>
                <a
                  href={whatsappLink(`Hi! I'm interested in your ${item.title}.`)}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Order ${item.title}`}
                  className="flex size-9 items-center justify-center rounded-full bg-background text-primary shadow transition-transform group-hover:rotate-45"
                >
                  <ArrowUpRight className="size-4" />
                </a>
              </div>

              <Image
                src={item.img || '/placeholder.svg'}
                alt={item.title}
                width={400}
                height={400}
                className="pointer-events-none absolute -bottom-4 -right-4 z-0 h-2/3 w-2/3 object-contain drop-shadow-xl transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-6"
              />

              <div className="relative z-10 max-w-[70%]">
                <h3 className="font-display text-xl font-bold leading-tight text-foreground md:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-1 font-sans text-sm text-foreground/70">
                  {item.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
