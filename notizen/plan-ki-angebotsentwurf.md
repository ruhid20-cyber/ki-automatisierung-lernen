# Plan: KI-Angebotsentwurf

Nächstes Portfolio-Projekt, wird im Unterricht gebaut.

> Diesen Plan hat der KI-Assistent Claude nach meinen Vorgaben geschrieben.

## Beispielbetrieb

**Malerbetrieb „Farbwerk Rhein“** (ausgedacht)

Warum ein Malerbetrieb: Die Leistungen sind leicht zu verstehen, meist pro Quadratmeter abgerechnet, und Kunden beschreiben ihr Anliegen oft ungenau („Wohnzimmer streichen, ca. 20 qm“). Genau da hilft die KI beim Herauslesen.

## Preisliste (Beispielwerte, Google Sheet)

| Code | Leistung | Einheit | Preis (netto) |
|---|---|---|---|
| W01 | Wände streichen, weiß | m² | 9,50 € |
| W02 | Wände streichen, Farbton | m² | 12,00 € |
| D01 | Decke streichen | m² | 11,00 € |
| T01 | Raufaser tapezieren inkl. Material | m² | 16,00 € |
| T02 | Alte Tapete entfernen | m² | 6,50 € |
| L01 | Türen lackieren | Stück | 85,00 € |
| A01 | Abdecken und Abkleben | pauschal | 60,00 € |
| F01 | Anfahrt | pauschal | 35,00 € |

Die Preise sind ausgedacht und nur für das Projekt gedacht.

## Grundregel

**Die KI rechnet nicht und erfindet keine Preise.** Sie liest nur heraus, *was* der Kunde will und *wie viel* (z. B. W01, 20 m²). Preise holt Make aus der Tabelle, und gerechnet wird in Make.
Fehlt eine Angabe (z. B. keine Quadratmeter genannt), schreibt die KI das als offene Frage in den Entwurf, statt zu raten.

## Ablauf

1. **Eingang:** Testanfrage per Mail (später: Anschluss an die KI-Triage bei Kategorie „Neuanfrage“)
2. **KI-Analyse:** Kundenname, gewünschte Leistungen als Codes mit Menge, offene Fragen, als JSON
3. **Preise nachschlagen:** Make holt zu jedem Code den Preis aus dem Sheet
4. **Rechnen:** Make berechnet Positionen, Netto, MwSt. und Brutto
5. **Dokument erzeugen:** Google-Docs-Vorlage mit Platzhaltern wird kopiert und befüllt
6. **Benachrichtigung:** Mail an den Betrieb mit Link zum Entwurf und „Bitte prüfen“

## Was ich dabei lerne

- Dokumente aus Vorlagen erzeugen (Google Docs)
- Daten nachschlagen (Google Sheets als kleine Datenbank)
- Mit Listen arbeiten (Iterator und Aggregator in Make)
- Aufgaben klar trennen: Was macht die KI, was macht die Automatisierung?
