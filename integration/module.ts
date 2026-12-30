import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { addServerHandler, addServerPlugin, defineNuxtModule, resolvePath } from 'nuxt/kit'

/** `clock` in the host's Nuxt configuration: deployment-level options only. */
export type ClockModuleOptions = {
  diagnostics?: {
    /** `clock.diagnostics.route`: register `GET /api/clock/diagnostics`. Default false. */
    route?: boolean
    /** Path to a server file whose default export is the route's ports (caller, decide, optional preferences and provider). */
    ports?: string
  }
}

const invalidConfig = (detail: string) => new Error(`CLOCK_INVALID_CONFIG: ${detail}`)

export default defineNuxtModule<ClockModuleOptions>({
  meta: { name: '@nuxt-layers/clock', configKey: 'clock' },
  defaults: { diagnostics: { route: false } },
  async setup(options, nuxt) {
    // Module defaults skip null. Validate the host value before those defaults
    // can turn an explicitly invalid route flag into false.
    const configured = (nuxt.options as typeof nuxt.options & { clock?: ClockModuleOptions }).clock
    const suppliedRoute = configured?.diagnostics?.route
    if (suppliedRoute !== undefined && typeof suppliedRoute !== 'boolean') throw invalidConfig('clock.diagnostics.route must be a boolean')
    // Request-bound server factories and provenance use Nitro's scoped context.
    nuxt.options.nitro.experimental = { ...nuxt.options.nitro.experimental, asyncContext: true }
    addServerPlugin(fileURLToPath(new URL('../server/request-context-plugin.ts', import.meta.url)).replaceAll('\\', '/'))
    const route = options.diagnostics?.route === undefined ? false : options.diagnostics.route
    if (route === false) return
    if (route !== true) throw invalidConfig('clock.diagnostics.route must be a boolean')
    const ports = options.diagnostics?.ports
    if (typeof ports !== 'string' || !ports) throw invalidConfig('clock.diagnostics.route requires clock.diagnostics.ports')
    const resolved = (await resolvePath(ports)).replaceAll('\\', '/')
    if (!existsSync(resolved)) throw invalidConfig(`clock.diagnostics.ports not found: ${ports}`)
    nuxt.options.alias['#clock-diagnostics-ports'] = resolved
    nuxt.hook('nitro:config', config => {
      config.alias = { ...config.alias, '#clock-diagnostics-ports': resolved }
    })
    addServerHandler({
      route: '/api/clock/diagnostics',
      handler: fileURLToPath(new URL('../server/diagnostics-route.ts', import.meta.url)).replaceAll('\\', '/'),
      lazy: false,
    })
  },
})
