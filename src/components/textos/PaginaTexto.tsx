import React from 'react'

/** Página de texto (Nosotros, ayuda y legales): etiqueta, título y contenido con estilos de lectura. */
export function PaginaTexto({
  etiqueta,
  titulo,
  bajada,
  children,
}: {
  etiqueta: string
  titulo: string
  bajada?: string
  children: React.ReactNode
}) {
  return (
    <main className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 pt-4 pb-16 text-texto sm:px-10 sm:pt-10 sm:pb-24">
      <header className="flex max-w-[760px] flex-col gap-3">
        <p className="text-[11px] font-semibold tracking-etiqueta uppercase opacity-70 sm:text-xs">
          {etiqueta}
        </p>
        <h1 className="font-display text-[32px] leading-none uppercase sm:text-5xl">{titulo}</h1>
        {bajada && <p className="text-lg leading-snug opacity-85">{bajada}</p>}
      </header>
      <div className="texto-largo flex max-w-[760px] flex-col gap-4 text-base leading-relaxed">
        {children}
      </div>
    </main>
  )
}
