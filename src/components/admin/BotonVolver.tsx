'use client'

import { usePathname, useRouter } from 'next/navigation'
import React from 'react'

/**
 * "← Volver" arriba de todas las pantallas del panel (menos la de elegir sección).
 * Vuelve a la pantalla anterior; si se entró directo por un link, va al selector de sección.
 */
export function BotonVolver() {
  const ruta = usePathname()
  const router = useRouter()
  if (ruta === '/admin' || ruta === '/admin/') return null

  return (
    <button
      className="boton-volver"
      onClick={() => {
        if (window.history.length > 1) router.back()
        else router.push('/admin')
      }}
      type="button"
    >
      <span aria-hidden="true">←</span> Volver
    </button>
  )
}
