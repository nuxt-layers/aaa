import { spawnSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { mkdtempSync, readdirSync, readFileSync, writeFileSync, rmSync, renameSync } from 'node:fs'
import { extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const require = createRequire(import.meta.url)
const staging = mkdtempSync(join(root, '.clock-build-'))
try {
  const result = spawnSync(process.execPath, [require.resolve('typescript/bin/tsc'), '-p', join(root, 'tsconfig.build.json'), '--outDir', staging], { cwd: root, stdio: 'inherit' })
  if (result.error) throw result.error
  if (result.status !== 0) throw new Error(`Clock compilation failed (${result.status})`)
  // TypeScript's bundler mode leaves relative specifiers extensionless. The
  // emitted ESM and declarations must also resolve in plain Node consumers.
  function finalise(directory) {
    for (const item of readdirSync(directory, { withFileTypes: true })) {
      const path = join(directory, item.name)
      if (item.isDirectory()) finalise(path)
      else if (path.endsWith('.js') || path.endsWith('.d.ts')) {
        const source = readFileSync(path, 'utf8').replace(/(\bfrom\s*|\bimport\s*)(["'])(\.{1,2}\/[^"']+)\2/g, (match, prefix, quote, specifier) =>
          extname(specifier) ? match : `${prefix}${quote}${specifier}.js${quote}`)
        writeFileSync(path, source)
      }
    }
  }
  finalise(staging)
  const output = join(root, 'dist')
  rmSync(output, { recursive: true, force: true })
  renameSync(staging, output)
} finally {
  rmSync(staging, { recursive: true, force: true })
}
