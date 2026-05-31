import type { Metadata, Viewport } from 'next'
import { Fredoka, Nunito, Caveat } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const fredoka = Fredoka({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-fredoka',
})

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-nunito',
})

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-caveat',
})

export const metadata: Metadata = {
  title: 'Butterly Bakes | Brownies Worth Celebrating',
  description:
    'Butterly Bakes — handcrafted gourmet brownies, brownie birthday cakes, dessert boxes, and personalized sweet treats baked with butter and love in Sri Lanka. Order on WhatsApp.',
  keywords: [
    'Butterly Bakes',
    'gourmet brownies Sri Lanka',
    'brownie birthday cakes',
    'dessert boxes',
    'corporate gifting',
    'custom brownies',
    'handcrafted desserts',
  ],
  openGraph: {
    title: 'Butterly Bakes | Brownies Worth Celebrating',
    description:
      'Handcrafted gourmet brownies, brownie cakes, dessert boxes and personalized treats baked with butter and love.',
    type: 'website',
    url: 'https://www.butterlybakes.com',
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#f47a45',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${fredoka.variable} ${nunito.variable} ${caveat.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
