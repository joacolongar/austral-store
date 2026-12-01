'use client'

import React, { useState } from 'react'

import { Button } from '@/components/ui'
import { linkWhatsApp } from '@/config/marca'

const campos = [
  { name: 'nombre', label: 'Nombre y apellido', type: 'text', autoComplete: 'name' },
  { name: 'contacto', label: 'Teléfono o email', type: 'text', autoComplete: 'tel' },
  { name: 'pieza', label: 'Pieza que compraste', type: 'text', autoComplete: 'off' },
  { name: 'fecha', label: 'Fecha en que la recibiste', type: 'date', autoComplete: 'off' },
] as const

/**
 * Pedido de arrepentimiento: arma el mensaje y abre WhatsApp (no hay backend de mails todavía).
 * Los datos no se guardan en la web.
 */
export function FormularioArrepentimiento() {
  const [enviado, setEnviado] = useState(false)

  const enviar = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const datos = new FormData(e.currentTarget)
    const texto = [
      'Hola, quiero arrepentirme de mi compra (botón de arrepentimiento).',
      ...campos.map((c) => `${c.label}: ${datos.get(c.name)}`),
      datos.get('motivo') ? `Comentario: ${datos.get('motivo')}` : null,
    ]
      .filter(Boolean)
      .join('\n')
    window.open(linkWhatsApp(texto), '_blank', 'noopener')
    setEnviado(true)
  }

  return (
    <form className="flex flex-col gap-4 rounded-card bg-superficie p-5 sm:p-8" onSubmit={enviar}>
      {campos.map((c) => (
        <label className="flex flex-col gap-1.5 text-sm font-semibold" key={c.name}>
          {c.label}
          <input
            autoComplete={c.autoComplete}
            className="rounded-xl border border-texto/30 bg-fondo px-3.5 py-3 text-base font-normal"
            name={c.name}
            required
            type={c.type}
          />
        </label>
      ))}
      <label className="flex flex-col gap-1.5 text-sm font-semibold">
        Comentario (opcional)
        <textarea
          className="min-h-24 rounded-xl border border-texto/30 bg-fondo px-3.5 py-3 text-base font-normal"
          name="motivo"
        />
      </label>
      <Button type="submit">Enviar pedido por WhatsApp</Button>
      {enviado && (
        <p aria-live="polite" className="text-sm">
          Se abrió WhatsApp con tu pedido. Si no se abrió, escribinos al mismo número desde tu
          celular.
        </p>
      )}
    </form>
  )
}
