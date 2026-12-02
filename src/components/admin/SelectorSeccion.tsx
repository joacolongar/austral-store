import type { AdminViewServerProps } from 'payload'

import { Gutter } from '@payloadcms/ui'
import React from 'react'

import './selector-seccion.css'

import { listaProductos, nuevoProducto } from './enlaces'

type Destino = { texto: string; href: string; cantidad?: number }
type Seccion = {
  titulo: string
  bajada: string
  /** A dónde lleva tocar la tarjeta entera. */
  href?: string
  destinos: Destino[]
  proximamente?: boolean
}

/** Pantalla de entrada del panel: primero se elige qué sección de la web se va a editar. */
export async function SelectorSeccion({ initPageResult }: AdminViewServerProps) {
  const { payload, user } = initPageResult.req
  const contar = async (mundo: string) =>
    (await payload.count({ collection: 'productos', where: { mundo: { equals: mundo } }, user }))
      .totalDocs

  const [accesorios, deportes, piedras] = await Promise.all([
    contar('bijouterie'),
    contar('deportes'),
    payload.count({ collection: 'piedras', user }).then((r) => r.totalDocs),
  ])

  const secciones: Seccion[] = [
    {
      titulo: 'Accesorios',
      bajada: 'Piezas artesanales y guía de piedras',
      href: listaProductos('bijouterie'),
      destinos: [
        { texto: 'Piezas', href: listaProductos('bijouterie'), cantidad: accesorios },
        { texto: 'Piedras', href: '/admin/collections/piedras', cantidad: piedras },
        { texto: 'Nueva pieza', href: nuevoProducto('bijouterie') },
      ],
    },
    {
      titulo: 'Deportes',
      bajada: 'Productos de la sección deportes',
      href: listaProductos('deportes'),
      destinos: [
        { texto: 'Productos', href: listaProductos('deportes'), cantidad: deportes },
        { texto: 'Nuevo producto', href: nuevoProducto('deportes') },
      ],
    },
    {
      titulo: 'Inicio de la web',
      bajada: 'Cinta de anuncios y fotos de la home',
      href: '/admin/globals/inicio',
      destinos: [{ texto: 'Editar inicio', href: '/admin/globals/inicio' }],
    },
    { titulo: 'Pedidos', bajada: 'Compras y consultas', destinos: [], proximamente: true },
  ]

  const nombre = (user as { nombre?: string | null } | null)?.nombre

  return (
    <Gutter className="selector-seccion">
      <p className="selector-seccion__hola">
        ¡Hola de vuelta{nombre ? `, ${nombre}` : ''}! <span aria-hidden="true">👋</span>
      </p>
      <h1 className="selector-seccion__titulo">¿En qué trabajamos hoy?</h1>
      <ul className="selector-seccion__grilla">
        {secciones.map((s) => (
          <li
            className="selector-seccion__card"
            data-proximamente={s.proximamente || undefined}
            key={s.titulo}
          >
            <h2>
              {s.href ? (
                // El link del título cubre toda la tarjeta (ver .selector-seccion__card a.selector-seccion__tarjeta).
                <a className="selector-seccion__tarjeta" href={s.href}>
                  {s.titulo}
                </a>
              ) : (
                s.titulo
              )}
            </h2>
            <p>{s.bajada}</p>
            {s.proximamente ? (
              <span className="selector-seccion__pronto">Próximamente</span>
            ) : (
              <div className="selector-seccion__links">
                {s.destinos.map((d) => (
                  <a href={d.href} key={d.texto}>
                    {d.texto}
                    {typeof d.cantidad === 'number' && <span>{d.cantidad}</span>}
                  </a>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </Gutter>
  )
}
