# Recherche: Sprachlern-Apps für Chinesisch

Stand: 25. Dezember 2026. Grundlage sind Websuchen, deren Zusammenfassungen ich ausgewertet habe; die Apps selbst wurden nicht getestet. Viele Vergleichsseiten gehören Anbietern, Preise schwanken nach Region.

## Ergebnis

Keine App deckt alles ab. Der übliche Rat lautet: ein Kurs, dazu ein Wörterbuch, dazu eine Lese-App. Die deutlichste Lücke für Einsteiger ist das **Tontraining**. Dazu kommt: Gute Erklärungen gibt es fast nur auf Englisch.

## Was es gibt

| App | Stark bei | Schwach bei | Preis (ungefähr) |
|---|---|---|---|
| HelloChinese | Bester Einstiegskurs, etwa HSK 1–3 | Dünnt danach aus | 70 $/Jahr |
| Duolingo | Gewohnheit, kostenloser Einstieg | Töne, Grammatik, Zeichen; Energie-System bremst | kostenlos mit Werbung |
| SuperChinese | Durchgehender Kurs bis HSK 5 | – | 70 $/Jahr |
| Du Chinese | Lesetexte nach Niveau | Kein Kurs | 120 $/Jahr |
| Pleco | Wörterbuch | Kein Kurs | kostenlos, Pakete 30–60 $ einmalig |
| Hack Chinese | HSK-Vokabeln | Nur Vokabeln | nicht sicher belegt |
| Skritter | Zeichen schreiben | Nur Schreiben | nicht geprüft |

HelloChinese führt im App Store Deutsch als Sprache auf. Ob das die Oberfläche oder die Kursinhalte meint, blieb offen. Tonfall ist also nicht die einzige App mit deutscher Oberfläche, aber eine mit Erklärungen, die von deutschen Denkfehlern ausgehen (Zeit im Satz, „halb neun“, 想 und 要).

Quellen: [Class Central](https://www.classcentral.com/report/best-chinese-learning-apps/), [mandarinthewild](https://mandarinthewild.com/guides/best-apps-to-learn-chinese), [saymei](https://www.saymei.app/guides/best-apps-to-learn-chinese), [Language Log über Duolingo](https://languagelog.ldc.upenn.edu/nll/?p=35481), [All Language Resources](https://www.alllanguageresources.com/duolingo-chinese-review/), [App Store: HelloChinese](https://apps.apple.com/us/app/-/id1001507516), [Android Authority zum Energie-System](https://www.androidauthority.com/quitting-duolingo-energy-system-3599842/)

## Was die Lernforschung sagt

| Befund | Belegstärke | Folge für die App |
|---|---|---|
| Hörtraining mit wechselnden Stimmen verbessert die Lautwahrnehmung deutlich (g ≈ 0,96, laut Zitat der Meta-Analyse von Uchihara u. a. 2021) | gut, aber nicht nur für Töne | Tontrainer mit sofortiger Rückmeldung |
| Ob viele Stimmen besser sind als eine, ist bei Tönen umstritten | gemischt | Zwei Stimmen reichen für den Anfang |
| Tonkurven sehen hilft in manchen Studien, in anderen nicht; kleine Gruppen | schwach | Kurve als Hilfe zeigen, **keine Punktzahl** vortäuschen |
| Deutsche sprechen Chinesisch mit zu kleinem Tonumfang (Ding u. a. 2011) | eine Studie | Rückmeldung zum Umfang: „flacher als das Vorbild“ |
| FSRS sagt Vergessen genauer voraus als SM-2; oft genannt werden 20–30 % weniger Wiederholungen | Vorhersage gut belegt, Ersparnis aus Simulationen | FSRS statt eigener Regeln |
| Handschrift stärkt Form und Bedeutung, Pinyin-Tippen den Klang | mittel | Beides anbieten |
| Rund 80 % der Zeichen bestehen aus Sinn- und Lautteil | gut | Aufbau bei jedem passenden Zeichen zeigen |

Quellen: [Uchihara u. a. 2025](https://www.cambridge.org/core/product/6ABB8C1F32D88D53EA8D05A4565E76F6/core-reader), [Dong u. a. 2019](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6690337/), [Sadakata & McQueen 2014](https://pmc.ncbi.nlm.nih.gov/articles/PMC4243698), [Cheng: Visuelles Feedback](https://open.bu.edu/items/abd739eb-7dd7-420d-bb61-48d7e7e8e003), [Ding u. a. 2011](https://journals.pan.pl/dlibra/publication/120012/edition/104436/content), [FSRS-Benchmark](https://expertium.github.io/Benchmark.html), [Anki-FAQ](https://faqs.ankiweb.net/what-spaced-repetition-algorithm), [Guan u. a.: Schreiben](https://www.lrdc.pitt.edu/perfettilab/pubpdfs/Writing%20strengthens%20Guan%20JEP.pdf)

## Die Prüfung hat sich gerade geändert

HSK 3.0 löste laut mehreren Seiten am 13. Dezember 2026 die alte Prüfung ab. HSK 1 umfasst jetzt rund 300 statt 150 Wörter. Eine Originalmeldung des Veranstalters fand ich nicht, vor einer Anmeldung also auf chinesetest.cn nachsehen. Ältere Apps und Bücher üben oft noch die alte Liste. Tonfall nutzt die neue (294 Einträge im offenen Datensatz).

Quellen: [StudyCLI](https://studycli.org/hsk/the-new-hsk/), [HSK Story](https://hskstory.com/guides/what-is-hsk-30), [Hack Chinese](https://www.hackchinese.com/old-vs-new-hsk)

## Technik auf dem iPhone

| Weg | Urteil |
|---|---|
| Native App (Swift) | Braucht Mac und Xcode; ohne bezahltes Entwicklerkonto läuft die Installation nach wenigen Tagen ab |
| **Web-App auf dem Home-Bildschirm** | Gewählt: eigenes Symbol, Vollbild, offline, ohne App Store |

Bekannte Fallen und Lösung:

- Der Stummschalter kann Web Audio abschalten ([WebKit 237322](https://auto-bugs.webkit.org/show_bug.cgi?id=237322)). Tonfall spielt deshalb über ein `<audio>`-Element.
- Safari löscht Daten selten besuchter Seiten nach sieben Tagen; für installierte Web-Apps zählt eine eigene Frist ([WebKit 209501](https://bugs.webkit.org/show_bug.cgi?id=209501)). Darum installieren, und darum gibt es eine Sicherung.
- Für iOS 26 sind Fehler mit Ton und Mikrofon in Web-Apps gemeldet. Auf einem echten iPhone ist Tonfall **noch nicht getestet**.
