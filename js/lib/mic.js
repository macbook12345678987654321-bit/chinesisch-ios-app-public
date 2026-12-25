import { session, stop } from './audio.js'

export const canRecord = typeof MediaRecorder !== 'undefined' && !!globalThis.navigator?.mediaDevices?.getUserMedia
export const MIC_DENIED =
  'Kein Zugriff aufs Mikrofon. Auf dem iPhone kannst du ihn unter Einstellungen → Apps → Safari → Mikrofon erlauben.'

/** Startet eine Aufnahme. Sie endet mit stop() oder nach `ms`. Fehlertexte sind für die Anzeige gedacht. */
export async function startTake(ms) {
  stop()
  session('play-and-record')
  let stream
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: true },
    })
  } catch {
    session('playback')
    throw new Error(MIC_DENIED)
  }
  const off = () => {
    stream.getTracks().forEach((t) => t.stop())
    session('playback')
  }
  const chunks = []
  let r
  try {
    r = new MediaRecorder(stream)
    r.start()
  } catch {
    off()
    throw new Error('Die Aufnahme konnte nicht starten. Schließ die App und öffne sie neu.')
  }
  const end = () => {
    if (r.state === 'recording') r.stop()
  }
  const limit = setTimeout(end, ms)
  const result = new Promise((done, fail) => {
    r.ondataavailable = (e) => chunks.push(e.data)
    r.onstop = () => {
      clearTimeout(limit)
      off()
      new Blob(chunks).arrayBuffer().then((buf) => done({ buf, type: r.mimeType }), fail)
    }
  })
  return { stop: end, result }
}
