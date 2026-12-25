# Plan

## Leitidee

Töne zuerst, auf Deutsch, für ein paar Minuten am Tag. HSK 1 bis 3 vollständig statt sechs Stufen halb.

## Entscheidungen

1. **Töne sind kein Extra.** Jede Wortlektion fragt sie ab, dazu kommt ein eigener Trainer. Töne haben Farbe *und* Form, damit es auch bei Farbenblindheit klappt.
2. **Echte Stimmen vor Computerstimmen.** 894 von 982 Wörtern haben eine menschliche Aufnahme. Dazu kommen 296 Alltagssätze, am Stück gesprochen von 115 Menschen (AISHELL-3). Nur Kurssätze, Dialoge und die restlichen Wörter nutzen die chinesische Stimme des iPhones.
3. **Nur bekannte Wörter in Sätzen.** Ein automatischer Test erzwingt das.
4. **Ehrliche Rückmeldung.** Die Tonkurve zeigt den Unterschied, vergibt aber keine Note.
5. **Kein Druck.** Keine Herzen, keine Energie, keine Serie, die reißen kann. Alle Lektionen sind offen.
6. **Alles bleibt auf dem Gerät.** Kein Konto, kein Server, keine Kosten. Preis dafür: kein Abgleich zwischen Geräten, nur eine Sicherungsdatei.

## Ablauf einer Lektion

Zwei Wörter kennenlernen → sofort abrufen → alle Wörter mischen (Hören, Ton, Pinyin) → im Satz verwenden. Fehler kommen am Ende noch einmal. Danach übernimmt FSRS: zuerst Lesen und Hören, das eigene Schreiben in Pinyin erst nach zweimal gelungenem Lesen.

## Aufbau des Codes

| Ort | Aufgabe |
|---|---|
| `js/content/` | Wörter, Grammatik, Sätze, Dialoge |
| `js/lib/` | Pinyin, Übungen, Wiederholung, Audio, Tonhöhe, Speicher |
| `js/ui/` | Bildschirme |
| `js/vendor/` | mitgelieferte Bibliotheken (Preact, htm, ts-fsrs, Hanzi Writer) |
| `sw.js` | Offline-Betrieb und Updates |
| `data/` | Aufnahmen und Strichdaten, gebaut von `scripts/build-data.js` und `build-voices.js` |

Bewusst ohne Build-Schritt: Was im Repo liegt, läuft direkt im Browser.

## Als Nächstes

1. Auf einem echten iPhone testen: Ton, Mikrofon, Flugmodus.
2. Inhalte von einer Muttersprachlerin oder einem Muttersprachler prüfen lassen.
3. HSK 4.
4. Zusammenhängende Lesetexte.
5. Freies Sprechen mit KI, nur falls gewünscht: Das braucht Internet und kostet pro Nutzung.

## Sprechen und Verstehen

- **Hören zuerst ohne Text.** Der Text erscheint erst nach der Antwort oder auf Wunsch.
- **Echtes Tempo.** „Sätze hören“ und „Sätze sprechen“ spielen Alltagssätze von Muttersprachlern, auf Wunsch langsamer. Aufnahmen, deren geprüfte Lautschrift vom Kurs-Pinyin abweicht, sind aussortiert.
- **Sprechen heißt vergleichen.** Nach der Aufnahme laufen Vorbild und eigene Stimme hintereinander. Eine Spracherkennung gibt es bewusst nicht. Aufnahmen verlassen das Gerät nie und werden nicht gespeichert.
