// Lesbare Prüfungen auf Basis der in Node eingebauten Werkzeuge: npm test braucht dadurch keine Installation.
import assert from 'node:assert/strict'
export { describe, it } from 'node:test'

const show = (x) => { try { return JSON.stringify(x)?.slice(0, 300) } catch { return String(x) } }
export function expect(got, note = '') {
  const is = (ok, what) => assert.ok(ok, `${note && `${note}: `}${show(got)} ${what}`)
  return {
    toBe: (x) => is(Object.is(got, x), `sollte ${show(x)} sein`),
    toEqual: (x) => assert.deepEqual(got, x, note || undefined),
    toBeTruthy: () => is(!!got, 'sollte vorhanden sein'),
    toBeNull: () => is(got === null, 'sollte null sein'),
    toHaveLength: (n) => is(got.length === n, `hat Länge ${got.length} statt ${n}`),
    toContain: (x) => is(got.includes(x), `sollte ${show(x)} enthalten`),
    toBeGreaterThan: (n) => is(got > n, `sollte größer als ${n} sein`),
    toBeGreaterThanOrEqual: (n) => is(got >= n, `sollte mindestens ${n} sein`),
    toBeLessThan: (n) => is(got < n, `sollte kleiner als ${n} sein`),
    toBeCloseTo: (n, digits = 2) => is(Math.abs(got - n) < 10 ** -digits / 2, `sollte ungefähr ${n} sein`),
    toThrow: () => assert.throws(got, undefined, note || undefined),
    not: { toContain: (x) => is(!got.includes(x), `sollte ${show(x)} nicht enthalten`) },
  }
}
