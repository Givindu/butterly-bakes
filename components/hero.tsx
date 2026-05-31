'use client'

import Image from 'next/image'
import { MessageCircle, ArrowDown, Phone } from 'lucide-react'
import {
  Blob,
  DotCluster,
  Squiggle,
  Sparkle,
  ChocoBall,
  ChocoScatter,
} from '@/components/decorations'
import { site, whatsappLink } from '@/lib/site'

const badges = [
  { label: 'Freshly Baked', className: 'left-0 top-6 animate-float-slow' },
  { label: 'Custom Orders', className: 'right-2 top-24 animate-float-mid' },
  { label: 'Brownie Cakes', className: 'left-2 bottom-28 animate-float-mid' },
  { label: 'Dessert Boxes', className: 'right-0 bottom-8 animate-float-slow' },
]

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-wavy-grid pb-16 pt-32 md:pb-24 md:pt-40"
    >
      {/* decorative background */}
      <Blob className="-left-24 top-10 h-72 w-72 opacity-60" color="var(--orange-100)" />
      <Blob className="-right-20 bottom-0 h-80 w-80 opacity-50" color="var(--orange-200)" />
      <DotCluster className="absolute right-10 top-28 hidden h-20 w-20 md:block" rows={4} cols={4} />
      <Sparkle className="absolute left-[8%] top-44 hidden size-8 animate-wiggle md:block" />
      <ChocoBall className="absolute left-[42%] top-24 hidden size-10 animate-float-mid md:block" />

      <div className="absolute -left-48 -top-16 z-50 h-60 w-88 overflow-hidden md:-left-48 md:-top-14 md:h-68 md:w-[46rem]">
        <div className="relative h-full w-full">
          <Image
            src="/butterly-bakes-logo.svg"
            alt="Butterly Bakes"
            fill
            className="object-contain"
            sizes="(min-width: 768px) 40rem, 24rem"
            priority
          />
        </div>
      </div>

      <ChocoScatter
        items={[
          { type: 'chunk', className: 'left-[4%] top-[55%] size-9', anim: 'animate-drift' },
          { type: 'crumb', className: 'left-[20%] top-[18%] size-5', anim: 'animate-float-tiny', delay: '0.4s' },
          { type: 'brownie', className: 'right-[6%] top-[30%] size-10 hidden md:block', anim: 'animate-sway' },
          { type: 'ball', className: 'right-[16%] bottom-[14%] size-6', anim: 'animate-bob', delay: '0.8s' },
          { type: 'crumb', className: 'left-[48%] bottom-[8%] size-4', anim: 'animate-float-tiny', delay: '1.1s' },
          { type: 'chunk', className: 'right-[40%] top-[12%] size-6 hidden md:block', anim: 'animate-float-tiny', delay: '0.2s' },
        ]}
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 lg:grid-cols-2 lg:gap-6">
        {/* LEFT */}
        <div className="relative isolate z-10 text-center lg:text-left">
          <div className="pointer-events-none absolute -inset-x-12 -inset-y-16 -z-10" aria-hidden="true">
            <Image
              src="/chocolate-splash-bg.png"
              alt=""
              width={1536}
              height={1024}
              className="absolute -left-[24%] top-[4%] w-[110%] max-w-none -rotate-6 opacity-[0.15] mix-blend-multiply"
            />
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-1.5 font-sans text-sm font-bold text-primary">
            <span className="size-2 animate-pulse rounded-full bg-primary" />
            {site.tagline}
          </span>

          <h1 className="mt-5 font-display text-5xl font-bold leading-[0.95] tracking-tight text-foreground sm:text-6xl md:text-7xl">
            Brownies
            <br />
            <span className="relative inline-block text-primary text-shadow-pop">
              Worth
              <Squiggle className="absolute -bottom-3 left-0 h-4 w-full" />
            </span>{' '}
            <span className="text-foreground">Celebrating.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-pretty font-sans text-lg leading-relaxed text-muted-foreground lg:mx-0">
            Handcrafted gourmet brownies, brownie birthday cakes, dessert boxes,
            and personalized sweet treats baked with butter and love.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
            <a
              href={whatsappLink('Hi Butterly Bakes! I would like to place an order.')}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 font-sans text-base font-bold text-primary-foreground shadow-xl shadow-orange-500/30 transition-transform hover:scale-105 sm:w-auto"
            >
              <MessageCircle className="size-5" />
              Order on WhatsApp
            </a>
            <a
              href="#collection"
              className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-primary bg-background px-7 py-4 font-sans text-base font-bold text-primary transition-colors hover:bg-orange-50 sm:w-auto"
            >
              Explore Our Treats
              <ArrowDown className="size-5" />
            </a>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 font-sans text-sm font-semibold text-foreground/70 lg:justify-start">
            <span className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Phone className="size-4" />
            </span>
            WhatsApp Orders
            <span className="font-hand text-2xl text-primary">{site.whatsappDisplay}</span>
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative mx-auto aspect-square w-full max-w-md lg:max-w-xl">
          {/* circular backdrop */}
          <div className="absolute inset-6 rounded-full bg-gradient-to-br from-orange-200 to-orange-400 opacity-70 blur-2xl" />
          <div className="absolute inset-10 rounded-full border-2 border-dashed border-orange-300 animate-spin-slow" />

          <Image
            src="/brownie-hero.png"
            alt="Stack of gourmet chocolate fudge brownies"
            width={700}
            height={700}
            priority
            className="drop-float relative z-10 h-full w-full animate-float-slow object-contain"
          />

          {/* floating badges */}
          {badges.map((b) => (
            <span
              key={b.label}
              className={`absolute z-20 rounded-2xl border border-orange-100 bg-background/95 px-4 py-2 font-sans text-sm font-bold text-foreground shadow-lg shadow-orange-500/10 backdrop-blur ${b.className}`}
            >
              <span className="mr-1.5 text-primary">●</span>
              {b.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
