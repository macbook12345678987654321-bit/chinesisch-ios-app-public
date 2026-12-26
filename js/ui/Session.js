import { html } from '../lib/html.js'
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from '../vendor/preact-hooks.js'
import { DICT, UNITS } from '../content/course.js'
import { playLines, playSentence, playWord, quiet, stop } from '../lib/audio.js'
import { again, buildOk, hasRecording, lesson, sentences } from '../lib/exercises.js'
import { explain } from '../lib/blocks.js'
import { tells } from '../lib/learn.js'
import { check } from '../lib/pinyin.js'
import { learn } from '../lib/srs.js'
import { countAnswer, dayKey, update } from '../lib/store.js'
import { Say } from './Say.js'
import { Draw } from './Draw.js'
import { Pieces } from './Blocks.js'
import { Brief, Glyph, hearSign, PartGlyph, SignPlay, Story, Tree } from './Signs.js'
import { sign } from '../lib/signs.js'
import { go, Icon, Pinyin, Play, SpokenHint, ToneMark, TONE_NAMES, Zh } from './bits.js'

export function Progress({ value, max, onClose }) {
  return html`<div class="progress">
      <button type="button" class="icon" aria-label="Beenden" onClick=${onClose}><${Icon} n="close" /></button>
      <div role="progressbar" aria-label="Fortschritt" aria-valuemin=${0} aria-valuenow=${value} aria-valuemax=${max}><i style=${{ width: `${(value / max) * 100}%` }} /></div>
    </div>`
}

function Options({ opts, right, chosen, onPick, render, name, grid }) {
  return html`<div class=${grid ? 'options grid' : 'options'}>
      ${opts.map(
        (o, i) =>
          html`<button type="button" key=${i} aria-label=${name?.(o)} disabled=${chosen !== null} class=${chosen === null ? '' : right(o) ? 'right' : chosen === i ? 'wrong' : 'dim'} onClick=${() => onPick(i)}>${render(o)}</button>`,
      )}
    </div>`
}
/** Bausteine antippen, um sie der Reihe nach zu legen; tiles: Nummern der gelegten */
const TileRow = ({ label, list, tiles, setTiles, off }) =>
  html`<div class="answer" aria-label=${label}>${tiles.map((i) => html`<button type="button" key=${i} disabled=${off} onClick=${() => setTiles(tiles.filter((x) => x !== i))}><${Zh}>${list[i]}</${Zh}></button>`)}</div>
      <div class="tiles">${list.map(
        (t, i) =>
          html`<button type="button" key=${i} disabled=${off || tiles.includes(i)} onClick=${() => {
            setTiles([...tiles, i])
            const w = DICT.get(t)
            if (w) quiet(playWord(w))
          }}><${Zh}>${t}</${Zh}></button>`,
      )}</div>`
export const ToneOption = ({ tones }) =>
  html`<span class="toneopt"><span>${tones.map((t, i) => html`<${ToneMark} key=${i} tone=${t} />`)}</span><small>${tones.map((t) => TONE_NAMES[t]).join(' · ')}</small></span>`
export const toneLabel = (t) => t.map((x) => TONE_NAMES[x]).join(', dann ')
export { Options }

const hearS = (s, slow = false) => playSentence(s, slow ? 0.7 : 1)
/** done(null) = übersprungen */
export function View({ ex, done }) {
  const [peek, setPeek] = useState(false)
  const [line, setLine] = useState(null)
  const [chosen, setChosen] = useState(null)
  const [text, setText] = useState('')
  const [tiles, setTiles] = useState([])
  const [result, setResult] = useState(null)
  const next = useRef(null)

  useEffect(() => {
    if (ex.t === 'intro' || ex.t === 'hear' || ex.t === 'tone' || ex.t === 'mean') quiet(playWord(ex.w))
    if (ex.t === 'sign' || ex.t === 'gist') quiet(hearSign(ex.w.c)?.() ?? Promise.resolve())
    if (ex.t === 'sense') quiet(hearS(ex.s))
    if (ex.t === 'dialog') quiet(playLines(ex.lines, 1, setLine))
  }, [ex])
  useEffect(() => {
    if (result) next.current?.focus({ preventScroll: true })
  }, [result])

  const finish = (ok, note) => {
    setResult({ ok, note })
    countAnswer()
  }
  const choose = (ok, right) => (i) => {
    setChosen(i)
    finish(ok, ok ? undefined : right)
  }

  const introOnly = ex.t === 'intro' || ex.t === 'sign'
  let body
  if (ex.t === 'intro') {
    const w = ex.w
    body = html`<div class="card intro">
        <p class="hint">Neues Wort</p>
        <p class="hanzi"><${Zh}>${w.hanzi}</${Zh}></p>
        <p class="pinyin"><${Pinyin} syls=${w.syls} /></p>
        <${SpokenHint} w=${w} />
        <p class="de">${w.de}</p>
        <${Play} word=${w} big />
        ${!hasRecording(w) && html`<p class="muted">Computerstimme</p>`}
        ${explain(w.hanzi) && html`<${Pieces} w=${w} />`}<${Brief} zh=${w.hanzi} />
      </div>`
  } else if (ex.t === 'sign') {
    const { w } = ex, x = sign(w.c)
    body = html`<div class="card intro">
        <p class="hint">Neues Zeichen</p>
        <${Glyph} c=${w.c} size=${112} />
        ${w.syls.length > 0 && html`<p class="pinyin"><${Pinyin} syls=${w.syls} /></p>`}
        <p class="de">${w.de}</p>
        <${SignPlay} c=${w.c} big />
        <div class="built">${x.parts.length > 0 && html`<${Tree} c=${w.c} link=${false} />`}<${Story} text=${x.text} /></div>
      </div>`
  } else if (ex.t === 'gist') {
    const { w } = ex
    body = html`<h2>Was bedeutet dieses Zeichen?</h2><div class="card ask"><${Glyph} c=${w.c} size=${96} plain=${!result} />${result && html`${w.syls.length > 0 && html`<p class="pinyin"><${Pinyin} syls=${w.syls} /></p>`}<${Story} text=${sign(w.c).text} />`}<${SignPlay} c=${w.c} /></div>
      <${Options} opts=${ex.opts} chosen=${chosen} right=${(o) => o.c === w.c} render=${(o) => o.de} onPick=${(i) => choose(ex.opts[i].c === w.c, w.de)(i)} />`
  } else if (ex.t === 'make') {
    const { w } = ex, x = sign(w.c), ask = tells(w.c)
    const name = html`<p>${w.syls.length > 0 && html`<${Pinyin} syls=${w.syls} />`} ${w.de}</p>`
    body = html`<h2>${ask ? 'Welches Zeichen entsteht daraus?' : 'Welches Zeichen ist das?'}</h2><div class="card ask">
        ${ask ? html`<div class="pieces">${x.parts.map((p, i) => html`<div key=${i}><${PartGlyph} c=${p.c} host=${w.c} i=${i} role=${p.role} size=${38} />${p.role === 'k' ? html`<span class="py"><${Pinyin} syls=${[sign(p.c).syl]} /></span><small>Klang</small>` : html`<small>${p.role === 'f' ? 'nur Form' : sign(p.c).de}</small>`}</div>`)}</div>` : html`<div class="prompt">${name}</div>`}
        ${result && html`${ask && name}<${Story} text=${x.text} />`}
      </div>
      <${Options} grid opts=${ex.opts} chosen=${chosen} right=${(o) => o.c === w.c} name=${(o) => o.c} render=${(o) => html`<span class="optpart"><${Glyph} c=${o.c} size=${52} plain=${!result} /></span>`} onPick=${(i) => {
        quiet(hearSign(w.c)?.() ?? Promise.resolve())
        choose(ex.opts[i].c === w.c, html`<${Zh}>${w.c}</${Zh}>`)(i)
      }} />`
  } else if (ex.t === 'join') {
    const { w } = ex
    body = html`<h2>Setz das Wort zusammen</h2><div class="card ask"><p class="de">${w.de}</p><p class="pinyin"><${Pinyin} syls=${w.syls} /></p>${result && html`<${Pieces} w=${w} />`}</div>
      <${TileRow} label="Dein Wort" list=${ex.tiles} tiles=${tiles} setTiles=${setTiles} off=${!!result} />
      ${
        !result &&
        html`<button type="button" class="primary" disabled=${!tiles.length} onClick=${() => {
          quiet(playWord(w))
          finish(tiles.map((i) => ex.tiles[i]).join('') === w.hanzi, html`<${Zh}>${w.hanzi}</${Zh}>`)
        }}>Prüfen</button>`
      }`
  } else if (ex.t === 'mean') {
    const { w } = ex
    body = html`<h2>Was heißt das?</h2><div class="card ask"><p class="hanzi"><${Zh}>${w.hanzi}</${Zh}></p>${result && html`<p class="pinyin"><${Pinyin} syls=${w.syls} /></p>`}<${Play} word=${w} /></div>
      <${Options} opts=${ex.opts} chosen=${chosen} right=${(o) => o === w} render=${(o) => o.de} onPick=${(i) => choose(ex.opts[i] === w, w.de)(i)} />`
  } else if (ex.t === 'hear') {
    const { w } = ex
    body = html`<h2>Was hörst du?</h2><div class="card ask"><${Play} word=${w} big />${result && html`<p class="pinyin"><${Pinyin} syls=${w.syls} /> – ${w.de}</p>`}</div>
      <${Options} grid opts=${ex.opts} chosen=${chosen} right=${(o) => o === w} render=${(o) => html`<span class="optzh"><${Zh}>${o.hanzi}</${Zh}></span>`} onPick=${(i) => choose(ex.opts[i] === w, html`<${Zh}>${w.hanzi}</${Zh}>`)(i)} />`
  } else if (ex.t === 'tone') {
    const { w } = ex,
      right = w.syls.map((s) => s.tone).join()
    body = html`<h2>Welche Melodie hörst du?</h2><div class="card ask"><p class="hanzi"><${Zh}>${w.hanzi}</${Zh}></p>${result && html`<p class="pinyin"><${Pinyin} syls=${w.syls} /></p>`}<${Play} word=${w} big /></div>
      <${Options} grid opts=${ex.opts} chosen=${chosen} right=${(o) => o.join() === right} name=${toneLabel} render=${(o) => html`<${ToneOption} tones=${o} />`} onPick=${(i) => choose(ex.opts[i].join() === right, html`<${Pinyin} syls=${w.syls} />`)(i)} />`
  } else if (ex.t === 'type') {
    const { w } = ex
    body = html`<h2>Schreib es in Pinyin</h2><div class="card ask"><p class="de">${w.de}</p><p class="hanzi"><${Zh}>${w.hanzi}</${Zh}></p></div>
      <${TypeBox} text=${text} setText=${setText} disabled=${!!result} submit=${() => {
        const r = check(text, w.hanzi, w.syls)
        quiet(playWord(w))
        finish(r === 'exact', html`${r === 'tones' && 'Silben richtig, Töne noch nicht: '}<${Pinyin} syls=${w.syls} />`)
      }} />`
  } else if (ex.t === 'build') {
    const { s } = ex
    body = html`<h2>Bau den Satz</h2><p class="prompt">${s.de}</p>
      <${TileRow} label="Dein Satz" list=${ex.tiles} tiles=${tiles} setTiles=${setTiles} off=${!!result} />
      ${
        !result &&
        html`<button type="button" class="primary" disabled=${!tiles.length} onClick=${() => {
          const ok = buildOk(
            s,
            tiles.map((i) => ex.tiles[i]),
          )
          quiet(playSentence(s))
          finish(ok, html`<${Zh}>${s.tokens.join('')}</${Zh}>`)
        }}>Prüfen</button>`
      }`
  } else if (ex.t === 'say') {
    body = html`<${Say} s=${ex.s} before=${ex.before} finish=${(ok) => finish(ok)} skip=${() => done(null)} />`
  } else if (ex.t === 'block' || ex.t === 'root') {
    const { w } = ex,
      right = w.de
    const word = (x) => html`<li key=${x.hanzi}><${Zh}>${x.hanzi}</${Zh}><small>${x.de}</small></li>`
    body = html`<h2>${ex.t === 'block' ? 'Was ergibt das zusammen?' : 'Was steuert dieser Baustein bei?'}</h2><div class="card ask">
        ${ex.t === 'block' ? html`<div class="pieces">${ex.parts.map((p, i) => html`<div key=${i}><${Zh}>${p.zh}</${Zh}><span class="py">${p.syls.length ? html`<${Pinyin} syls=${p.syls} />` : '-r'}</span><small>${p.de}</small></div>`)}</div>` : html`<p class="hanzi"><${Zh}>${w.hanzi}</${Zh}></p><ul class="kin">${ex.words.map(word)}</ul>`}
        ${result && ex.t === 'block' && html`<p class="why">${explain(w.hanzi)}</p><${Play} word=${w} />`}
      </div>
      <${Options} opts=${ex.opts} chosen=${chosen} right=${(o) => o === right} render=${(o) => o} onPick=${(i) => choose(ex.opts[i] === right, right)(i)} />`
  } else if (ex.t === 'part') {
    const x = ex.w
    body = html`<h2>Wofür steht dieses Teil?</h2><div class="card ask"><${PartGlyph} c=${x.c} role="s" size=${76} /><ul class="kin">${ex.show.map((u) => html`<li key=${u.c}><${Glyph} c=${u.c} only=${u.i} size=${54} /><small>${sign(u.c).de.split(/[;,(]/)[0].trim()}</small></li>`)}</ul>${result && html`<${Story} text=${x.text} />`}</div>
      <${Options} opts=${ex.opts} chosen=${chosen} right=${(o) => o === x} render=${(o) => o.de} onPick=${(i) => choose(ex.opts[i] === x, x.de)(i)} />`
  } else if (ex.t === 'role') {
    const x = ex.w
    body = html`<h2>${ex.ask === 'k' ? 'Welches Teil gibt den Klang?' : 'Welches Teil zeigt die Bedeutung?'}</h2><div class="card ask"><${Glyph} c=${x.c} size=${116} plain=${!result} />${x.syl && html`<p class="pinyin"><${Pinyin} syls=${[x.syl]} /></p>`}<p class="de">${x.de}</p>${result && html`<${Tree} c=${x.c} link=${false} deep=${2} /><${Story} text=${x.text} />`}</div>
      <${Options} grid opts=${ex.opts} chosen=${chosen} name=${(o) => sign(o.c).de} right=${(o) => o === ex.right} render=${(o) => html`<span class="optpart"><${PartGlyph} c=${o.c} host=${x.c} i=${x.parts.indexOf(o)} size=${44} /></span>`} onPick=${(i) => choose(ex.opts[i] === ex.right, sign(ex.right.c).de)(i)} />`
  } else if (ex.t === 'theme') {
    const x = ex.w
    body = html`<h2>Wo steckt „${x.de}“ drin?</h2><div class="card ask"><p class="muted">Ein Zeichen enthält dieses Teil als Bedeutung:</p><${PartGlyph} c=${x.c} role="s" size=${76} />${result && html`<p><${Zh}>${ex.right.c}</${Zh}> ${ex.right.syl && html`<${Pinyin} syls=${[ex.right.syl]} />`}: ${ex.right.de}</p><${Story} text=${ex.right.text} />`}</div>
      <${Options} grid opts=${ex.opts} chosen=${chosen} right=${(o) => o === ex.right} name=${(o) => o.c} render=${(o) => html`<span class="optpart"><${Glyph} c=${o.c} size=${52} plain=${!result} /></span>`} onPick=${(i) => choose(ex.opts[i] === ex.right, ex.right.c)(i)} />`
  } else if (ex.t === 'dialog') {
    const right = ex.q.opts[0]
    body = html`<h2>Hör zu und antworte</h2><div class="card ask">
      <div class="hearrow"><button type="button" class="play big" aria-label="Dialog anhören" onClick=${() => quiet(playLines(ex.lines, 1, setLine))}><${Icon} n="play" size=${34} /></button><button type="button" class="slow" onClick=${() => quiet(playLines(ex.lines, 0.7, setLine))}>Langsam</button></div>
      <p class="muted" aria-live="off">${line === null ? `${ex.lines.length} Sätze` : `Satz ${line + 1} von ${ex.lines.length}`}</p>
      ${(result || peek) && html`<ul class="script">${ex.lines.map((l, i) => html`<li key=${i} class=${line === i ? 'now' : ''}><b lang="zh-Hans">${l.who}</b> <${Zh}>${l.tokens.join('')}</${Zh}>${result && html`<small>${l.de}</small>`}</li>`)}</ul>`}
      ${!result && !peek && html`<button type="button" class="plain" onClick=${() => setPeek(true)}>Text mitlesen</button>`}
    </div><p class="prompt question">${ex.q.q}</p>
      <${Options} opts=${ex.opts} chosen=${chosen} right=${(o) => o === right} render=${(o) => o} onPick=${(i) => choose(ex.opts[i] === right, right)(i)} />`
  } else {
    const { s } = ex,
      hidden = ex.blind && !result && !peek
    body = html`<h2>${ex.blind ? 'Was hörst du?' : 'Was bedeutet der Satz?'}</h2><div class="card ask"><div class="hearrow"><button type="button" class="play big" aria-label="Anhören" onClick=${() => quiet(hearS(s))}><${Icon} n="play" size=${34} /></button><button type="button" class="slow" onClick=${() => quiet(hearS(s, true))}>Langsam</button></div>${hidden ? html`<button type="button" class="plain" onClick=${() => setPeek(true)}>Text zeigen</button>` : html`<p class="prompt"><${Zh}>${s.tokens.join('')}</${Zh}></p>`}</div>
      <${Options} opts=${ex.opts} chosen=${chosen} right=${(o) => o === s.de} render=${(o) => o} onPick=${(i) => choose(ex.opts[i] === s.de, s.de)(i)} />`
  }

  return html`
      <div class=${result || introOnly ? 'stage' : 'stage room'}>${body}</div>
      ${introOnly && html`<footer class="foot"><button type="button" class="primary" onClick=${() => done(true)}>Weiter</button></footer>`}
      ${
        result &&
        html`<footer class=${result.ok ? 'foot row1 ok' : 'foot row1 bad'}>
          <p role="status"><b>${result.ok ? 'Richtig' : 'Noch nicht'}</b>${result.note && html`<span>${result.note}</span>`}</p>
          <button type="button" ref=${next} class="primary" onClick=${() => done(result.ok)}>Weiter</button>
        </footer>`
      }
    `
}

export function TypeBox({ text, setText, submit, disabled }) {
  return html`<form class="typebox" onSubmit=${(e) => {
    e.preventDefault()
    if (text.trim()) submit()
  }}>
      <label for="pinyin">Töne als Ziffer hinter jede Silbe, zum Beispiel cha2</label>
      <input id="pinyin" value=${text} disabled=${disabled} onInput=${(e) => setText(e.target.value)} autoCapitalize="none" autoCorrect="off" autoComplete="off" spellCheck=${false} enterKeyHint="done" />
      ${!disabled && html`<button class="primary" disabled=${!text.trim()}>Prüfen</button>`}
    </form>`
}

/** Lernrunde: Falsches kommt am Ende noch einmal. children(missed) zeichnet den Schluss. */
export function Run({ make, back, what, onDone, children }) {
  const [queue, setQueue] = useState(make)
  const total = useMemo(() => queue.length, [])
  const [pos, setPos] = useState(0)
  const missed = useRef(new Set())
  const saved = useRef(false)
  const [leaving, setLeaving] = useState(false)
  useEffect(() => stop, [])

  const finished = pos >= queue.length
  // useLayoutEffect: speichern, bevor irgendetwas anderes passieren kann
  useLayoutEffect(() => {
    if (!finished || saved.current) return
    saved.current = true
    onDone(missed.current)
  }, [finished])

  if (finished) return html`<div class="session">${children(missed.current)}</div>`
  const ex = queue[pos]
  return html`<div class="session">
      <${Progress} value=${pos} max=${Math.max(total, queue.length)} onClose=${() => (pos > 3 ? setLeaving(true) : go(back))} />
      ${leaving && html`<div class="tip" role="alertdialog" aria-label=${`${what} beenden`}><b>${what} beenden?</b> Sie zählt erst, wenn du sie zu Ende machst.<div class="row"><button type="button" ref=${(b) => b?.focus()} onClick=${() => setLeaving(false)}>Weiterlernen</button><button type="button" onClick=${() => go(back)}>Beenden</button></div></div>`}
      <${ex.t === 'draw' ? Draw : View} key=${pos} ex=${ex} done=${(ok) => {
        if (!ok) {
          if ('w' in ex) missed.current.add(ex.w.hanzi)
          if (ok === false) setQueue((q) => [...q, again(ex)])
        }
        setPos(pos + 1)
      }} />
    </div>`
}

export function Lesson({ unit, no }) {
  const u = UNITS[unit - 1],
    isWords = no <= u.lessons.length
  const save = (missed) =>
    update((s) => ({
      lessons: { ...s.lessons, [`${unit}-${no}`]: dayKey() },
      cards: isWords ? u.lessons[no - 1].reduce((c, w) => learn(c, w.hanzi, !missed.has(w.hanzi)), s.cards) : s.cards,
    }))
  const ws = isWords ? u.lessons[no - 1] : []
  const nextNo = no <= u.lessons.length ? `lektion-${unit}-${no + 1}` : unit < UNITS.length ? `einheit-${unit + 1}` : 'heute'
  return html`<${Run} back=${`einheit-${unit}`} what="Lektion" make=${() => (isWords ? lesson(u, no) : sentences(u))} onDone=${save}>${(missed) => html`<div class="stage done">
        <div class="seal" aria-hidden="true"><${Zh}>好</${Zh}></div>
        <h2>${isWords ? `${ws.length} Wörter gelernt` : 'Einheit geschafft'}</h2>
        <p class="muted">${isWords ? 'Du siehst sie in den nächsten Tagen in der Wiederholung wieder.' : 'Hör als Nächstes den Dialog der Einheit. Du kennst jetzt jedes Wort darin.'}</p>
        <ul class="list">${ws.map((w) => html`<li key=${w.hanzi}><${Play} word=${w} /><${Zh}>${w.hanzi}</${Zh}><span><${Pinyin} syls=${w.syls} /><small>${w.de}</small></span>${missed.has(w.hanzi) && html`<em>üben</em>`}</li>`)}</ul>
      </div>
        <footer class="foot">
          <button type="button" class="primary" onClick=${() => go(isWords ? nextNo : `dialog-${unit}`)}>${isWords ? 'Nächste Lektion' : 'Dialog hören'}</button>
          <button type="button" class="plain" onClick=${() => go('heute')}>Fertig für jetzt</button>
        </footer>`}</${Run}>`
}
