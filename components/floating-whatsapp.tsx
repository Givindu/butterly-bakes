import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '@/lib/site'

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink('Hi Butterly Bakes! I would like to place an order.')}
      target="_blank"
      rel="noreferrer"
      aria-label="Order on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-primary px-4 py-3.5 font-sans text-sm font-bold text-primary-foreground shadow-2xl shadow-orange-500/40 transition-transform hover:scale-110"
    >
      <MessageCircle className="size-6" />
      <span className="hidden sm:inline">Order Now</span>
    </a>
  )
}
