'use client'

import { Archivo_Black, DM_Sans } from 'next/font/google'
import React from 'react'

const archivoBlack = Archivo_Black({ subsets: ['latin'], weight: '400' })
const dmSans = DM_Sans({ subsets: ['latin'] })

/** Tipografías de la tienda en todo el panel (incluido el login): DM Sans para texto, Archivo Black para títulos. */
export function ProveedorAdmin({ children }: { children: React.ReactNode }) {
  return (
    <>
      <style>{`:root{--font-body:${dmSans.style.fontFamily};--as-font-titulo:${archivoBlack.style.fontFamily};}`}</style>
      {children}
    </>
  )
}
