# Kundenanfragen automatisch erfassen

**Werkzeuge:** Make · Gmail · Google Sheets · Make Data Store

**Gebaut mit:** Unterstützung von ChatGPT. Ich habe das Szenario zusammen mit ChatGPT gebaut, quasi als Unterricht. Den geplanten Ausbau (`blueprint-geplant.json`) hat der KI-Assistent Claude entworfen.

## Problem

Anfragen kommen per E-Mail rein und gehen im Postfach unter. Es gibt keine Übersicht, welche Anfrage neu ist, welche schon bearbeitet wurde und welche noch offen ist.

## Lösung

Jede neue Kundenanfrage wird automatisch in eine Google-Tabelle eingetragen, und der Betrieb bekommt eine Benachrichtigung. Ein Data Store merkt sich, welche Mails schon verarbeitet wurden und in welchem Zustand sie sind.

## Ablauf

```
Neue E-Mail (Gmail, gefiltert nach Betreff)
      │
      ▼
Schon bekannt? (Data Store)
      │
      ├─ nein → Status „neu“ anlegen
      │         → Zeile in Google Sheets (Datum, Betreff, Nachricht, Status, ID)
      │         → Status „benachrichtigung_offen“
      │         → Benachrichtigungs-Mail
      │         → Status „abgeschlossen“
      │
      └─ ja  → Status lesen
                → bei unbekanntem Status: als „Prüfung erforderlich“ markieren
```

## Was daran durchdacht ist

- **Duplikatschutz:** Die Nachrichten-ID dient als Schlüssel. Dieselbe Mail landet nie zweimal in der Tabelle.
- **Status Schritt für Schritt:** Der Status wird nach jedem Schritt aktualisiert. Bricht der Ablauf mittendrin ab, sieht man genau, wo, zum Beispiel: Zeile geschrieben, aber Benachrichtigung noch offen.
- **Fehlerbehandlung:** Schlägt das Schreiben in die Tabelle oder das Versenden der Mail fehl, wird der Vorgang angehalten und zur Nachbearbeitung gespeichert, statt einfach verloren zu gehen.
- **Auffangweg für Unerwartetes:** Ein unbekannter oder fehlender Status wird nicht ignoriert, sondern zur Prüfung markiert.

## Ergebnis

Alle Anfragen stehen an einem Ort, mit Datum und Status. Nichts geht doppelt oder verloren.

## Status

Funktionsfähiger Prototyp, mit Testmails erprobt. Zum Testen reagiert er nur auf Mails mit einem bestimmten Betreff. Für den echten Einsatz würde dieser Filter angepasst. Die Wege für bereits bekannte Anfragen sind teilweise noch Platzhalter (siehe geplanter Ausbau).

## Geplanter Ausbau: Wege für bereits bekannte Anfragen

Kommt eine Mail ein zweites Mal ins Szenario, zeigt ihr Status im Data Store, wie weit sie beim ersten Mal gekommen ist. Bleibt ein Status stehen, ist der Ablauf mittendrin abgebrochen.

| Status | Bedeutung | Geplant |
|---|---|---|
| `neu` | Abbruch vor oder beim Eintrag in Google Sheets | Zur Prüfung markieren (`pruefung_erforderlich`, mit Prüfgrund) und eine Mail „PRÜFUNG NÖTIG – Kundenanfrage hängt fest“ an den Betrieb |
| `benachrichtigung_offen` | Zeile steht in der Tabelle, Benachrichtigung fehlt | Gleiches Muster, Mail „PRÜFUNG NÖTIG – Benachrichtigung fehlt“ |
| `abgeschlossen` | Alles erledigt | Bewusst nichts tun, der Platzhalter bleibt |

Dabei gilt:

- **Nicht automatisch nachholen:** Die abgebrochene Ausführung liegt schon zur Nachbearbeitung in Make. Würde der Ablauf sie zusätzlich selbst nachholen, entstünden doppelte Tabellenzeilen. Deshalb meldet er nur, und ein Mensch entscheidet.
- **Nur einmal melden:** Die Prüf-Mail geht nur raus, wenn die Anfrage noch nicht zur Prüfung markiert ist.

Der Ausbau ist entworfen, aber noch nicht ins Szenario übernommen. Die Wege greifen nur, wenn eine Mail erneut eingelesen wird, etwa nach einem manuellen Neustart des Szenarios. Für den Testbetrieb ist er deshalb nicht dringend. Der entworfene Ausbau liegt fertig in [`blueprint-geplant.json`](blueprint-geplant.json).

## Was ich dabei gelernt habe

- Wie man mit einem Data Store Zustände über mehrere Durchläufe hinweg speichert
- Wie Fehlerbehandlung (Break-Direktive) in Make funktioniert
- Warum man den Status nach jedem Schritt festhält und nicht erst am Ende

## Dateien

- [`blueprint-geplant.json`](blueprint-geplant.json): Export des Make-Szenarios mit dem geplanten Ausbau der Wege für bekannte Anfragen, noch nicht in Make übernommen und nicht getestet. Persönliche Daten, Verbindungen, IDs und die Tabellen-ID sind entfernt. Nach dem Import müssen eigene Verbindungen (Gmail, Google Sheets), ein eigener Data Store, die eigene Tabelle und die Empfängeradresse eingetragen werden.
