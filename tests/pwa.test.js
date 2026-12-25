import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { VERSIONS } from '../js/lib/data.js'
import { ORDER } from '../js/lib/offline.js'
import { versions } from '../scripts/data-versions.js'
import { describe, expect, it } from './expect.js'

const root = new URL('../', import.meta.url)
const read = (f) => readFileSync(new URL(f, root), 'utf8')
const tree = (d) => readdirSync(new URL(d, root), { recursive: true }).map((f) => d + String(f)).filter((f) => statSync(new URL(f, root)).isFile())
const cached = [...read('sw.js').split('const FILES = [')[1].split(']')[0].matchAll(/'([^']+)'/g)].map((m) => m[1])

describe('Installierbar und offline', () => {
  it('der Service Worker kennt jede Datei der App und keine, die es nicht gibt', () => {
    const app = ['./', 'sw.js', 'manifest.webmanifest', ...readdirSync(root).filter((f) => f.endsWith('.png')), ...tree('css/'), ...tree('js/')]
    expect([...cached].sort()).toEqual(app.sort())
  })
  it('Prüfsummen der Datenpakete stimmen (sonst: node scripts/data-versions.js)', () => {
    expect(VERSIONS).toEqual(versions())
    expect([...ORDER].sort()).toEqual(Object.keys(VERSIONS).sort())
  })
  it('das Manifest passt und alle Symbole haben die richtige Größe', () => {
    const m = JSON.parse(read('manifest.webmanifest'))
    expect([m.start_url, m.scope, m.display]).toEqual(['./', './', 'standalone'])
    const size = (f) => { const b = readFileSync(new URL(f, root)); return `${b.readUInt32BE(16)}x${b.readUInt32BE(20)}` }
    for (const i of m.icons) expect(size(i.src), i.src).toBe(i.sizes)
    expect(size('apple-touch-icon.png')).toBe('180x180')
  })
  it('alle Adressen sind relativ, jeder Import zeigt auf eine vorhandene Datei', () => {
    for (const [, u] of read('index.html').matchAll(/(?:src|href)="([^"]+)"/g)) { expect(u.startsWith('./'), u).toBe(true); expect(existsSync(new URL(u, root)), u).toBe(true) }
    for (const f of tree('js/')) for (const [, u] of read(f).matchAll(/^(?:import|export)[^'"\n]*?(?:from)?\s*['"]([^'"\n]+\.js)['"]/gm)) { expect(u.startsWith('.'), `${f}: ${u}`).toBe(true); expect(existsSync(new URL(u, new URL(f, root))), `${f}: ${u}`).toBe(true) }
  })
})
