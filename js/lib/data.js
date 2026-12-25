// Prüfsummen der großen Datenpakete. Ändert sich eine, lädt die App genau dieses Paket neu.
// Wird von scripts/data-versions.js geschrieben, nicht von Hand.
export const VERSIONS = {
  speech1: 'c6eef081c9',
  speech2: 'a3814481d6',
  speech3: 'a46ac29b05',
  strokes: '43de0d1685',
  syllables: 'f6d52dd77d',
  talks: '94bb439851',
  voices: 'f9d8e7a99e',
  words1: '33acca301c',
  words2: 'ed9210fafd',
  words3: 'a938a41749',
}
export const dataUrl = (name) => new URL(`../../data/${name}.json?v=${VERSIONS[name]}`, import.meta.url).href
