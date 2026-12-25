// Trägt die Prüfsummen der Datenpakete in js/lib/data.js ein. Läuft am Ende von build-data.js und build-voices.js mit.
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'

const root = new URL('../', import.meta.url)
export const versions = () =>
  Object.fromEntries(
    readdirSync(new URL('data/', root))
      .sort()
      .map((f) => [f.replace('.json', ''), createHash('sha256').update(readFileSync(new URL(`data/${f}`, root))).digest('hex').slice(0, 10)]),
  )
export function writeVersions() {
  const file = new URL('js/lib/data.js', root)
  const list = Object.entries(versions()).map(([k, v]) => `  ${k}: '${v}',\n`)
  writeFileSync(file, readFileSync(file, 'utf8').replace(/VERSIONS = \{[^}]*\}/, `VERSIONS = {\n${list.join('')}}`))
}
if (process.argv[1]?.endsWith('data-versions.js')) writeVersions()
