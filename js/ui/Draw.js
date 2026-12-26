import { html } from '../lib/html.js'
import { useEffect, useMemo, useRef, useState } from '../vendor/preact-hooks.js'
import { DICT, LEVELS } from '../content/course.js'
import { playWord, quiet } from '../lib/audio.js'
import { align, follows, judge, startOf, suggest } from '../lib/ink.js'
import { clash, drawMarks, drawn, drawRound, drawWords } from '../lib/learn.js'
import { countAnswer, dayKey, getState, update, useStore } from '../lib/store.js'
import { strokes, useStrokes } from '../lib/strokes.js'
import { levelNow } from './Blocks.js'
import { Run } from './Session.js'
import { go, Icon, Pinyin, Play, Top, Zh } from './bits.js'

const setting = (x) => update((y) => ({ settings: { ...y.settings, ...x } }))
const line = (s) => `M${s.map(([x, y]) => `${Math.round(x)} ${Math.round(y)}`).join('L')}`
const Shape = ({ d, cls }) => html`<g transform="translate(0 900) scale(1 -1)">${d.strokes.map((p, i) => cls(i) && html`<path key=${i} class=${cls(i)} d=${p} />`)}</g>`

/** Leeres Feld zum freien Zeichnen; Koordinaten 1024 × 1024 */
function Pad({ ink, onStroke, locked, label, children }) {
  const [cur, setCur] = useState(null)
  const el = useRef(null), points = useRef(null), finger = useRef(null)
  const at = (e) => { const r = el.current.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * 1024, ((e.clientY - r.top) / r.height) * 1024] }
  const end = (e) => {
    if (finger.current !== e.pointerId) return
    const p = points.current
    finger.current = points.current = null
    setCur(null)
    const [x, y] = [0, 1].map((k) => Math.max(...p.map((q) => q[k])) - Math.min(...p.map((q) => q[k])))
    if (x + y > 14) onStroke(p) // Ein bloßes Antippen ist kein Strich.
  }
  return html`<div class="grid-box free"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M0 50H100M50 0V100" /></svg>
      <svg ref=${el} class="ink" viewBox="0 0 1024 1024" role="img" aria-label=${label}
        onPointerDown=${(e) => {
          if (locked || finger.current !== null) return
          e.preventDefault()
          finger.current = e.pointerId
          el.current.setPointerCapture?.(e.pointerId)
          setCur((points.current = [at(e)]))
        }}
        onPointerMove=${(e) => {
          if (finger.current !== e.pointerId) return
          const q = at(e), l = points.current.at(-1)
          if (Math.hypot(q[0] - l[0], q[1] - l[1]) > 5) setCur((points.current = [...points.current, q]))
        }}
        onPointerUp=${end} onPointerCancel=${end}>
        ${children}${ink.map((s, i) => html`<path key=${i} class="mine" d=${line(s)} />`)}${cur?.length > 1 && html`<path class="mine" d=${line(cur)} />`}
      </svg></div>`
}
/** Strich für Strich, der jeweils neue farbig */
const Order = ({ d }) => html`<ol class="order" aria-label="Reihenfolge der Striche">${d.strokes.map((_, n) => html`<li key=${n}><svg viewBox="0 0 1024 1024" aria-hidden="true"><${Shape} d=${d} cls=${(i) => (i < n ? 'old' : i === n ? 'new' : 'rest')} /></svg></li>`)}</ol>`

const count = (n, one, many) => `${n} ${n === 1 ? one : many}`
function comment(r, ink, total) {
  if (r.ok) return [r.turned && `${count(r.turned, 'Strich', 'Striche')} andersherum gezogen.`, !r.order && 'Die Reihenfolge der Striche ist anders.'].filter(Boolean).join(' ')
  if (r.other) return html`Das sieht eher aus wie <${Zh}>${r.other}</${Zh}>.`
  if (ink.length !== total) return `Es sind ${count(total, 'Strich', 'Striche')}, du hast ${ink.length}.`
  return 'Die Form passt noch nicht.'
}

/** Ein Wort aus dem Kopf schreiben, Zeichen für Zeichen. done(ok) nach dem letzten. */
export function Draw({ ex, done }) {
  const { w } = ex, chars = [...w.hanzi]
  const { hints } = useStore().settings
  const data = useStrokes()
  const [failed, setFailed] = useState(false)
  const [at, setAt] = useState(0), [ink, setInk] = useState([]), [res, setRes] = useState(null)
  const [guide, setGuide] = useState(null), [sound, setSound] = useState(false), [note, setNote] = useState(null)
  const [trace, setTrace] = useState(null) // beim Nachfahren: Zahl der fertigen Striche
  const wrong = useRef(false), next = useRef(null)
  const c = chars[at], d = data?.[c], last = at === chars.length - 1
  useEffect(() => { strokes().catch(() => setFailed(true)) }, [])
  useEffect(() => { if (res) next.current?.focus({ preventScroll: true }) }, [res])
  const list = useMemo(() => (hints && data && !res ? suggest(ink, data) : []), [hints, data, ink, res])

  const show = (r) => {
    setRes(r)
    setGuide(null)
    setNote(null)
    if (last) quiet(playWord(w))
  }
  const check = () => {
    const r = judge(ink, c, data)
    // „zwei“ kann 二 oder 两 sein: Ein anderes passendes Wort ist kein Fehler.
    const top = !r.ok && chars.length === 1 && suggest(ink, data, 1)[0], twin = top?.cost < 0.3 && DICT.get(top.c)
    if (twin && twin !== w && clash(twin.de, w.de)) {
      setInk([])
      return setNote(html`<${Zh}>${twin.hanzi}</${Zh}> (<${Pinyin} syls=${twin.syls} />) passt auch. Gesucht ist hier <${Pinyin} syls=${w.syls} />.`)
    }
    show(r)
  }
  const pick = (x) => {
    ex.helped = true
    show(x === c ? { ok: true, order: true, turned: 0, bad: [], missing: [], picked: true } : { ok: false, other: x, bad: [], missing: [], picked: true })
  }
  const clean = () => { setInk([]); setRes(null); setGuide(null); setNote(null); setTrace(null) }
  const step = (ok) => {
    if (!ok) wrong.current = true
    if (!last) return clean(), setAt(at + 1)
    countAnswer()
    done(!wrong.current)
  }
  const again = () => { wrong.current = true; clean() }
  const learn = () => { again(); setTrace(0); quiet(playWord(w)) }
  const follow = (s) => {
    const r = follows(s, d, trace)
    if (r !== 'ok') return setNote(r === 'turned' ? 'Andersherum: Fang am Punkt an.' : 'Fahr den blauen Strich nach. Fang am Punkt an.')
    setNote(null)
    setTrace(trace + 1)
  }
  const total = d?.strokes.length, tracing = trace !== null, traced = tracing && trace >= total
  const own = res && d && !res.picked ? align(ink, d) : ink
  const bad = new Set([...(res?.bad ?? []), ...(res?.missing ?? [])])
  const syl = w.syls.length === chars.length && [w.syls[at]]

  if (failed && !data) return html`<div class="stage"><h2>Die Strichdaten konnten nicht geladen werden.</h2><p class="muted">Öffne die App einmal mit Internet.</p></div>`
  return html`<div class="stage draw">
      <div class="ask4"><p class="muted">${tracing ? 'Fahr die Striche nach' : 'Schreib auf Chinesisch'}${chars.length > 1 && `, Zeichen ${at + 1} von ${chars.length}`}</p><h2>${w.de}</h2>
        ${(chars.length > 1 || res || tracing) && html`<p class="slots">${chars.map((x, i) => html`<span key=${i} class=${i === at ? 'now' : ''}>${i < at || (i === at && (res || tracing)) ? html`<${Zh}>${x}</${Zh}>` : ''}</span>`)}${(sound || (res && last)) ? html`<${Pinyin} syls=${w.syls} />` : (res || tracing) && syl && html`<${Pinyin} syls=${syl} />`}</p>`}
        ${sound && !res && !tracing && chars.length === 1 && html`<p class="pinyin"><${Pinyin} syls=${w.syls} /></p>`}
      </div>
      <${Pad} ink=${res?.picked ? [] : own} locked=${!!res || !d || traced} label=${tracing ? 'Feld zum Nachfahren' : 'Zeichenfeld'} onStroke=${tracing ? follow : (s) => { setInk((x) => [...x, s]); setGuide(null); setNote(null) }}>
        ${res && d && html`<${Shape} d=${d} cls=${(i) => (bad.has(i) ? 'miss' : 'model')} />`}
        ${tracing && d && html`<${Shape} d=${d} cls=${(i) => (i < trace ? 'model' : i === trace ? 'guide' : 'rest')} />${!traced && html`<circle class="start" cx=${startOf(d, trace)[0]} cy=${startOf(d, trace)[1]} r="26" />`}`}
        ${guide !== null && d && html`<${Shape} d=${d} cls=${(i) => i === guide && 'guide'} />`}
      </${Pad}>
      ${note && html`<p class="tip" role="status">${note}</p>`}
      ${
        tracing
          ? html`<p class="center" role="status">${traced ? 'Geschafft. Jetzt ohne Vorlage.' : `Strich ${trace + 1} von ${total}`}</p>
          <div class="row"><button type="button" disabled=${!trace} onClick=${() => { setTrace(0); setNote(null) }}>Von vorn</button><button type="button" onClick=${() => quiet(playWord(w))}>Anhören</button></div>`
          : res
          ? html`${d && (!res.ok || !res.order || res.turned > 0) && html`<${Order} d=${d} />`}
          ${!res.ok && html`<div class="row"><button type="button" onClick=${learn}>Nachfahren</button><button type="button" onClick=${again}>Noch einmal</button></div>${!res.picked && html`<div class="row"><button type="button" onClick=${() => setRes({ ok: true, order: true, turned: 0, bad: [], missing: [] })}>War doch richtig</button></div>`}`}
          ${res.ok && last && html`<div class="hearit"><${Play} word=${w} /></div>`}`
          : html`<div class="row"><button type="button" disabled=${!ink.length} onClick=${() => setInk(ink.slice(0, -1))}>Strich zurück</button><button type="button" disabled=${!ink.length} onClick=${() => setInk([])}>Alles löschen</button></div>
          <section class="settings"><label><span>Vorschläge</span><input type="checkbox" checked=${hints} onChange=${(e) => setting({ hints: e.target.checked })} /></label></section>
          ${hints && html`<div class="cands" aria-label="Passende Zeichen">${list.length ? list.map((x) => html`<button type="button" key=${x.c} onClick=${() => pick(x.c)}><${Zh}>${x.c}</${Zh}></button>`) : html`<p class="muted">Zeichne los. Hier erscheinen Zeichen, die dazu passen.</p>`}</div>
          <div class="row"><button type="button" disabled=${!d || ink.length >= d.strokes.length} onClick=${() => { ex.helped = true; setGuide(ink.length) }}>Nächster Strich</button><button type="button" onClick=${() => { setSound(true); quiet(playWord(w)) }}>Aussprache</button></div>`}`
      }
    </div>
    ${
      res
        ? html`<footer class=${res.ok ? 'foot row1 ok' : 'foot row1 bad'}><p role="status"><b>${res.ok ? 'Richtig' : 'Noch nicht'}</b><span>${comment(res, ink, d?.strokes.length)}</span></p><button type="button" ref=${next} class="primary" onClick=${() => step(res.ok)}>Weiter</button></footer>`
        : tracing
          ? html`<footer class="foot pair"><button type="button" onClick=${() => step(false)}>Überspringen</button><button type="button" class="primary" onClick=${clean}>Ohne Vorlage</button></footer>`
          : html`<footer class="foot pair"><button type="button" disabled=${!d} onClick=${learn}>Weiß ich nicht</button><button type="button" class="primary" disabled=${!ink.length || !d} onClick=${check}>Prüfen</button></footer>`
    }`
}

/** Zwei Schalter, von denen immer mindestens einer an ist; value: 'z', 'w' oder 'zw' */
export function Picks({ value, onChange, z, w }) {
  const tick = (k) => (e) => {
    const other = k === 'z' ? 'w' : 'z', on = { [k]: e.target.checked, [other]: value.includes(other) || !e.target.checked }
    onChange((on.z ? 'z' : '') + (on.w ? 'w' : ''))
  }
  return html`<section class="settings picks">
      <label><span><b>Einzelne Zeichen</b><small>${z}</small></span><input type="checkbox" checked=${value.includes('z')} onChange=${tick('z')} /></label>
      <label><span><b>Ganze Wörter</b><small>${w}</small></span><input type="checkbox" checked=${value.includes('w')} onChange=${tick('w')} /></label>
    </section>`
}

let level0 = null
export function DrawPage() {
  const s = useStore(), mode = s.settings.draw
  const [level, setLevel] = useState(() => level0 ?? levelNow())
  level0 = level
  const words = drawWords(level, mode), good = words.filter((w) => drawn(w, s.lessons) === 'ok').length, weak = words.filter((w) => drawn(w, s.lessons) === 'no')
  return html`<main><${Top} title="Aus dem Kopf" back=${() => (history.length > 1 ? history.back() : go('schreiben'))} />
      <p class="muted">Du liest das deutsche Wort und zeichnest es in ein leeres Feld, ohne Vorlage. Danach siehst du, ob es stimmt.</p>
      <div class="seg" role="group" aria-label="Stufe">${LEVELS.map((l) => html`<button type="button" key=${l} aria-pressed=${l === level} onClick=${() => setLevel(l)}>HSK ${l}</button>`)}</div>
      <${Picks} value=${mode} onChange=${(draw) => setting({ draw })} z=${html`gut: <${Zh}>好</${Zh}>`} w=${html`Hallo: <${Zh}>你好</${Zh}>`} />
      <section class="settings picks"><label><span><b>Vorschläge</b><small>Passende Zeichen beim Zeichnen, dazu Hilfe für den nächsten Strich</small></span><input type="checkbox" checked=${s.settings.hints} onChange=${(e) => setting({ hints: e.target.checked })} /></label></section>
      <button type="button" class="primary gap" onClick=${() => go(`auswendigrunde-${level}`)}>8 Wörter schreiben</button>
      <ul class="bars levels picked"><li><span>Sitzt</span><div><i style=${{ width: `${(good / words.length) * 100}%` }} /></div><b>${good} von ${words.length}</b></li></ul>
      ${weak.length > 0 && html`<h2>Noch unsicher</h2><p class="muted">Tippe auf ein Wort, um es mit Vorlage zu üben.</p><ul class="list words">${weak.map((w) => html`<li key=${w.hanzi}><${Play} word=${w} /><button type="button" class="entry" onClick=${() => go(`schreiben-${encodeURIComponent([...w.hanzi][0])}`)}><${Zh}>${w.hanzi}</${Zh}><span><${Pinyin} syls=${w.syls} /><small>${w.de}</small></span><${Icon} n="right" size=${18} /></button></li>`)}</ul>`}
    </main>`
}

function Turn({ level, again }) {
  const [list] = useState(() => drawRound(level, getState().settings.draw, getState().lessons))
  const save = (missed) => update((s) => ({ lessons: drawMarks(s.lessons, list, missed, dayKey()) }))
  return html`<${Run} back="auswendig" what="Runde" make=${() => list} onDone=${save}>${(missed) => {
    const good = list.filter((x) => !missed.has(x.w.hanzi)).length
    return html`<div class="stage done">
        <div class="seal" aria-hidden="true"><${Zh}>写</${Zh}></div>
        <h2>${good} von ${list.length} aus dem Kopf</h2>
        <ul class="list">${list.map((x) => html`<li key=${x.w.hanzi}><${Play} word=${x.w} /><${Zh}>${x.w.hanzi}</${Zh}><span><${Pinyin} syls=${x.w.syls} /><small>${x.w.de}</small></span>${missed.has(x.w.hanzi) ? html`<em>üben</em>` : x.helped && html`<em class="soft">mit Hilfe</em>`}</li>`)}</ul>
      </div>
      <footer class="foot"><button type="button" class="primary" onClick=${again}>Nächste Runde</button><button type="button" class="plain" onClick=${() => go('auswendig')}>Fertig für jetzt</button></footer>`
  }}</${Run}>`
}
export function DrawRound({ level }) {
  const [k, setK] = useState(0)
  return html`<${Turn} key=${k} level=${level} again=${() => setK(k + 1)} />`
}
