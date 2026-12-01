import type { MetadataRoute } from 'next'

import { urlSitio } from '@/config/marca'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api', '/muestra'] },
    sitemap: `${urlSitio}/sitemap.xml`,
  }
}
