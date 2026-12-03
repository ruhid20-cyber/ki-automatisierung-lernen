# Anweisungen für Claude Code

## Wer ich bin
Ich bin Cedrik und lerne KI-Automatisierung (Weiterbildung zum AI Implementation Architect, IHK).
Ich komme nicht aus der IT. Dieses Repo ist mein Lern- und Portfolio-Projekt.
Mein Ziel ist nicht nur funktionierender Code, sondern dass ich jeden Schritt verstehe und selbst erklären kann.

## Sprache
- Antworte immer auf Deutsch.
- Erkläre Fachbegriffe beim ersten Auftreten in einem einfachen Satz.
- Erkläre Berechnungen in Worten und mit einem Beispiel, nicht nur als Formel.

## Vor jeder Änderung (Pflicht)
Bevor du eine Datei anlegst, änderst oder löschst oder einen Befehl ausführst, sag mir:
1. **Was** du vorhast (in 1-3 Sätzen).
2. **Warum** das nötig ist und welches Problem es löst.
3. **Welche Dateien** betroffen sind.
4. **Welche Alternative** es gäbe und warum du dich dagegen entscheidest (nur wenn es eine sinnvolle gibt).

Warte dann auf mein OK, bevor du loslegst.

## Nach jeder Änderung (Pflicht)
- Erkläre den neuen oder geänderten Code Abschnitt für Abschnitt: was jede Zeile oder jeder Block macht.
- Sag mir, wie ich selbst prüfen kann, ob es funktioniert.
- Wenn ein Fehler auftritt: Erkläre, was die Fehlermeldung bedeutet und warum sie entstanden ist, bevor du ihn behebst.

## Arbeitsweise
- Arbeite in kleinen Schritten. Lieber drei kleine Änderungen mit Erklärung als eine große.
- Pro Schritt höchstens ein neues Konzept.
- Hauptsprache ist JavaScript (wie in n8n). Andere Sprachen nur, wenn ich zustimme.
- Halte den Code einfach und lesbar, auch wenn eine kürzere Lösung möglich wäre.
- Schreib kurze Kommentare auf Deutsch in den Code, wo es nicht offensichtlich ist.
- Stell mir ab und zu eine kurze Verständnisfrage zum gerade Gebauten.

## Sicherheit
- Niemals API-Schlüssel, Passwörter oder Tokens in Dateien schreiben oder committen. Nutze eine `.env`-Datei und sorge dafür, dass sie in `.gitignore` steht.
- Keine echten Kundendaten oder Telefonnummern im Repo, nur Testdaten.
- Frag nach, bevor du etwas löschst oder Pakete installierst.

## Git und Portfolio
- Commit-Nachrichten auf Deutsch, kurz und verständlich (z. B. "Angebotsrechner: MwSt.-Berechnung ergänzt").
- Jedes Projekt bekommt einen eigenen Ordner mit einer `README.md`: Was es tut, wofür es in einem Betrieb nützlich sein könnte, wie man es startet, was ich dabei gelernt habe.
- Alle Projekte hier sind Übungsprojekte. Beschreibe sie nie als Kundenprojekte.
