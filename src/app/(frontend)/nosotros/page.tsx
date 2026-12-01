import Link from 'next/link'
import React from 'react'

import { PaginaTexto } from '@/components/textos/PaginaTexto'
import { Button } from '@/components/ui'
import { campanaAccesorios, linkInstagram, marca } from '@/config/marca'

export const metadata = {
  title: 'Nosotros · Austral Store',
  description:
    'Austral Store: accesorios hechos a mano con piedras naturales e hilo encerado, pieza por pieza.',
}

// Borrador para que joaco y la editora lo ajusten con su historia.
export default function NosotrosPage() {
  const foto = campanaAccesorios[0]
  return (
    <PaginaTexto
      bajada="Una marca chica, hecha a mano y con tiempo."
      etiqueta="Nosotros"
      titulo="Detrás de Âustral"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt={foto.alt}
        className="aspect-[4/3] w-full rounded-[24px] object-cover sm:aspect-[16/9]"
        src={foto.url}
      />
      <p>
        Austral Store nació entre dos personas con ganas de hacer cosas propias. La sección de
        accesorios es el corazón de la marca: cada collar, pulsera o par de aros se arma a mano, con
        piedras naturales e hilo encerado, y no hay dos iguales.
      </p>
      <p>
        Elegimos cada piedra por cómo se ve y por lo que transmite. Por eso cada pieza te cuenta qué
        piedras lleva y qué significan: tocá los puntos sobre la foto o mirá la{' '}
        <Link href="/accesorios/piedras">guía de piedras</Link>.
      </p>
      <p>
        Muy pronto vamos a sumar la sección de deportes, con ropa y accesorios para moverte al aire
        libre.
      </p>
      <h2>Hablemos</h2>
      <p>
        Respondemos todo por WhatsApp y en Instagram{' '}
        <a href={linkInstagram()} rel="noopener" target="_blank">
          @{marca.instagram}
        </a>
        .
      </p>
      <div className="flex flex-wrap gap-3 pt-2">
        <Button href="/accesorios">Ver accesorios</Button>
      </div>
    </PaginaTexto>
  )
}
