# Kundenanfragen automatisch erfassen

**Werkzeuge:** Make · Gmail · Google Sheets · Make Data Store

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

Funktionsfähiger Prototyp, mit Testmails erprobt. Zum Testen reagiert er nur auf Mails mit einem bestimmten Betreff. Für den echten Einsatz würde dieser Filter angepasst. Die Wege für bereits bekannte Anfragen sind teilweise noch Platzhalter und werden ausgebaut.

## Was ich dabei gelernt habe

- Wie man mit einem Data Store Zustände über mehrere Durchläufe hinweg speichert
- Wie Fehlerbehandlung (Break-Direktive) in Make funktioniert
- Warum man den Status nach jedem Schritt festhält und nicht erst am Ende
