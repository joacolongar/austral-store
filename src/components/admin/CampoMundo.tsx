'use client'

import type { SelectFieldClientComponent } from 'payload'

import { SelectField, useDocumentInfo, useField, useFormInitializing } from '@payloadcms/ui'
import { useSearchParams } from 'next/navigation'
import React, { useEffect, useRef } from 'react'

/**
 * Campo "Sección" del producto. Al crear desde Deportes (…/create?mundo=deportes)
 * arranca con esa sección elegida, así la pieza no cae en Accesorios por defecto.
 */
export const CampoMundo: SelectFieldClientComponent = (props) => {
  const { id } = useDocumentInfo()
  const { value, setValue } = useField<string>({ potentiallyStalePath: props.path })
  const pedido = useSearchParams().get('mundo')
  const aplicado = useRef(false)
  const cargando = useFormInitializing()

  // Se aplica una sola vez, cuando el formulario terminó de cargar (si no, lo pisa).
  // Después se respeta lo que elija la editora.
  useEffect(() => {
    if (cargando || aplicado.current || id) return
    aplicado.current = true
    if ((pedido === 'bijouterie' || pedido === 'deportes') && value !== pedido) setValue(pedido)
  }, [cargando, id, pedido, setValue, value])

  return <SelectField {...props} />
}
