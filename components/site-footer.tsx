import { MessageCircle, Instagram, Facebook, Globe, MapPin } from 'lucide-react'
import { site, whatsappLink } from '@/lib/site'

const quickLinks = [
  { label: 'Signature Collection', href: '#collection' },
  { label: 'Our Story', href: '#story' },
  { label: 'Custom Cakes', href: '#custom' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export function SiteFooter() {
  return (
    <footer id="contact" className="relative overflow-hidden bg-foreground pt-16 text-background">
      <div className="bg-soft-dots pointer-events-none absolute inset-0 opacity-10" />
      <div className="relative mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <span className="sr-only">{site.name}</span>
            <p className="mt-5 font-hand text-3xl text-primary">{site.tagline}</p>
            <p className="mt-3 max-w-xs font-sans text-sm leading-relaxed text-background/70">
              Sri Lanka&apos;s boutique home for handcrafted gourmet brownies,
              brownie cakes & personalized sweet treats.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-display text-lg font-bold text-background">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="font-sans text-sm text-background/70 transition-colors hover:text-primary"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-lg font-bold text-background">
              Get In Touch
            </h3>
            <ul className="mt-4 space-y-3.5 font-sans text-sm text-background/70">
              <li className="flex items-center gap-3">
                <MessageCircle className="size-4 flex-shrink-0 text-primary" />
                <a
                  href={whatsappLink('Hi Butterly Bakes!')}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-primary"
                >
                  {site.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Globe className="size-4 flex-shrink-0 text-primary" />
                <span>{site.website}</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="size-4 flex-shrink-0 text-primary" />
                <span>{site.country}</span>
              </li>
            </ul>
          </div>

          {/* Social + CTA */}
          <div>
            <h3 className="font-display text-lg font-bold text-background">
              Follow Along
            </h3>
            <div className="mt-4 flex gap-3">
              <a
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex size-11 items-center justify-center rounded-full bg-background/10 text-background transition-colors hover:bg-primary"
              >
                <Instagram className="size-5" />
              </a>
              <a
                href={site.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex size-11 items-center justify-center rounded-full bg-background/10 text-background transition-colors hover:bg-primary"
              >
                <Facebook className="size-5" />
              </a>
            </div>
            <a
              href={whatsappLink('Hi Butterly Bakes! I would like to place an order.')}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-sans text-sm font-bold text-primary-foreground transition-transform hover:scale-105"
            >
              <MessageCircle className="size-4" />
              Order Now
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-background/15 py-6 text-center md:flex-row md:text-left">
          <p className="font-sans text-xs text-background/60">
            © {new Date().getFullYear()} Butterly Bakes. All rights reserved.
          </p>
          <p className="font-sans text-xs text-background/60">
            Baked fresh in {site.country} · {site.website}
          </p>
        </div>
      </div>
    </footer>
  )
}
