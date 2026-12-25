import htm from '../vendor/htm.js'
import { h, options } from '../vendor/preact.js'

// Nacharbeiten (useEffect) sofort statt erst mit dem nächsten Bild: So gehen sie bei schnellem Weitertippen
// nicht verloren, und Töne starten noch innerhalb des Antippens, wie iOS es verlangt.
options.requestAnimationFrame = queueMicrotask.bind(globalThis)

/** html`<p>…</p>` erzeugt Preact-Elemente direkt im Browser, ohne Übersetzungsschritt. */
export const html = htm.bind(h)
