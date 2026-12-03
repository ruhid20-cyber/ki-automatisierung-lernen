# KI-E-Mail-Triage mit menschlicher Prüfung

**Werkzeuge:** Make · Gmail · OpenAI (gpt-5-nano) · Make Data Store

## Problem

Kleine Betriebe, zum Beispiel aus dem Handwerk, bekommen täglich viele E-Mails. Darunter sind echte Notfälle (Wasserschaden, Stromausfall), Beschwerden, neue Aufträge und Belangloses. Wer alles der Reihe nach liest, übersieht leicht den einen Notfall, der sofort Aufmerksamkeit braucht.

## Lösung

Jede neue E-Mail wird automatisch von einer KI gelesen und eingeordnet. Je nach Ergebnis landet sie auf einem von drei Wegen. Wenn die KI unsicher ist oder es heikel wird (Geld, Gefahr, ausdrücklicher Wunsch nach persönlicher Bearbeitung), **entscheidet ein Mensch**, nicht die KI.

## Ablauf

```
Neue E-Mail (Gmail)
      │
      ▼
Schon verarbeitet? (Data Store) ──ja──► Status prüfen → bei Fehler: Hinweis-Mail
      │ nein
      ▼
KI-Analyse (OpenAI) → JSON
  • Kategorie: Notfall | Beschwerde | Neuanfrage | Sonstiges
  • Dringlichkeit: Hoch | Mittel | Niedrig
  • Zusammenfassung
  • Menschliche Prüfung nötig: ja/nein
      │
      ▼
Router
  ├─ 🚨 Notfall / hohe Dringlichkeit  → Dringend-Mail an den Betrieb
  ├─ 📩 Normale Anfrage               → Übersichts-Mail
  └─ 👤 Menschliche Prüfung nötig     → Prüf-Mail mit Absender und Zusammenfassung
      │
      ▼
Status im Data Store aktualisieren (abgeschlossen / pruefung_offen)
```

## Was daran durchdacht ist

- **Mensch bleibt in der Verantwortung:** Die KI darf vorsortieren, aber bei Unsicherheit, Zahlungsfragen oder möglicher Gefahr muss ein Mensch prüfen. Die Regeln dafür stehen fest im Prompt.
- **Feste Antwortstruktur:** Die KI muss reines JSON mit erlaubten Werten liefern. Dadurch kann Make die Antwort zuverlässig weiterverarbeiten, ohne dass freier Text den Ablauf durcheinanderbringt.
- **Kein Erfinden:** Der Prompt verbietet der KI ausdrücklich, Informationen zu ergänzen, die nicht in der Mail stehen.
- **Duplikatschutz:** Jede Mail wird über ihre Nachrichten-ID im Data Store vermerkt. So wird keine Mail doppelt bearbeitet, auch wenn das Szenario mehrfach läuft.
- **Statusverfolgung:** Jede Mail hat einen Status (`in_bearbeitung`, `pruefung_offen`, `abgeschlossen`, `fehler`). So lässt sich jederzeit nachvollziehen, wo sie steht.
- **Eindeutige Wege:** Die drei Router-Wege schließen sich gegenseitig aus. Eine Mail löst also genau eine Benachrichtigung aus, nicht mehrere.

## Ergebnis

Notfälle fallen sofort auf. Routine-Anfragen kommen schon vorsortiert und zusammengefasst an, und heikle Fälle gehen garantiert über den Tisch eines Menschen.

## Status

Funktionsfähiger Prototyp, mit Testmails erprobt. Für den Einsatz bei einem echten Betrieb würden noch dazukommen: Benachrichtigung direkt an die zuständige Person statt an eine Sammeladresse sowie eine Übersichtstabelle aller Anfragen.

## Was ich dabei gelernt habe

- Wie man einen Prompt schreibt, dessen Antwort eine Maschine weiterverarbeiten kann, nicht nur ein Mensch
- Wie Router und Filter in Make arbeiten und warum Filter sich nicht überschneiden sollten
- Warum Duplikatschutz bei E-Mail-Automationen Pflicht ist
- Dass gute Automatisierung nicht „alles der KI überlassen“ heißt, sondern klar festlegt, wo der Mensch entscheidet

## Dateien

- [`blueprint.json`](blueprint.json): Export des Make-Szenarios. Persönliche Daten, Verbindungen und IDs sind entfernt. Nach dem Import müssen eigene Verbindungen (Gmail, OpenAI), ein eigener Data Store und die Empfängeradresse eingetragen werden.
