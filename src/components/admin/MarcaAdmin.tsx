import React from 'react'

import { Logo } from '@/components/ui/Logo'

import './marca-admin.css'

/** Logo de Austral en el login del panel. */
export function LogoAdmin() {
  return <Logo className="logo-admin" titulo="Austral Store" />
}

/** Ícono chico del panel (arriba a la izquierda): el mismo que el favicon. */
export function IconoAdmin() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt="Austral" className="icono-admin" height={28} src="/favicon.svg" width={28} />
  )
}
