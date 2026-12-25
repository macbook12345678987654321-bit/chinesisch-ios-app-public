import { describe, expect, it } from './expect.js'
import { check, mark, parse, spoken } from '../js/lib/pinyin.js'
import { dueCards, learn, Rating, review } from '../js/lib/srs.js'
import { decode } from '../js/lib/store.js'

const m = (s) => parse(s).map(mark).join(' ')
describe('Pinyin', () => {
  it('setzt Tonzeichen richtig', () => {
    expect(m('ni3 hao3')).toBe('nǐ hǎo')
    expect(m('liu4 gui4 dou1 xue2 nü3 dianr3 jiao3')).toBe('liù guì dōu xué nǚ diǎnr jiǎo')
    expect(m('ma5')).toBe('ma')
  })
  it('kennt Tonsandhi', () => {
    const t = (p, h) =>
      spoken(parse(p), h)
        .map((s) => s.tone)
        .join('')
    expect(t('ni3 hao3', '你好')).toBe('23')
    expect(t('bu4 yao4', '不要')).toBe('24')
    expect(t('yi1 ban4', '一半')).toBe('24')
    expect(t('yi1 dianr3', '一点儿')).toBe('43')
    expect(t('xing1 qi1', '星期')).toBe('11')
  })
  it('prüft Eingaben', () => {
    const c = (i) => check(i, '你好', parse('ni3 hao3'))
    for (const ok of ['ni3hao3', 'Nǐ hǎo', 'nǐhǎo', '你好', 'ni2 hao3', 'ni3 hao3!']) expect(c(ok), ok).toBe('exact')
    for (const t of ['nihao', 'ni3 hao4', 'ní hào']) expect(c(t), t).toBe('tones')
    for (const w of ['', 'nihou', '好']) expect(c(w), w).toBe('wrong')
    expect(check('nver2', '女儿', parse('nü3 er2'))).toBe('tones')
    expect(check('nv3er2', '女儿', parse('nü3 er2'))).toBe('exact')
    for (const x of ['xie4xie', 'xie4xie5', 'xie4xie0', 'xièxie']) expect(check(x, '谢谢', parse('xie4 xie5'))).toBe('exact')
  })
})
describe('Wiederholung', () => {
  const now = new Date(2026, 11, 25, 12)
  const plus = (d) => new Date(now.getTime() + d * 864e5)
  it('plant neue Wörter frühestens morgen und dehnt die Abstände', () => {
    let c = learn({}, '好', true, now)
    expect(Object.keys(c)).toEqual(['r:好', 'l:好'])
    expect(dueCards(c, now)).toEqual([])
    const first = Date.parse(c['r:好'].due)
    c = review(c, 'r:好', Rating.Good, new Date(first))
    expect(Date.parse(c['r:好'].due) - first).toBeGreaterThan(first - now.getTime())
    expect(c['p:好']).toBeTruthy()
  })
  it('zeigt Vergessenes früher und übersteht Speichern', () => {
    const c = learn(learn({}, '好', true, now), '你', false, now)
    expect(Date.parse(c['r:你'].due)).toBeLessThan(Date.parse(c['r:好'].due))
    const back = decode(JSON.stringify({ v: 1, cards: c, lessons: {}, confusion: {}, days: {} }))
    expect(dueCards(back.cards, plus(60))).toHaveLength(4)
    expect(learn(c, '好', false, now)).toBe(c)
  })
  it('lehnt fremde Sicherungen ab', () => {
    for (const x of ['{}', '[]', '{"v":2}', 'x', '{"v":1,"cards":{"r:好":{}},"lessons":{},"confusion":{},"days":{}}'])
      expect(() => decode(x)).toThrow()
  })
})
