# Plan

## Leitidee

Töne zuerst, auf Deutsch, für ein paar Minuten am Tag. HSK 1 bis 3 vollständig statt sechs Stufen halb.

## Entscheidungen

1. **Töne sind kein Extra.** Jede Wortlektion fragt sie ab, dazu kommt ein eigener Trainer. Töne haben Farbe *und* Form, damit es auch bei Farbenblindheit klappt.
2. **Echte Stimmen vor Computerstimmen.** 894 von 982 Wörtern haben eine menschliche Aufnahme. Dazu kommen 296 Alltagssätze, am Stück gesprochen von 115 Menschen (AISHELL-3). Kurssätze, Dialoge, Gespräche und die restlichen Wörter spricht eine Computerstimme, die vorab erzeugt und als Datei mitgeliefert wird. Die eingebaute Stimme des iPhones blieb im Test stumm und wird nicht mehr benutzt.
   Sätze klingen immer am Stück, nie aus einzelnen Wörtern zusammengesetzt.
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
| `data/` | Aufnahmen und Strichdaten, gebaut von `scripts/build-data.js`, `build-voices.js` und `build-speech.js` |

Bewusst ohne Build-Schritt: Was im Repo liegt, läuft direkt im Browser.

## Gespräche und Wortbausteine

- **Gespräche** setzen die Wörter bis HSK 2 voraus. Alles andere zeigt die App vorher als neues Wort, ein Test erzwingt das. Ein Gespräch ist eine einzige Tonspur, damit das iPhone zwischen den Sätzen nichts abbricht.
- **Aufbau lernen** geht den Kurs in Reihenfolge durch: Zeichen vorstellen, sofort nach der Bedeutung fragen, am Ende aus den Teilen das Zeichen und aus den Zeichen das Wort bauen. Falsches kommt noch einmal. Der Stand liegt unter `lessons` (`z:好`, `w:你好`) und damit in jeder Sicherung.
- **Aus dem Kopf schreiben** meldet erst nach „Prüfen“, ob es stimmt; ein Urteil nach jedem Strich wäre schon eine Hilfe. `js/lib/ink.js` vergleicht die Zeichnung mit den Mittellinien der Striche, unabhängig von Lage und Größe. Sieht sie einem anderen Kurszeichen deutlich ähnlicher (土 und 士), gilt sie nicht. Weil jede Erkennung irrt, gibt es „War doch richtig“.
- **Wortbausteine** zerlegen zuerst in bekannte Wörter (电影院 = 电影 + 院), dann in Zeichen, dann in Teile für Bedeutung, Klang oder bloße Form, bei Bedarf noch tiefer. Die Erklärungen trennen Herkunft und Merkhilfe. Die Wortfamilie zeigt, wo ein Teil wiederkehrt.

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
