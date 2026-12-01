import React from 'react'

import { PaginaTexto } from '@/components/textos/PaginaTexto'
import { Button } from '@/components/ui'
import { linkWhatsApp, origenEnvios } from '@/config/marca'

export const metadata = {
  title: 'Envíos · Austral Store',
  description: `Enviamos a todo el país desde ${origenEnvios}. Coordinamos cada envío por WhatsApp.`,
}

export default function EnviosPage() {
  return (
    <PaginaTexto
      bajada={`Despachamos desde ${origenEnvios} a todo el país.`}
      etiqueta="Ayuda"
      titulo="Envíos"
    >
      <h2>Cómo funciona</h2>
      <ul>
        <li>Elegís tu pieza y nos escribís por WhatsApp desde el botón “Comprar”.</li>
        <li>
          Te pasamos las opciones de envío disponibles para tu ciudad, el costo y el tiempo
          estimado.
        </li>
        <li>Cuando se confirma el pago, preparamos el paquete y te mandamos el seguimiento.</li>
      </ul>
      <h2>Retiro</h2>
      <p>
        Si estás cerca de {origenEnvios}, consultanos por la posibilidad de coordinar un retiro.
      </p>
      <h2>Embalaje</h2>
      <p>Cada pieza viaja protegida para que llegue igual que salió del taller.</p>
      <div className="pt-2">
        <Button
          href={linkWhatsApp('¡Hola! Quiero consultar por un envío.')}
          rel="noopener"
          target="_blank"
        >
          Consultar un envío
        </Button>
      </div>
    </PaginaTexto>
  )
}
