# Bewerbungsassistent

**Werkzeuge:** n8n (Cloud) · REST-API der Jobbörse der Bundesagentur für Arbeit · Claude Haiku (KI-Modell) · Google Sheets · Google Docs · Google Drive · Gmail

**Gebaut mit:** Unterstützung des KI-Assistenten Claude. Ich habe die Anforderungen und Regeln festgelegt, die wichtigen Entscheidungen getroffen und die wichtigsten Fälle getestet. Die meisten Knoten in n8n hat Claude nach meinen Vorgaben angelegt. Ich kann erklären, was jeder Knoten tut und warum er da ist. Ohne Hilfe nachbauen kann ich das Projekt noch nicht.

**Stand:** Vom 10. bis 13.12.2026 war ein automatischer Lauf jeden Montag um 7 Uhr eingeschaltet. Ich habe ihn abgeschaltet, bevor der erste automatische Lauf stattfand. Der Workflow lässt sich jetzt nur noch von Hand starten. Am 10.12.2026 habe ich die erste Bewerbung verschickt, die mit dem Assistenten (von Hand gestartet) vorbereitet wurde.

## Problem

Wer eine Stelle sucht, verbringt viel Zeit damit, jeden Tag Jobbörsen durchzusehen, unpassende Anzeigen auszusortieren und für jede passende Stelle ein Anschreiben zu formulieren. Viele Anzeigen klingen passend, sind es aber nicht, zum Beispiel weil der Ort nicht stimmt, ein Studium verlangt wird oder die Tätigkeit eigentlich Callcenter-Arbeit ist.

## Lösung

Einmal pro Woche holt n8n neue Stellen aus der Jobbörse der Bundesagentur für Arbeit. Eine KI bewertet jede Stelle nach einem festen Schema gegen mein Profil. Passende Stellen landen in einer Google-Tabelle. Für sehr passende Stellen entsteht ein fertiges Bewerbungspaket als Gmail-Entwurf: Anschreiben als PDF, Lebenslauf und Zeugnis. Dazu kommt eine Übersichtsmail.

**Nichts wird automatisch verschickt.** Ich lese jeden Entwurf, prüfe die Kontaktdaten und schicke selbst ab.

## Ablauf

```
Zeitplan (Montag 7:00, Europe/Berlin)  oder  manueller Start
      │
      ▼
Tabelle lesen (Google Sheets)          ← welche Stellen kenne ich schon?
      │
      ▼
5 Suchbegriffe → je eine Abfrage an die Jobbörse
  (Umkreis 40 km um Duisburg, Vollzeit, letzte 7 Tage, bis 25 Treffer)
      │
      ▼
Dubletten entfernen → nur Vollzeit → nur Stellen, die noch nicht in der Tabelle stehen
      │
      ▼
Vollständige Anzeige nachladen (Jobdetails)
      │
      ▼
KI-Bewertung (Claude Haiku) → vier Teilnoten als festes JSON
      │
      ▼
Punkte berechnen (n8n, nicht die KI)
      │
      ├─ unter 60 → Ende
      │
      └─ ab 60 → Zeile in Google Sheets
                    │
                    ├─ alle Treffer sammeln → Übersichtsmail an mich
                    │
                    └─ ab 70 → KI schreibt EINEN Absatz
                                → Google-Docs-Vorlage kopieren und füllen
                                → als PDF exportieren
                                → Lebenslauf und Zeugnis aus Drive laden
                                → Gmail-Entwurf mit drei Anhängen

Fehler in einem automatischen Lauf → eigener Error-Workflow „Fehlermeldung per Mail“ (komplett von Claude gebaut)
```

## Wie die Punkte entstehen

Die KI vergibt nur vier Teilnoten nach festen Stufen, die im Prompt beschrieben sind:

| Kriterium | Punkte | Beispiel für die Stufen |
|---|---|---|
| Tätigkeit | 0–40 | 30–40: Kernaufgabe ist KI-Einführung oder Prozessautomatisierung. 10–19: Callcenter, Kundenservice, Vertrieb, auch wenn KI-Tools erwähnt werden |
| Anforderungen | 0–30 | 25–30: Quereinstieg ausdrücklich erwünscht. 5–14: Studium oder mehrjährige Erfahrung gefordert |
| Ort und Arbeitsmodell | 0–20 | 20: Ort aus meiner Liste und Homeoffice möglich |
| Einarbeitung | 0–10 | 8–10: Einarbeitung oder Mentor ausdrücklich zugesagt |

Die Summe rechnet ein n8n-Knoten aus, dazu gelten drei feste Regeln:

- Ist ein Muss-Kriterium verletzt (falscher Ort, keine Vollzeit, ein Beruf, den ich nicht will), gibt es **0 Punkte**.
- Liegt die Tätigkeit unter 20, ist bei **59** Schluss. Die Stelle wird also gar nicht erst gespeichert.
- Liegen die Anforderungen unter 15, ist bei **69** Schluss. Die Stelle steht in der Tabelle, es entsteht aber kein Anschreiben.

**Beispiel:** Tätigkeit 35 + Anforderungen 10 + Ort 20 + Einarbeitung 9 = 74. Weil die Anforderungen (10) unter 15 liegen, wird daraus 69. Die Stelle verlangt ein Studium, deshalb bekomme ich sie in der Übersicht zu sehen, aber kein fertiges Anschreiben.

## Was daran durchdacht ist

- **n8n rechnet, die KI urteilt.** Wenn die KI selbst eine Gesamtpunktzahl nennt, schwankt sie und rechnet manchmal falsch. Teilnoten nach festen Stufen sind nachvollziehbar, und die Regeln für die Summe stehen im Workflow, nicht im Kopf der KI.
- **Feste Vorlage statt frei geschriebenem Anschreiben.** Das Anschreiben ist eine Google-Docs-Vorlage. Die KI schreibt nur einen einzigen Absatz von 2 bis 3 Sätzen, der zur jeweiligen Stelle passt. Kontaktdaten, Einleitung und Schluss kommen aus der Vorlage.
- **Nur belegbare Aussagen.** Der Prompt für den Absatz verbietet alles, was ich im Vorstellungsgespräch nicht mit einem Beispiel belegen kann, und allgemeine Eigenschaften wie „kommunikationsstark“. Inhalte meiner Weiterbildung beschreibt die KI als Lerninhalte, nicht als Berufserfahrung.
- **Datensparsamkeit.** An das KI-Modell gehen nur die öffentliche Stellenanzeige und mein Bewerbungsprofil. Adresse, Telefonnummer und E-Mail-Adresse gehen nicht an die KI, sie stehen nur in der Vorlage.
- **Gedächtnis über mehrere Läufe.** Vor jedem Lauf liest der Workflow die Tabelle. Stellen, die dort schon stehen (also alle ab 60 Punkten), werden nicht noch einmal bewertet. Das verhindert doppelte Einträge und doppelte Anschreiben. Stellen unter 60 werden nicht gespeichert und deshalb erneut bewertet, solange sie im Suchzeitraum von 7 Tagen auftauchen.
- **Robust gegen falsches Format.** Liefert die KI kein gültiges JSON, versucht n8n es dreimal. Klappt es dann immer noch nicht, bekommt die Stelle 0 Punkte, und der Lauf geht weiter, statt komplett abzubrechen.
- **Ehrlicher Hinweis bei fehlenden Kontaktdaten.** Die Schnittstelle der Jobbörse liefert Ansprechperson und E-Mail-Adresse oft nicht mit, auch wenn sie auf der Webseite stehen. Der Entwurf geht dann an mich, Betreff „[Kontakt prüfen]“, mit dem Hinweis, auf der Stellenseite nachzusehen.
- **Fehlermeldung, die man versteht.** Scheitert ein automatischer Lauf, kommt eine Mail mit dem Knoten, an dem es abgebrochen ist, und einem konkreten Tipp, zum Beispiel „Die Jobbörse hat nicht geantwortet, das ist meist vorübergehend“.

## Tests

| Testfall | Ergebnis |
|---|---|
| Normalfall mit vielen Stellen | ✅ Lauf am 10.12.2026: 84 Stellen bewertet, 13 mit 0 Punkten (Muss-Kriterium), 57 unter 60, 13 zwischen 60 und 69, 1 ab 70 |
| Dieselbe Stelle ein zweites Mal | ✅ Eine bekannte Stelle war wieder im Suchergebnis und wurde richtig übersprungen |
| KI-Antwort im falschen Format | ✅ Ein Lauf brach daran ab. Danach habe ich Wiederholung und Weiterlaufen eingebaut. Im nächsten Lauf mit 84 Stellen trat kein Formatfehler auf, deshalb ist das Weiterlaufen selbst noch nicht in einem echten Lauf ausgelöst worden |
| Keine Treffer | ⬜ noch nicht gezielt getestet |
| Gmail-Entwurf mit drei Anhängen | ✅ in Gmail geprüft: Empfänger, Betreff und alle drei PDFs vorhanden |
| Fehlermeldung | ✅ mit einem simulierten Ausfall der Jobbörse getestet. Die Meldung wird richtig aufgebaut. Der echte Mailversand ist erst geprüft, wenn ein echter Fehler auftritt |

**Was die Tests verändert haben:** Früher hat die KI die Gesamtpunktzahl selbst gebildet. Dabei bekam eine Callcenter-Stelle 72 Punkte und ein Anschreiben, weil Ort, Quereinstieg und Mentor viele Punkte brachten. Daraus entstanden die Teilnoten und die Regel „Tätigkeit unter 20 → höchstens 59“. Im ersten Lauf mit dem neuen Schema bekam dann eine Beraterstelle mit Studienpflicht 74 Punkte. Daraus entstand die Regel „Anforderungen unter 15 → höchstens 69“.

## Bekannte Grenzen

- Die Schnittstelle der Jobbörse ist keine offizielle, dokumentierte API der Bundesagentur. Ändert sie sich, funktioniert die Suche nicht mehr.
- Die KI kann Stellen weiterhin falsch einschätzen. Deshalb lese ich jede Stelle selbst, bevor ich mich bewerbe.
- Die **Kosten pro Lauf sind noch nicht gemessen.** In den beiden Testläufen mit den endgültigen Sucheinstellungen hat Claude Haiku 84 und 87 Stellen bewertet.
- Der öffentliche Schlüssel der Jobbörse steht noch direkt im Knoten und nicht als Credential. Bei diesem Schlüssel ist das unkritisch, weil er öffentlich ist. Das Umstellen ist trotzdem als Übung geplant.
- Gesucht wird mit fünf festen Suchbegriffen. Stellen, die keinen davon enthalten, findet der Assistent nicht.
- Die Grenzen 60 und 70 sind Startwerte. Nach drei Wochen prüfe ich sie an den echten Ergebnissen.

## Was ich dabei gelernt habe

- Wie n8n Daten als Items weitergibt und warum ein Knoten bei 20 Items 20-mal läuft
- Item-Linking: mit `$('Knotenname').item.json` an Daten eines früheren Knotens kommen, auch wenn dazwischen andere Knoten liegen
- Eine fremde REST-API mit dem HTTP-Request-Knoten abfragen, ohne fertigen Knoten
- Warum man eine KI urteilen und n8n rechnen lässt und wie man mit einem festen JSON-Schema arbeitet
- Ein Gedächtnis über mehrere Läufe mit einer Tabelle bauen
- Dass Tests echte Schwächen zeigen: Zwei Regeln der Punktbewertung sind erst durch Testläufe entstanden
- Dass Bewerbungsunterlagen nur Aussagen enthalten dürfen, die man im Gespräch belegen kann
- Wie ein Error-Workflow funktioniert und warum er nur bei automatischen Läufen auslöst

## Dateien

- `README.md`: diese Beschreibung
- [`workflow.json`](workflow.json): Export des n8n-Workflows (29 Knoten), bereinigt. Telefonnummer, E-Mail-Adresse, Gehaltsvorstellung und die IDs meiner Google-Dateien sind durch Platzhalter wie `ID_DEINER_GOOGLE_TABELLE` ersetzt. Zugangsdaten enthält ein n8n-Export grundsätzlich nicht, die Verweise auf meine Credentials habe ich zusätzlich entfernt.

**Selbst ausprobieren:** In n8n über **Import from File** die `workflow.json` laden. Danach eigene Verbindungen für Google Sheets, Docs, Drive, Gmail und Anthropic anlegen, die Platzhalter durch eigene Werte und Datei-IDs ersetzen und Profil und Wünsche im Knoten „KI-Bewertung“ anpassen. Vorher einmal von Hand starten und die Ergebnisse prüfen.
