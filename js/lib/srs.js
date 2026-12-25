import { createEmptyCard, fsrs, Rating } from '../vendor/ts-fsrs.js'
import { DICT } from '../content/course.js'

// Karte im Speicher: Datumsfelder sind Zeichenketten.

export { Rating }

// Ohne Minuten-Schritte: Falsches wird in derselben Sitzung wiederholt, geplant wird in Tagen.
const engine = fsrs({ request_retention: 0.9, enable_short_term: false, enable_fuzz: true })

const load = (c) => ({ ...c, due: new Date(c.due), last_review: c.last_review ? new Date(c.last_review) : undefined })
const save = (c) => ({ ...c, due: c.due.toISOString(), last_review: c.last_review?.toISOString() })

export function review(cards, id, grade, now = new Date()) {
  const next = { ...cards, [id]: save(engine.next(cards[id] ? load(cards[id]) : createEmptyCard(now), now, grade).card) }
  // Selbst schreiben kommt erst dazu, wenn Lesen zweimal gelungen ist.
  const [skill, w] = [id[0], id.slice(2)]
  if (skill === 'r' && grade !== Rating.Again && next[id].reps >= 2 && !next[`p:${w}`]) next[`p:${w}`] = save(createEmptyCard(now))
  return next
}

/** Nimmt ein frisch gelerntes Wort auf. Schon bekannte Karten bleiben unberührt. */
export function learn(cards, hanzi, ok, now = new Date()) {
  let out = cards
  for (const s of ['r', 'l']) if (!out[`${s}:${hanzi}`]) out = review(out, `${s}:${hanzi}`, ok ? Rating.Good : Rating.Again, now)
  return out
}

/** Fällig ist alles bis zum Ende des heutigen Tages. */
export function dueCards(cards, now = new Date()) {
  const end = new Date(now)
  end.setHours(23, 59, 59, 999)
  return Object.entries(cards)
    .filter(([id, c]) => Date.parse(c.due) <= end.getTime() && DICT.has(id.slice(2)))
    .sort((a, b) => Date.parse(a[1].due) - Date.parse(b[1].due))
    .map(([id]) => ({ id, skill: id[0], word: DICT.get(id.slice(2)) }))
}

export function preview(cards, id, now = new Date()) {
  const c = cards[id] ? load(cards[id]) : createEmptyCard(now)
  const days = (g) => Math.max(1, Math.round((engine.next(c, now, g).card.due.getTime() - now.getTime()) / 864e5))
  return {
    [Rating.Again]: days(Rating.Again),
    [Rating.Hard]: days(Rating.Hard),
    [Rating.Good]: days(Rating.Good),
    [Rating.Easy]: days(Rating.Easy),
  }
}
