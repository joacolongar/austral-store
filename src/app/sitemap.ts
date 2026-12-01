import type { MetadataRoute } from 'next'
import { getPayload } from 'payload'

import { secciones, urlSitio } from '@/config/marca'
import config from '@/payload.config'

// Se arma en cada pedido: lee piezas y piedras de la base (no existe en el build).
export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const fijas = [
    '',
    '/accesorios',
    '/accesorios/piedras',
    '/nosotros',
    '/ayuda/envios',
    '/ayuda/cambios',
    '/arrepentimiento',
    ...(secciones.deportes ? ['/deportes'] : []),
  ].map((ruta) => ({ url: `${urlSitio}${ruta}` }))

  try {
    const payload = await getPayload({ config: await config })
    const [piezas, piedras] = await Promise.all([
      payload.find({
        collection: 'productos',
        where: { mundo: { equals: 'bijouterie' }, estado: { not_equals: 'borrador' } },
        select: { slug: true, updatedAt: true },
        limit: 1000,
        depth: 0,
        overrideAccess: false,
      }),
      payload.find({
        collection: 'piedras',
        select: { slug: true, updatedAt: true },
        limit: 1000,
        depth: 0,
        overrideAccess: false,
      }),
    ])
    return [
      ...fijas,
      ...piezas.docs.map((p) => ({
        url: `${urlSitio}/accesorios/${p.slug}`,
        lastModified: p.updatedAt,
      })),
      ...piedras.docs.map((p) => ({
        url: `${urlSitio}/accesorios/piedras/${p.slug}`,
        lastModified: p.updatedAt,
      })),
    ]
  } catch (error) {
    console.error('No se pudo armar el sitemap completo', error)
    return fijas
  }
}
