import { useEffect, useState } from '../vendor/preact-hooks.js'
import { dataUrl } from './data.js'

let data = null
let ready = null
/** Strichformen aller Kurszeichen, erst bei Bedarf geladen */
export const strokes = () =>
  (data ??= fetch(dataUrl('strokes'))
    .then((r) => {
      if (!r.ok) throw new Error(String(r.status))
      return r.json()
    })
    .then((d) => (ready = d))
    .catch((e) => {
      data = null
      throw e
    }))
export function useStrokes() {
  const [d, set] = useState(ready)
  useEffect(() => {
    let on = true
    if (!d) strokes().then((x) => on && set(x), () => {})
    return () => { on = false }
  }, [])
  return d
}
