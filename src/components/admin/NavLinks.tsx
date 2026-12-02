'use client'

import { Link } from '@payloadcms/ui'
import { usePathname, useSearchParams } from 'next/navigation'
import React from 'react'

type LinkNav = { texto: string; href: string; exacto?: boolean }
export type GrupoNav = { titulo?: string; links: Array<LinkNav | false> }

/** Un link está activo si coincide la ruta y, cuando el link filtra por sección, también el filtro. */
function estaActivo(link: LinkNav, ruta: string, params: URLSearchParams) {
  const url = new URL(link.href, 'http://x')
  if (link.exacto) return ruta === url.pathname
  if (!(ruta === url.pathname || ruta.startsWith(url.pathname + '/'))) return false
  for (const [clave, valor] of url.searchParams) {
    if (params.get(clave) !== valor) return false
  }
  return true
}

export function NavLinks({ grupos }: { grupos: GrupoNav[] }) {
  const ruta = usePathname()
  const params = useSearchParams()

  return (
    <div className="nav-austral">
      {grupos.map((g, i) => {
        const links = g.links.filter((l): l is LinkNav => Boolean(l))
        if (!links.length) return null
        return (
          <div className="nav-austral__grupo" key={g.titulo ?? i}>
            {g.titulo && <p className="nav-austral__titulo">{g.titulo}</p>}
            {links.map((l) => {
              const activo = estaActivo(l, ruta, params)
              return (
                <Link
                  aria-current={activo ? 'page' : undefined}
                  className="nav__link nav-austral__link"
                  href={l.href}
                  key={l.href}
                  prefetch={false}
                >
                  {activo && <div className="nav__link-indicator" />}
                  <span className="nav__link-label">{l.texto}</span>
                </Link>
              )
            })}
          </div>
        )
      })}
    </div>
  )
}
