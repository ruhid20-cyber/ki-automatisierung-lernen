# Bewerbungsübersicht am Morgen

**Werkzeuge:** Zapier (Durable Workflow) · Gmail · AI by Zapier · Schedule by Zapier

## Problem

Während einer Jobsuche kommen Einladungen, Kalendertermine, Erinnerungen und Bitten um Unterlagen von verschiedenen Arbeitgebern und Recruiting-Tools. Dazwischen liegen Jobbenachrichtigungen, Newsletter und Anmeldecodes. Um zu wissen, welcher Termin als Nächstes ansteht und was noch offen ist, muss man jedes Mal das ganze Postfach durchgehen.

## Lösung

Jeden Werktag um 7:00 Uhr liest ein Zapier-Workflow die Mails der letzten 14 Tage. Eine KI sucht nur die Mails heraus, die zu einer konkreten Bewerbung gehören, und fasst sie pro Stelle zusammen. Die Übersicht kommt als Mail ins eigene Postfach. Gibt es keine Bewerbungs-Mails, wird an dem Tag nichts verschickt.

## Ablauf

```
Zeitplan (werktags 7:00 Uhr, Europe/Berlin)
      │
      ▼
Mails der letzten 14 Tage suchen (Gmail)
  newer_than:14d -category:promotions -category:social -from:me
  → höchstens 40 Mails, Text auf 1.500 Zeichen gekürzt
      │
      ▼
KI-Analyse (AI by Zapier) → strukturierte Ausgabe
  • has_updates: ja | nein
  • summary: pro Arbeitgeber und Stelle
      – Nächster Termin
      – Offen
      – Bisher
      │
      ├─ nein → Ende, keine Mail
      │
      └─ ja  → Übersicht per Gmail an die eigene Adresse
```

## Was daran durchdacht ist

- **Erst filtern, dann zusammenfassen:** Ob eine Mail zu einer Bewerbung gehört, lässt sich nicht über Absender oder Stichwörter festlegen, weil Arbeitgeber unterschiedliche Recruiting-Tools nutzen. Deshalb sortiert die KI nach klaren Regeln aus: Was zählt (Einladungen, Termine, Bitten um Unterlagen, Zu- und Absagen) und was nicht (Jobbenachrichtigungen, Newsletter, Kursbestätigungen, Codes).
- **Kein Erfinden:** Der Prompt verbietet der KI, Informationen zu ergänzen. Anmeldecodes und Passwörter werden nie übernommen.
- **Ehrlich bei Unwissen:** Ob eine Bitte (z. B. ein Fragebogen) schon erledigt ist, steht in keiner Mail. Die KI schreibt dann „bitte prüfen, ob erledigt“, statt zu raten.
- **Feste Antwortstruktur:** Die KI liefert ein Feld `has_updates` mit nur zwei erlaubten Werten. Der Workflow entscheidet damit zuverlässig, ob eine Mail rausgeht.
- **Kein Kreislauf:** Eigene Mails (`-from:me`) werden nicht eingelesen. So landet die Übersicht von gestern nicht in der von heute.
- **Kleine Datenmenge:** Nur Absender, Datum, Betreff, Link und gekürzter Text werden weitergegeben, nicht die kompletten HTML-Mails. Das hält den KI-Schritt schnell und günstig.
- **Nachvollziehbare Schritte:** Jeder Schritt (`find-recent-emails`, `summarize-applications`, `send-summary-email`) wird von Zapier einzeln protokolliert und bei Fehlern wiederholt.

## Ergebnis

Ein Blick in eine einzige Mail am Morgen zeigt den nächsten Termin mit Link, offene Aufgaben und den bisherigen Verlauf jeder Bewerbung. Das Durchsuchen des Postfachs entfällt.

## Status

Live in Zapier, werktags 7:00 Uhr. Vor der Veröffentlichung mit echten Mails getestet: Die Bewerbungs-Mails wurden richtig erkannt, Jobbenachrichtigungen und Kursmails blieben draußen.

Bekannte Grenzen:

- Ob etwas erledigt ist, weiß die KI nicht. Eine erledigte Bitte steht so lange unter „Offen“, bis die Mail älter als 14 Tage ist.
- Termine werden aus den Mails gelesen, nicht aus dem Kalender.
- Mögliche Erweiterung: Termine automatisch in Google Calendar eintragen oder erledigte Punkte über ein Gmail-Label markieren.

## Was ich dabei gelernt habe

- Wie ein Zapier-Workflow als Code aufgebaut ist (`defineDurable`, einzelne `ctx.step`-Schritte)
- Dass man die KI nicht nur zusammenfassen, sondern auch filtern lassen kann, wenn sich eine Regel nicht als Stichwortliste schreiben lässt
- Warum eine strukturierte KI-Ausgabe (ja/nein-Feld) besser ist als freien Text auszuwerten
- Dass man vor dem Veröffentlichen testet: Im ersten Test war das gewählte KI-Modell im Testzeitraum gesperrt. Der Fehler fiel im Entwurf auf, nicht erst im Live-Betrieb.

## Dateien

- [`workflow.ts`](workflow.ts): Quellcode des Zapier-Workflows. Die Empfängeradresse ist ein Platzhalter, und Verbindungs-IDs stehen nicht im Code. Nach dem Übernehmen in Zapier müssen eine eigene Gmail-Verbindung (Alias `gmail_primary`), die eigene Adresse und der Zeitplan-Auslöser eingetragen werden.
