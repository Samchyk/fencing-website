import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Cormorant_Garamond } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Argentina Esgrima — El Arte del Combate',
    template: '%s | Argentina Esgrima',
  },
  description:
    'Plataforma educativa e informativa sobre la esgrima en Argentina. Descubrí la disciplina, las modalidades, las técnicas y la historia de este deporte de precisión.',
  keywords: [
    'esgrima argentina',
    'florete',
    'espada',
    'sable',
    'esgrima deportiva',
    'combate',
    'esgrima técnicas',
    'historia esgrima',
  ],
  metadataBase: new URL('https://argentinaesgrima.com'),
  openGraph: {
    title: 'Argentina Esgrima — El Arte del Combate',
    description:
      'Plataforma educativa sobre la esgrima en Argentina. Disciplina, técnicas y tradición.',
    url: 'https://argentinaesgrima.com',
    siteName: 'Argentina Esgrima',
    locale: 'es_AR',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#080808',
  colorScheme: 'dark',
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
      lang="es-AR"
      className={`${inter.variable} ${cormorant.variable} bg-[#080808]`}
    >
      <body className="font-sans antialiased bg-[#080808] text-[#e8e3d8] overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
