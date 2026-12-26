# Tonfall – Chinesisch lernen auf Deutsch

Eine Lern-App fürs iPhone: HSK 1 bis 3 nach dem neuen Lehrplan, mit Schwerpunkt auf den Tönen. Läuft offline, ohne Konto, ohne Werbung, ohne laufende Kosten.

- **Kurs:** 978 Wörter in 61 Einheiten (HSK 1: 294, HSK 2: 197, HSK 3: 487), mit deutscher Grammatik, Beispielsätzen und Dialogen
- **Töne:** Hörtraining mit zwei echten Stimmen, das schwache Töne häufiger abfragt; beim Nachsprechen siehst du deine Tonkurve neben dem Vorbild
- **Wiederholen:** Lesen, Hören und Pinyin schreiben, geplant mit FSRS
- **Gespräche:** 24 Alltagsgespräche zum Zuhören (Café, Taxi, Arzt, Wohnung …) mit den Wörtern bis HSK 2, neue Wörter vorab, Fragen und Rollen zum Mitsprechen
- **Aufbau lernen:** Schritt für Schritt mit zwei Schaltern: einzelne Zeichen (好 = 女 + 子), ganze Wörter (你好 = 你 + 好) oder beides, dann immer erst die Zeichen und gleich danach das Wort. Gelerntes wird abgehakt und lässt sich wiederholen
- **Aus dem Kopf schreiben:** Du liest das deutsche Wort und zeichnest es in ein leeres Feld. Wer es nicht weiß, fährt es Strich für Strich nach und versucht es dann noch einmal. Die App erkennt Form, fehlende Striche, Reihenfolge und Richtung direkt auf dem Gerät. Zuschaltbar: Vorschläge passender Zeichen, der nächste Strich, die Aussprache
- **Wortbausteine:** alle 638 mehrsilbigen Wörter in Teile zerlegt und alle 654 Zeichen weiter bis zu den Radikalen. Farben zeigen im Zeichen, welcher Teil die Bedeutung gibt (氵 Wasser, 亻 Mensch), welcher nur den Klang und welcher bloß Form ist. Dazu Listen der Radikale und Klangteile und Übungsrunden
- **Verstehen:** Sätze nur nach Gehör, dazu 61 Dialoge mit je zwei Verständnisfragen
- **Sprechen:** einzelne Sätze oder eine Rolle im Dialog, aufnehmen und direkt mit dem Vorbild vergleichen
- **Stufentest:** 24 Aufgaben je Stufe zu Wörtern, Hören, Satzbau und Sprechen
- **Schreiben:** Strichfolge für alle 654 Zeichen
- **Wörter:** Suche auf Deutsch, Pinyin oder Chinesisch, mit Aufbau der Zeichen

Warum so? Siehe [Recherche](docs/RECHERCHE.md) und [Plan](docs/PLAN.md).

## Aufs iPhone bringen (iOS 16.4 oder neuer)

Eine Web-App lässt sich nur über eine https-Adresse installieren. GitHub Pages reicht dafür, ein eigener Server ist nicht nötig. Einmalig:

1. Mit kostenlosem GitHub-Konto muss das Repo öffentlich sein: **Settings → General → Danger Zone → Change visibility**. Mit GitHub Pro kann es privat bleiben. Die Seite selbst ist in beiden Fällen für jeden mit der Adresse aufrufbar. Dein Lernstand liegt nie dort, nur auf deinem iPhone.
2. **Settings → Pages → Build and deployment:** Source „Deploy from a branch“, Branch `main`, Ordner `/ (root)`, **Save**.
3. Nach ein bis zwei Minuten steht die Adresse oben auf derselben Seite.
4. Adresse auf dem iPhone in **Safari** öffnen, **Teilen → Zum Home-Bildschirm**.
5. App vom Home-Bildschirm einmal mit Internet öffnen und kurz warten (rund 37 MB). Unter Einstellungen steht „Alles geladen“, danach geht sie auch im Flugmodus.

**Updates:** Jede Änderung auf `main` ist nach ein bis zwei Minuten online. Die App sieht bei jedem Start und beim Zurückkehren nach, lädt die neue Fassung komplett im Hintergrund und meldet dann „Neue Version ist da“. Der Lernstand bleibt.

**Sicherung:** Einstellungen → Sichern schreibt den ganzen Lernstand in eine JSON-Datei, „Datei laden“ spielt sie wieder ein.

## Aufbau

Nur HTML, CSS und JavaScript. Kein Build-Schritt, keine Installation: Was im Repo liegt, läuft direkt im Browser.

| Ort | Inhalt |
|---|---|
| `index.html`, `manifest.webmanifest`, `css/`, Symbole | Hülle der App |
| `sw.js` | Offline-Betrieb und Updates |
| `js/content/` | Kurs: `units.js` (HSK 1), `units2.js` (HSK 2), `units3.js` (HSK 3), Dialogfragen in `questions.js`, Alltagsgespräche in `talks.js`, Wortbausteine in `blocks.js`, Aufbau der Zeichen in `signs.js` |
| `js/lib/` | Speicher (IndexedDB), Audio, Übungen, Wiederholung, Tonhöhe |
| `js/ui/` | Ansichten |
| `js/vendor/` | mitgelieferte Bibliotheken: Preact, htm, ts-fsrs, Hanzi Writer |
| `data/` | Aufnahmen und Strichdaten |

```sh
npm start        # lokal ansehen: http://localhost:8000 (braucht Python 3)
npm test         # Inhalt, Übungen, Pinyin, Wiederholung, Tonhöhe, Offline-Liste (braucht nur Node 22)
```

Neue Dateien der App gehören in die Liste oben in `sw.js`; der Test meldet, wenn eine fehlt. Er bricht auch ab, wenn ein Satz ein noch nicht eingeführtes Wort benutzt.

Nur wenn sich Wörter oder Sätze ändern, müssen die Datenpakete neu entstehen:

```sh
npm install && npm run data    # Wortaufnahmen und Strichdaten
node scripts/build-shapes.js   # welcher Strich gehört zu welchem Bauteil
node scripts/build-voices.js   # Satzaufnahmen (liest einmalig ein 19-GB-Archiv durch, braucht ffmpeg)
node scripts/build-speech.js   # alle Kurssätze, Dialoge und Gespräche sprechen (Modelle und Pakete stehen oben in der Datei)
node scripts/check-audio.js    # passt jede Aufnahme zum angegebenen Ton? (braucht ffmpeg)
```

## Quellen und Lizenzen der Daten

| Was | Quelle | Lizenz |
|---|---|---|
| Aufnahmen (`words1.json` bis `words3.json`, `syllables.json`) | [Audio-CMN](https://github.com/hugolpz/audio-cmn/) (2015), Chen Wang, Yue Tan, Nicolas Vion, Hugo Pierre Lopez | CC BY-SA 4.0 |
| Satzaufnahmen (`voices.json`), geschnitten und in der Lautstärke angeglichen | [AISHELL-3](https://www.openslr.org/93/), Beijing Shell Shell Technology Co., Ltd. | [Apache 2.0](licenses/APACHE-2.0.txt) |
| Kurssätze, Dialoge, Gespräche und einige Wörter (`speech1.json` bis `speech3.json`, `talks.json`): Computerstimme, vorab erzeugt | [Kokoro-82M-v1.1-zh](https://huggingface.co/hexgrad/Kokoro-82M-v1.1-zh), geprüft mit SenseVoice | [Apache 2.0](licenses/APACHE-2.0.txt) |
| Strichdaten (`strokes.json`) | [hanzi-writer-data](https://github.com/chanind/hanzi-writer-data) / [Make Me a Hanzi](https://github.com/skishore/makemeahanzi) | [Arphic Public License](licenses/ARPHICPL.TXT) |
| Zuordnung der Striche zu Bauteilen (`shapes.js`) | erzeugt mit Make Me a Hanzi, `dictionary.txt` | LGPL 3+ |
| HSK-Wortlisten | [complete-hsk-vocabulary](https://github.com/drkameleon/complete-hsk-vocabulary) | MIT |
| Programmbibliotheken in `js/vendor/` | [Preact](https://github.com/preactjs/preact), [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs), [Hanzi Writer](https://github.com/chanind/hanzi-writer), [htm](https://github.com/developit/htm) | [MIT](licenses/MIT.txt), htm: [Apache 2.0](licenses/APACHE-2.0.txt) |

Übersetzungen, Sätze, Dialoge, Gespräche, Erklärungen der Wortbausteine und Grammatiktexte sind mit KI geschrieben und noch nicht von Muttersprachlern geprüft.
