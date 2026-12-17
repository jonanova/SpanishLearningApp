# Verlauf: Feedback, Entscheidungen, offene Punkte

Das Gedächtnis des Projekts für alle Chats und Geräte. Vor jeder Änderung lesen. Nach jeder Änderung und nach neuem Feedback ergänzen und pushen. Dieses Repo ist öffentlich: keine Namen, Adressen, Firmendaten oder Gesprächsinhalte eintragen.

## So soll Claude arbeiten

- Auf Deutsch antworten, einfach und kurz.
- Nur belegte Fakten mit Quelle. Nichts raten. Wenn es nichts gibt: „keine Daten gefunden“. Geprüftes und Ungeprüftes trennen.
- Kleinste vollständige Änderung, danach `node test.mjs` und ein Test bei 375 px Breite.
- Commits nur mit dem privaten GitHub-Konto und dessen noreply-Adresse.

## Ziel

Eine eigene, kostenlose Alternative zu einem teuren Story-Kurs. Spanisch **sprechen und verstehen**, Niveau A0, vor allem am Handy.

## Feedback und was daraus wurde (bis 17.12.2026)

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

## Grenzen

- Die App bekommt keine Tonaufnahme. 100 % in Repeat heißt „verstanden“, nicht „guter Akzent“. Die Tipps kommen aus dem Text des Satzes.
- FSRS-6 läuft mit Standardwerten, noch nicht an den Lernenden angepasst.
- Gespräche und Fehlererklärungen verbrauchen das Claude-Kontingent.

## Noch nicht geprüft

- Talk und die Fehlererklärungen mit echten Claude-Antworten, bisher nur mit simulierten. Wichtigste Frage: Sind die Fragen jetzt abwechslungsreich?
- Die Überarbeitung auf dem echten Handy.
- Die spanischen Texte durch einen Muttersprachler.
- Ob ein Cloud-Chat pushen und die Live-App aktualisieren kann.

## Quellen

- Selbst korrigieren wirkt stärker als nur die richtige Fassung hören (15 Unterrichtsstudien): https://www.cambridge.org/core/product/4999EE1C8379B2BF026B148EAF373CA1
- Wiederholungsabstände, über 1.350 Personen: https://pubmed.ncbi.nlm.nih.gov/19076480/
- Vokabeln über 9 Jahre, nur 4 Teilnehmer: https://digitalcommons.fiu.edu/psychology_fac/50
- FSRS-6, Original und Testwerte: https://github.com/open-spaced-repetition/py-fsrs
- Vergleich der Verfahren: https://github.com/open-spaced-repetition/srs-benchmark
