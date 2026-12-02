import type { ServerProps } from 'payload'

import { NavHamburger, NavWrapper } from '@payloadcms/next/client'
import { Logout } from '@payloadcms/ui'
import React from 'react'

import { listaProductos } from './enlaces'
import { NavLinks, type GrupoNav } from './NavLinks'
import { secciones } from '@/config/marca'

/**
 * Menú lateral del panel, ordenado por sección de la web (no por colección):
 * Accesorios (piezas y piedras), Deportes (productos), Inicio de la web y Ajustes.
 * Reemplaza al menú de Payload, que repetía "Inicio › Inicio" y mezclaba los productos.
 */
export function NavAustral({ permissions }: ServerProps) {
  const puede = (slug: string) => Boolean(permissions?.collections?.[slug as 'productos']?.read)
  const puedeGlobal = (slug: string) => Boolean(permissions?.globals?.[slug as 'inicio']?.read)

  const grupos: GrupoNav[] = [
    { links: [{ texto: 'Elegir sección', href: '/admin', exacto: true }] },
    {
      titulo: 'Accesorios',
      links: [
        puede('productos') && { texto: 'Piezas', href: listaProductos('bijouterie') },
        puede('piedras') && { texto: 'Piedras', href: '/admin/collections/piedras' },
      ],
    },
    {
      titulo: secciones.deportes ? 'Deportes' : 'Deportes (próximamente)',
      links: [puede('productos') && { texto: 'Productos', href: listaProductos('deportes') }],
    },
    {
      links: [
        puedeGlobal('inicio') && { texto: 'Inicio de la web', href: '/admin/globals/inicio' },
      ],
    },
    {
      titulo: 'Ajustes',
      links: [
        puede('users') && { texto: 'Usuarios', href: '/admin/collections/users' },
        puede('media') && { texto: 'Fotos', href: '/admin/collections/media' },
      ],
    },
  ]

  return (
    <NavWrapper baseClass="nav">
      <nav className="nav__wrap">
        <NavLinks grupos={grupos} />
        <div className="nav__controls">
          <a className="nav-austral__web" href="/" rel="noreferrer" target="_blank">
            Ver la web ↗
          </a>
          <Logout />
        </div>
      </nav>
      <div className="nav__header">
        <div className="nav__header-content">
          <NavHamburger baseClass="nav" />
        </div>
      </div>
    </NavWrapper>
  )
}
