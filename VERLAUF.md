# Verlauf: Feedback, Entscheidungen, offene Punkte

Das Gedächtnis des Projekts für alle Chats und Geräte. Vor jeder Änderung lesen. Nach jeder Änderung und nach neuem Feedback ergänzen und pushen. Dieses Repo ist öffentlich: keine Namen, Adressen, Firmendaten oder Gesprächsinhalte eintragen.

## So soll Claude arbeiten

- In der Sprache der letzten Nachricht antworten (meist Deutsch), einfach und kurz.
- Nur belegte Fakten mit Quelle. Nichts raten. Wenn es nichts gibt: „keine Daten gefunden“. Geprüftes und Ungeprüftes trennen.
- Kleinste vollständige Änderung, danach `node test.mjs` und ein Test bei 375 px Breite.
- Commits nur mit dem privaten GitHub-Konto und dessen noreply-Adresse.

## Ziel

Eine eigene, kostenlose Alternative zu einem teuren Story-Kurs. Spanisch **sprechen und verstehen**, Niveau A0, vor allem am Handy.

## Feedback und was daraus wurde (bis 18.12.2026)

| Feedback | Umsetzung |
|---|---|
| Fehlermeldung „No microphone“ am Handy | Plattformgrenze. Der Knopf öffnet das Textfeld, gesprochen wird über das Mikrofon der Tastatur, geprüft wird von selbst |
| Wollte in Repeat einfach sprechen, Mikrofon von Anfang an aktiv | Geht nur im Browser mit `dictation`, sonst über die Tastatur. Der Umweg gefällt nicht: verbessern, sobald die Plattform es zulässt |
| Schwache Wörter sollen wiederkommen, die Schwierigkeit soll mitgehen | Fehler werden Karten. Die App schätzt das Niveau und schlägt einen Wechsel vor |
| Kapitel waren A2 statt A0 | Alle sechs Kapitel gibt es in A0, das Niveau ist wählbar |
| „This browser cannot read aloud“ war falsch | Die Seite wartet, bis die Stimme geladen ist |
| Nach dem Neuladen begann alles von vorn | Position und Fortschritt werden gespeichert |
| Listen und Understand sind gut | Nicht ändern |
| Discover: gut, aber zu leicht, zu kurz und ohne Rückmeldung bei Fehlern | Etwa 15 Aufgaben, Hinweis und zweiter Versuch, dann Lösung mit Grund. Verfehltes kommt am Ende noch einmal |
| Repeat: fast immer 100 %, keine Tipps | Aussprachetipps je Satz, Wort langsam anhören, danach aus dem Gedächtnis sprechen |
| Talk: immer dieselben Fragen. Gewünscht ist ein echter Dialog: verbesserte Fassung des Gesagten, dann eine neue Frage, dazu Hilfe bei Wörtern | Je Kapitel ein Ziel mit fünf Punkten, vorher nützliche Sätze, je Antwort Verbesserung, genau eine neue Frage und drei Antwortideen, am Ende ein Rückblick |
| Cards: keine Antwort möglich, nichts wird geprüft | Tippen oder sprechen, die App prüft und plant daraus die nächste Abfrage |
| „Remove card“ ist unnötig und kann aus Versehen passieren | Gestrichen. Karten bleiben für immer und sind nachschlagbar |
| Sichere Wörter seltener fragen, mit Werten nach Stand der Forschung | FSRS-6, Ziel 90 % Erinnerung, spätestens nach einem Jahr wieder. Das Jahr war die Idee des Lernenden, kein Forschungswert |
| Aus einem anderen Chat, nur live und nicht gepusht (am 18.12. nachgeholt) | Knopf „Next episode“, nach einem Fehler die richtige Antwort einmal abtippen, neue Karten erst nur ansehen („Got it“), langsames Anhören in Wortpaaren |
| Gewünscht: interessante Themen oder Fun Facts zum Hören, passend zum Niveau, als Sprachmix Englisch, Russisch, Spanisch, ohne ständige Übersetzungen | Neuer Bereich „Curious facts“: drei geprüfte Geschichten (Krake, zwölf Trauben, Pfeifsprache) und Geschichten zu eigenen Themen von Claude. Jedes Wort wird einmal erklärt und kommt dann ohne Übersetzung wieder. Am Ende folgt alles nur auf Spanisch. Ab B1 werden Wörter auf Spanisch erklärt |

## Grenzen

- Die App bekommt keine Tonaufnahme. 100 % in Repeat heißt „verstanden“, nicht „guter Akzent“. Die Tipps kommen aus dem Text des Satzes.
- FSRS-6 läuft mit Standardwerten, noch nicht an den Lernenden angepasst.
- Gespräche, Fehlererklärungen und eigene Geschichten verbrauchen das Claude-Kontingent.

## Noch nicht geprüft

- Curious facts: wie die englischen und russischen Stimmen klingen, wie lang die Pausen beim Sprachwechsel sind und wie gut Geschichten von Claude werden. Fakten in Claudes Geschichten sind ungeprüft, das steht auch in der App.
- Talk und die Fehlererklärungen mit echten Claude-Antworten, bisher nur mit simulierten. Wichtigste Frage: Sind die Fragen jetzt abwechslungsreich?
- Die Überarbeitung auf dem echten Handy.
- Die spanischen Texte durch einen Muttersprachler.
- Ob ein Cloud-Chat pushen kann. Die Live-App wurde schon aus einem anderen Chat aktualisiert, ohne Push. Deshalb immer zuerst live und Repo vergleichen.

## Quellen

- Sprachmix-Geschichten: in einer Studie so wirksam wie Vokabeldrill und motivierender (nur Kurzfassung gelesen): https://informahealthcare.com/doi/abs/10.1080/09588220601118511
- Grenze des Sprachmix, gut für einfache Wörter, schwerer für viele oder komplexe: https://www.open.edu/openlearncreate/mod/page/view.php?id=246749
- Worterklärungen in einer bekannten Sprache bringen mehr als in der Zielsprache (42 Studien, nur Kurzfassung gelesen): https://www.cambridge.org/core/product/38124150D59DF3039EE1FF5AE88FE922
- Fakten der Geschichten: https://www.nhm.ac.uk/discover/octopuses-keep-surprising-us-here-are-eight-examples-how.html , https://en.wikipedia.org/wiki/Octopus , https://en.wikipedia.org/wiki/Twelve_Grapes , https://en.wikipedia.org/wiki/Silbo_Gomero
- Selbst korrigieren wirkt stärker als nur die richtige Fassung hören (15 Unterrichtsstudien): https://www.cambridge.org/core/product/4999EE1C8379B2BF026B148EAF373CA1
- Wiederholungsabstände, über 1.350 Personen: https://pubmed.ncbi.nlm.nih.gov/19076480/
- Vokabeln über 9 Jahre, nur 4 Teilnehmer: https://digitalcommons.fiu.edu/psychology_fac/50
- FSRS-6, Original und Testwerte: https://github.com/open-spaced-repetition/py-fsrs
- Vergleich der Verfahren: https://github.com/open-spaced-repetition/srs-benchmark
