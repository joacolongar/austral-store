import fs from 'fs'
import path from 'path'
import { sqliteD1Adapter } from '@payloadcms/db-d1-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import { CloudflareContext, getCloudflareContext } from '@opennextjs/cloudflare'
import { GetPlatformProxyOptions } from 'wrangler'
import { r2Storage } from '@payloadcms/storage-r2'
import { es } from '@payloadcms/translations/languages/es'

import { Users } from './collections/Users'
import { crearMedia } from './collections/Media'
import { Piedras } from './collections/Piedras'
import { Productos } from './collections/Productos'
import { Inicio } from './globals/Inicio'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)
const realpath = (value: string) => {
  try {
    return fs.existsSync(value) ? fs.realpathSync(value) : undefined
  } catch {
    return undefined
  }
}

const isCLI = process.argv.some((value) => {
  const resolved = realpath(value)
  if (!resolved) return false
  return (
    resolved.endsWith(path.join('payload', 'bin.js')) ||
    resolved.endsWith(path.join('next', 'dist', 'bin', 'next'))
  )
})
const isProduction = process.env.NODE_ENV === 'production'
// Build sin credenciales de Cloudflare (CI o local): CF_LOCAL_BINDINGS=true usa D1 y R2 locales de wrangler
const useLocalBindings = process.env.CF_LOCAL_BINDINGS === 'true'

const createLog =
  (level: string, fn: typeof console.log) => (objOrMsg: object | string, msg?: string) => {
    if (typeof objOrMsg === 'string') {
      fn(JSON.stringify({ level, msg: objOrMsg }))
    } else {
      fn(JSON.stringify({ level, ...objOrMsg, msg: msg ?? (objOrMsg as { msg?: string }).msg }))
    }
  }

const cloudflareLogger = {
  level: process.env.PAYLOAD_LOG_LEVEL || 'info',
  trace: createLog('trace', console.debug),
  debug: createLog('debug', console.debug),
  info: createLog('info', console.log),
  warn: createLog('warn', console.warn),
  error: createLog('error', console.error),
  fatal: createLog('fatal', console.error),
  silent: () => {},
} as any // Use PayloadLogger type when it's exported

const cloudflare =
  isCLI || !isProduction || useLocalBindings
    ? await getCloudflareContextFromWrangler()
    : await getCloudflareContext({ async: true })

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ' · Austral Store',
      icons: [{ rel: 'icon', type: 'image/svg+xml', url: '/favicon.svg' }],
    },
    // El panel usa la estética clara de la tienda (custom.scss); sin modo oscuro.
    theme: 'light',
    // Sin Gravatar: ícono genérico de usuario.
    avatar: 'default',
    components: {
      graphics: {
        Logo: '@/components/admin/MarcaAdmin#LogoAdmin',
        Icon: '@/components/admin/MarcaAdmin#IconoAdmin',
      },
      providers: ['@/components/admin/ProveedorAdmin#ProveedorAdmin'],
      // Menú lateral por sección de la web (Accesorios, Deportes, Inicio de la web, Ajustes).
      Nav: '@/components/admin/NavAustral#NavAustral',
      // "← Volver" en el encabezado de todas las pantallas.
      actions: ['@/components/admin/BotonVolver#BotonVolver'],
      // Al entrar al panel se elige la sección a editar (Accesorios, Deportes, Inicio, Pedidos).
      views: {
        dashboard: { Component: '@/components/admin/SelectorSeccion#SelectorSeccion' },
      },
    },
  },
  // Cloudflare Workers no permite más de 100.000 iteraciones de PBKDF2 (el default de Payload es 600.000)
  auth: {
    passwordHashIterations: 100000,
  },
  collections: [Productos, Piedras, Users, crearMedia(cloudflare.env.IMAGES)],
  globals: [Inicio],
  editor: lexicalEditor(),
  // Panel en español (la editora lo usa desde el celular).
  i18n: { supportedLanguages: { es }, fallbackLanguage: 'es' },
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteD1Adapter({ binding: cloudflare.env.D1 }),
  logger: isProduction ? cloudflareLogger : undefined,
  plugins: [
    r2Storage({
      bucket: cloudflare.env.R2,
      collections: { media: true },
    }),
  ],
})

// Adapted from https://github.com/opennextjs/opennextjs-cloudflare/blob/d00b3a13e42e65aad76fba41774815726422cc39/packages/cloudflare/src/api/cloudflare-context.ts#L328C36-L328C46
function getCloudflareContextFromWrangler(): Promise<CloudflareContext> {
  return import(/* webpackIgnore: true */ `${'__wrangler'.replaceAll('_', '')}`).then(
    ({ getPlatformProxy }) =>
      getPlatformProxy({
        environment: process.env.CLOUDFLARE_ENV,
        remoteBindings: isProduction && !useLocalBindings,
      } satisfies GetPlatformProxyOptions),
  )
}
