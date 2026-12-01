import Link from 'next/link'
import React from 'react'

import { PaginaTexto } from '@/components/textos/PaginaTexto'
import { linkWhatsApp } from '@/config/marca'

export const metadata = {
  title: 'Cambios y devoluciones · Austral Store',
  description: 'Cómo pedir un cambio o una devolución en Austral Store.',
}

// Borrador: revisar plazos y condiciones con joaco antes de lanzar.
export default function CambiosPage() {
  return (
    <PaginaTexto
      bajada="Queremos que tu pieza te encante. Si algo no está bien, lo resolvemos."
      etiqueta="Ayuda"
      titulo="Cambios y devoluciones"
    >
      <h2>Arrepentimiento (10 días)</h2>
      <p>
        Si compraste a distancia, tenés 10 días corridos desde que recibís la pieza para
        arrepentirte de la compra, sin dar motivos (Ley 24.240, art. 34). Podés pedirlo desde el{' '}
        <Link href="/arrepentimiento">botón de arrepentimiento</Link>. La pieza tiene que volver sin
        uso y en las mismas condiciones en que la recibiste.
      </p>
      <h2>Cambios</h2>
      <p>
        Como cada pieza es única, un cambio es por otra pieza disponible de la tienda. Escribinos
        dentro de los 30 días de recibida y lo coordinamos.
      </p>
      <h2>Si llegó dañada</h2>
      <p>
        Mandanos una foto por{' '}
        <a
          href={linkWhatsApp('¡Hola! Mi pieza llegó con un problema.')}
          rel="noopener"
          target="_blank"
        >
          WhatsApp
        </a>{' '}
        apenas la recibas y te ofrecemos el arreglo, el cambio o la devolución del dinero.
      </p>
      <h2>Costos de envío</h2>
      <p>
        Si es un arrepentimiento o la pieza llegó dañada, el envío de vuelta corre por nuestra
        cuenta. En los cambios por gusto, cada parte paga un envío.
      </p>
    </PaginaTexto>
  )
}
