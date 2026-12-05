# Angebotsrechner

Kleines Node.js-Skript, das ein Beispielangebot eines Handwerksbetriebs in der Konsole ausgibt.

> Übungsprojekt mit erfundenen Beispieldaten, kein Kundenprojekt.

## Was es macht

- Enthält 3 Beispiel-Positionen (Bezeichnung, Menge, Einzelpreis netto)
- Berechnet je Position den Gesamtpreis
- Berechnet Nettosumme, 19 % MwSt. und Bruttosumme (auf Cent gerundet)
- Gibt alles als übersichtliche Tabelle mit deutschem Euro-Format aus

## Wofür das in einem Betrieb nützlich ist

Handwerksbetriebe schreiben viele Angebote nach dem gleichen Muster: Positionen auflisten, Menge mal Preis rechnen, Summen und MwSt. ausweisen. Von Hand kostet das Zeit, und Rechenfehler fallen oft erst beim Kunden auf.

Dieses Skript ist der Rechenkern dafür. Im nächsten Schritt soll daraus ein **KI-Angebotsentwurf** werden: Die Preise kommen aus einer Preisliste in Google Sheets, eine KI formuliert den Angebotstext, und das fertige Angebot landet als Entwurf in Google Docs, damit der Betrieb es vor dem Versand prüfen kann.

## Voraussetzungen

- [Node.js](https://nodejs.org/) (LTS-Version), z. B. installiert mit:

  ```powershell
  winget install --id OpenJS.NodeJS.LTS -e
  ```

Es werden keine weiteren Pakete benötigt.

## Ausführen

Im Ordner `skripte/angebotsrechner`:

```powershell
node angebot.js
```

## Beispielausgabe

```
==============================================================================
                                   ANGEBOT
Datum: 5.12.2026
==============================================================================
Pos Bezeichnung                              Menge   Einzelpreis        Gesamt
------------------------------------------------------------------------------
1   Wandfliesen verlegen (m²)                   18       42,50 €      765,00 €
2   Silikonfugen erneuern (lfm)                 12        9,80 €      117,60 €
3   Anfahrt und Baustelleneinrichtung            1       65,00 €       65,00 €
------------------------------------------------------------------------------
                                                     Nettosumme:      947,60 €
                                               zzgl. 19 % MwSt.:      180,04 €
==============================================================================
                                                    Bruttosumme:    1.127,64 €
==============================================================================
```

## Anpassen

- **Positionen:** Array `positionen` oben in `angebot.js` bearbeiten.
- **MwSt.-Satz:** Konstante `MWST_SATZ` ändern (z. B. `0.07` für den ermäßigten Satz).

## Was ich dabei gelernt habe

- Node.js installieren und ein JavaScript-Skript im Terminal mit `node` ausführen
- Daten als Liste von Objekten speichern (Bezeichnung, Menge, Preis)
- Mit `map` jede Position durchrechnen und mit `reduce` Beträge aufsummieren
- Warum man bei Geldbeträgen auf Cent runden muss (Computer rechnen mit Kommazahlen nicht immer exakt)
- Zahlen mit `Intl.NumberFormat` im deutschen Euro-Format ausgeben
