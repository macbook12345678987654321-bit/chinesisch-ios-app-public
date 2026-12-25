// Deutsche Kurzbedeutungen häufiger Zeichenbestandteile. Zeichen, die selbst Kurswörter sind, kommen aus dem Kurs.
export const COMPONENTS = Object.fromEntries(
  `
各 jeder
尔 du (alt)
与 und, mit
兵 Soldat
曲 krumm, Melodie
林 Wald
谷 Tal
瓦 Ziegel
甘 süß
舟 Boot
石 Stein
勹 umwickeln
匕 Löffel
虫 Insekt
示 zeigen, Altar
免 vermeiden
⺮ Bambus
彡 Haare, Streifen
尸 Körper
未 noch nicht
至 ankommen
旦 Morgen
布 Tuch
亡 verlieren
卩 kniender Mensch
廾 zwei Hände
丁 Nagel
壴 Trommel
冂 Rahmen
厶 für sich
亠 Deckel
疋 Fuß
矢 Pfeil
入 eintreten
圣 heilig
责 Verantwortung
爪 Klaue
余 übrig
革 Leder
退 zurückweichen
具 Gerät
亦 auch
丰 üppig
建 bauen
犬 Hund
邦 Staat
尤 besonders
另 anderer
昔 früher
官 Beamter
取 nehmen
糸 Seide
巳 Schlange
⺼ Fleisch, Körper
仌 Eis
无 ohne
尺 Fuß (Längenmaß)
亻 Mensch
氵 Wasser
讠 Sprache
扌 Hand
忄 Herz, Gefühl
心 Herz
饣 Essen
艹 Gras, Pflanze
木 Baum, Holz
口 Mund
囗 Umrandung
日 Sonne
月 Mond; Körper
女 Frau
子 Kind
宀 Dach
辶 gehen, Weg
钅 Metall
火 Feuer
灬 Feuer
冫 Eis
雨 Regen
门 Tor
目 Auge
见 sehen
贝 Muschel, Geld
衤 Kleidung
衣 Kleidung
礻 Altar
疒 Krankheit
阝 Hügel, Ort
犭 Tier
王 Jade, König
玉 Jade
土 Erde
田 Feld
力 Kraft
又 rechte Hand
攵 schlagen
夂 folgen
刂 Messer
刀 Messer
大 groß
小 klein
人 Mensch
儿 Beine; Kind
八 teilen, acht
十 zehn
一 eins
二 zwei
白 weiß
米 Reis
禾 Getreide
竹 Bambus
纟 Seide
车 Wagen
足 Fuß
走 laufen
牛 Rind
马 Pferd
鸟 Vogel
鱼 Fisch
羊 Schaf
酉 Krug
皿 Schale
户 Tür, Haushalt
广 weites Dach
厂 Abhang
穴 Höhle
彳 Schritt
欠 gähnen
巾 Tuch
工 Arbeit
寸 Daumenbreite
斤 Axt
弓 Bogen
页 Kopf, Seite
耳 Ohr
止 anhalten
夕 Abend
豕 Schwein
父 Vater
母 Mutter
己 selbst
士 Gelehrter
立 stehen
山 Berg
舌 Zunge
言 Sprache
斗 Schöpfkelle
戈 Hellebarde
隹 kurzschwänziger Vogel
曰 sagen
冖 Decke
丷 zwei Striche
爫 Klaue, Hand
西 Westen
生 geboren werden, leben
古 alt
中 Mitte
交 kreuzen
友 Freund
少 wenig
身 Körper
身 Körper
自 selbst
云 Wolke
气 Luft, Dampf
包 einwickeln
`
    .trim()
    .split('\n')
    .map((l) => {
      const i = l.indexOf(' ')
      return [l.slice(0, i), l.slice(i + 1)]
    }),
)
