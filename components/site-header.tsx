'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { Menu, X, MessageCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { site, whatsappLink } from '@/lib/site'

const navItems = [
  { label: 'Collection', href: '#collection' },
  { label: 'Our Story', href: '#story' },
  { label: 'Custom Cakes', href: '#custom' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled ? 'py-2' : 'py-4',
      )}
    >
      <div className="mx-auto flex max-w-7xl items-start justify-between gap-4 px-4">
        <div className="flex min-w-0 items-center">
          <a
            href="#top"
            className="block w-48 shrink-0 sm:w-52 lg:w-60"
            aria-label={site.name}
          >
            <Image
              src="/butterly-bakes-logo-cropped.svg"
              alt=""
              width={1000}
              height={620}
              className="block h-auto w-full"
              priority
            />
          </a>
          <span className="sr-only">{site.name}</span>
        </div>

        {/* Pill nav bar */}
        <div
          className={cn(
            'flex items-center justify-end gap-4 rounded-full border border-orange-100 px-4 py-2 transition-all duration-300 md:px-6',
            scrolled
              ? 'bg-background/90 shadow-lg shadow-orange-500/10 backdrop-blur-md'
              : 'bg-background/60 backdrop-blur-sm',
          )}
        >
          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 font-sans text-sm font-semibold text-foreground/80 transition-colors hover:bg-orange-50 hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={whatsappLink('Hi Butterly Bakes! I would like to place an order.')}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-sans text-sm font-bold text-primary-foreground shadow-md shadow-orange-500/30 transition-transform hover:scale-105 sm:flex"
          >
            <MessageCircle className="size-4" />
            Order Now
          </a>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex size-10 items-center justify-center rounded-full bg-orange-50 text-primary lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          'fixed inset-0 z-50 transition-opacity duration-300 lg:hidden',
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
        )}
      >
        <button
          aria-label="Close menu"
          className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        />
        <div
          className={cn(
            'absolute right-0 top-0 flex h-full w-[80%] max-w-sm flex-col bg-background p-6 shadow-2xl transition-transform duration-300',
            open ? 'translate-x-0' : 'translate-x-full',
          )}
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-lg font-bold text-foreground">Menu</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex size-10 items-center justify-center rounded-full bg-orange-50 text-primary"
              aria-label="Close menu"
            >
              <X className="size-5" />
            </button>
          </div>

          <nav className="mt-10 flex flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 font-display text-xl font-semibold text-foreground transition-colors hover:bg-orange-50 hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={whatsappLink('Hi Butterly Bakes! I would like to place an order.')}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
            className="mt-auto flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3.5 font-sans text-base font-bold text-primary-foreground shadow-lg"
          >
            <MessageCircle className="size-5" />
            Order on WhatsApp
          </a>
          <p className="mt-3 text-center font-hand text-2xl text-primary">
            {site.whatsappDisplay}
          </p>
        </div>
      </div>
    </header>
  )
}
