import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { Squiggle } from '@/components/decorations'

const images = [
  { src: '/gallery-1.png', alt: 'Array of gourmet brownies on parchment', h: 'h-72' },
  { src: '/gallery-3.png', alt: 'Personalized brownie birthday cake', h: 'h-96' },
  { src: '/gallery-2.png', alt: 'Fudgy brownie broken in half', h: 'h-80' },
  { src: '/gallery-4.png', alt: 'Corporate dessert gift boxes', h: 'h-72' },
  { src: '/brownie-cake.png', alt: 'Layered brownie cake', h: 'h-96' },
  { src: '/dessert-box.png', alt: 'Open dessert box of treats', h: 'h-64' },
  { src: '/cupcakes.png', alt: 'Chocolate cupcakes', h: 'h-72' },
  { src: '/cookies.png', alt: 'Stack of cookies', h: 'h-64' },
]

export function Gallery() {
  return (
    <section id="gallery" className="relative overflow-hidden bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <p className="font-hand text-3xl text-primary">straight from the oven</p>
          <h2 className="relative mt-1 inline-block font-display text-4xl font-bold tracking-tight text-foreground md:text-6xl">
            The Gallery
            <Squiggle className="absolute -bottom-4 left-1/2 h-4 w-32 -translate-x-1/2" />
          </h2>
          <p className="mt-6 font-sans text-lg text-muted-foreground">
            A little taste of the sweet things we make every day.
          </p>
        </Reveal>

        <div className="columns-1 gap-5 sm:columns-2 lg:columns-4 [&>*]:mb-5">
          {images.map((img, i) => (
            <Reveal
              key={img.src + i}
              delay={(i % 4) * 70}
              className="group relative block break-inside-avoid overflow-hidden rounded-[2rem] border-4 border-background shadow-lg"
            >
              <Image
                src={img.src || '/placeholder.svg'}
                alt={img.alt}
                width={500}
                height={600}
                className={`w-full ${img.h} object-cover transition-transform duration-500 group-hover:scale-110`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-700/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
