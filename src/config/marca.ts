/** Datos de contacto de la marca. Cuando haya dominio propio se suma el email. */
export const marca = {
  nombre: 'Austral Store',
  /** Número en formato internacional para wa.me (54 + 9 + código de área + número). */
  whatsapp: '5491134014063',
  whatsappMensaje: '¡Hola! Vengo de la web de Austral Store.',
  instagram: 'australstore.ar',
  email: null as string | null,
}

/** Dirección pública de la web (links absolutos, sitemap, Open Graph). Dominio propio, DEC-014. */
export const urlSitio = 'https://australstr.com.ar'

/** Desde dónde se despachan los envíos (joaco, 2026-11-30). */
export const origenEnvios = 'San Luis o Buenos Aires'

export const linkWhatsApp = (mensaje = marca.whatsappMensaje) =>
  `https://wa.me/${marca.whatsapp}?text=${encodeURIComponent(mensaje)}`

export const linkInstagram = () => `https://instagram.com/${marca.instagram}`

/** Navegación principal. Las páginas llegan con #7, #8 y #9. */
export const navegacion = {
  tienda: [
    { texto: 'Accesorios', href: '/accesorios' },
    { texto: 'Guía de piedras', href: '/accesorios/piedras' },
    { texto: 'Deportes', href: '/deportes' },
  ],
  marca: [{ texto: 'Nosotros', href: '/nosotros' }],
  ayuda: [
    { texto: 'Envíos', href: '/ayuda/envios' },
    { texto: 'Cambios y devoluciones', href: '/ayuda/cambios' },
    { texto: 'Botón de arrepentimiento', href: '/arrepentimiento' },
  ],
}

/**
 * Secciones activas de la tienda. Deportes queda en "Próximamente" hasta que se lance
 * (decisión de joaco, 2026-11-28): no se muestran sus productos y /deportes avisa que viene pronto.
 */
export const secciones = {
  accesorios: true,
  deportes: false,
}

/** Fotos de campaña por defecto (las mandó joaco). Si en el panel se carga una foto en Inicio, se usa esa. */
export const campanaAccesorios = [
  {
    url: '/campana/collar-puesto.webp',
    alt: 'Collar de piedras naturales con dije de estrella, puesto',
  },
  {
    url: '/campana/collar-fluorita.webp',
    alt: 'Collar de chips de fluorita y amatista sobre tela azul',
  },
  { url: '/campana/pulsera-luck.webp', alt: 'Pulsera de ágata negra con dije "Luck"' },
]

/**
 * Fotos de la portada de Accesorios en la home (las eligió joaco el 2026-12-08).
 * `posicion` es el object-position del recorte, para que se vea la parte importante.
 */
export const portadaAccesorios = [
  {
    url: '/campana/collar-dalmata.webp',
    alt: 'Collar de jaspe dálmata con mostacillas verdes y celestes sobre lino',
    posicion: '80% 50%',
  },
  {
    url: '/campana/collar-sodalita.webp',
    alt: 'Collar de chips de sodalita y piedras claras sobre tela azul',
  },
  {
    url: '/campana/pulsera-luck-cadena.webp',
    alt: 'Pulsera de chips de ágata negra con cadena y dije "Luck"',
    posicion: '58% 50%',
  },
  {
    url: '/campana/collar-cuarzo-cristal.webp',
    alt: 'Collar de cuarzo cristal con corazón de cuarzo rosa',
  },
]

/** Cuidados que se muestran en la ficha de cada accesorio. */
export const cuidadosAccesorios = 'Evitar agua, perfumes y cremas. Guardar en un lugar seco.'
