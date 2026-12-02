'use client'

import { Link } from '@payloadcms/ui'
import { useRouter, useSearchParams } from 'next/navigation'
import React, { useEffect } from 'react'

import { listaProductos, nuevoProducto } from './enlaces'

const CLAVE = 'where[mundo][equals]'
const nombres = { bijouterie: 'Accesorios', deportes: 'Deportes' } as const

/**
 * Arriba de la lista de productos: los de Accesorios y los de Deportes nunca se mezclan.
 * Si se entra a la lista sin sección, se abre la de Accesorios.
 */
export function FiltroSeccion() {
  const params = useSearchParams()
  const router = useRouter()
  const actual = params.get(CLAVE)
  const mundo = actual === 'deportes' ? 'deportes' : 'bijouterie'

  useEffect(() => {
    if (actual !== 'bijouterie' && actual !== 'deportes') {
      router.replace(listaProductos('bijouterie'))
    }
  }, [actual, router])

  return (
    <div className="filtro-seccion">
      <div aria-label="Sección" className="filtro-seccion__pills" role="tablist">
        {(['bijouterie', 'deportes'] as const).map((m) => (
          <Link
            aria-selected={m === mundo}
            className="filtro-seccion__pill"
            href={listaProductos(m)}
            key={m}
            role="tab"
          >
            {nombres[m]}
          </Link>
        ))}
      </div>
      <Link className="filtro-seccion__nuevo" href={nuevoProducto(mundo)}>
        + {mundo === 'deportes' ? 'Nuevo producto' : 'Nueva pieza'}
      </Link>
    </div>
  )
}
