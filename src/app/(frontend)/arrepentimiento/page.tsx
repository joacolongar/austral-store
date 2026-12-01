import React from 'react'

import { FormularioArrepentimiento } from '@/components/textos/FormularioArrepentimiento'
import { PaginaTexto } from '@/components/textos/PaginaTexto'

export const metadata = {
  title: 'Botón de arrepentimiento · Austral Store',
  description:
    'Pedí la revocación de tu compra dentro de los 10 días corridos (Resolución 424/2020).',
}

export default function ArrepentimientoPage() {
  return (
    <PaginaTexto
      bajada="Tenés 10 días corridos desde que recibiste tu pieza para revocar la compra, sin dar motivos."
      etiqueta="Ayuda"
      titulo="Botón de arrepentimiento"
    >
      <p>
        Completá tus datos y enviá el pedido. Te vamos a responder dentro de las 24 horas con un
        código de identificación de tu solicitud y los pasos para la devolución. El envío de vuelta
        corre por nuestra cuenta (Ley 24.240, art. 34, y Resolución 424/2020).
      </p>
      <FormularioArrepentimiento />
    </PaginaTexto>
  )
}
