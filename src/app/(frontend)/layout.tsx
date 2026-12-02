import type { Metadata, Viewport } from 'next'
import { Archivo_Black, DM_Sans } from 'next/font/google'
import React from 'react'

import { MarcoSitio } from '@/components/layout/MarcoSitio'
import { campanaAccesorios, urlSitio } from '@/config/marca'

import './styles.css'

const archivoBlack = Archivo_Black({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-archivo-black',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

// La cinta de anuncios se lee de la base en cada pedido (la edita la editora desde el panel).
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  metadataBase: new URL(urlSitio),
  title: 'Austral Store',
  description:
    'Accesorios hechos a mano con piedras naturales e hilo encerado. Piezas únicas, con el significado de cada piedra.',
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    siteName: 'Austral Store',
    images: [{ url: campanaAccesorios[0].url, alt: campanaAccesorios[0].alt }],
  },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/favicon.svg', apple: '/apple-touch-icon.png' },
}

// Color de la barra del navegador en celular (teal de la marca).
export const viewport: Viewport = { themeColor: '#018081' }

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="es" className={`${archivoBlack.variable} ${dmSans.variable}`}>
      <body className="antialiased">
        <MarcoSitio>{children}</MarcoSitio>
      </body>
    </html>
  )
}
