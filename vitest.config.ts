import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

// Unit tests exercise the public source surface; packed-consumer verification
// separately resolves the real compiled package, without aliases.
const source = (path: string) => fileURLToPath(new URL(path, import.meta.url))
export default defineConfig({
  resolve: {
    alias: [
      { find: /^@nuxt-layers\/clock\/core$/, replacement: source('./shared/public.ts') },
      { find: /^@nuxt-layers\/clock\/node$/, replacement: source('./server/node.ts') },
      { find: /^@nuxt-layers\/clock\/settings$/, replacement: source('./shared/settings.ts') },
      { find: /^@nuxt-layers\/clock\/errors$/, replacement: source('./shared/error-normalisation.ts') },
      { find: /^@nuxt-layers\/clock\/messages$/, replacement: source('./shared/messages.ts') },
    ],
  },
})
