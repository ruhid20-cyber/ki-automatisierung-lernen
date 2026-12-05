// Angebotsrechner – kleines Beispielskript für einen Handwerksbetrieb
// Aufruf im Terminal (im Ordner skripte/angebotsrechner): node angebot.js
// Übungsprojekt mit erfundenen Beispieldaten, keine echten Kundendaten.

// ---------------------------------------------------------------
// 1. Einstellungen
// ---------------------------------------------------------------

// Mehrwertsteuersatz: 0.19 bedeutet 19 Prozent.
// Beispiel: 100 € netto × 0.19 = 19 € MwSt.
const MWST_SATZ = 0.19;

// ---------------------------------------------------------------
// 2. Die Positionen des Angebots
// ---------------------------------------------------------------

// Eine Liste (Array) mit drei Positionen. Jede Position ist ein Objekt
// mit drei Angaben: was gemacht wird, wie viel davon und was eine Einheit
// netto (ohne MwSt.) kostet.
const positionen = [
  { bezeichnung: "Wandfliesen verlegen (m²)", menge: 18, einzelpreis: 42.5 },
  { bezeichnung: "Silikonfugen erneuern (lfm)", menge: 12, einzelpreis: 9.8 },
  { bezeichnung: "Anfahrt und Baustelleneinrichtung", menge: 1, einzelpreis: 65.0 },
];

// ---------------------------------------------------------------
// 3. Hilfsmittel für die Ausgabe und das Runden
// ---------------------------------------------------------------

// Formatiert Zahlen als deutsche Euro-Beträge, z. B. 1127.64 -> "1.127,64 €"
const euro = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" });

// Formatiert normale Zahlen deutsch (Komma statt Punkt), z. B. 2.5 -> "2,5"
const zahl = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 2 });

// Rundet auf ganze Cent. Computer rechnen mit Kommazahlen manchmal minimal
// ungenau (z. B. 0.1 + 0.2 ergibt 0.30000000000000004). Deshalb:
// Betrag × 100 (in Cent umrechnen), auf ganze Zahl runden, wieder ÷ 100.
const runden = (betrag) => Math.round(betrag * 100) / 100;

// ---------------------------------------------------------------
// 4. Rechnen
// ---------------------------------------------------------------

// Für jede Position den Gesamtpreis ausrechnen: Menge × Einzelpreis.
// "map" geht die Liste Position für Position durch und baut daraus eine
// neue Liste, in der jede Position zusätzlich eine Nummer und ihren
// Gesamtpreis hat.
// Beispiel Fliesen: 18 m² × 42,50 € = 765,00 €
const zeilen = positionen.map((p, i) => ({
  ...p, // alle bisherigen Angaben der Position übernehmen
  nr: i + 1, // Positionsnummer (der Computer zählt ab 0, wir ab 1)
  gesamt: runden(p.menge * p.einzelpreis),
}));

// Alle Gesamtpreise zusammenzählen.
// "reduce" startet bei 0 und addiert nacheinander jeden Gesamtpreis dazu:
// 0 + 765,00 + 117,60 + 65,00 = 947,60 €
const netto = runden(zeilen.reduce((summe, z) => summe + z.gesamt, 0));

// MwSt. = Nettosumme × 19 %  ->  947,60 € × 0.19 = 180,04 €
const mwst = runden(netto * MWST_SATZ);

// Bruttosumme = Netto + MwSt.  ->  947,60 € + 180,04 € = 1.127,64 €
const brutto = runden(netto + mwst);

// ---------------------------------------------------------------
// 5. Ausgabe als Tabelle in der Konsole
// ---------------------------------------------------------------

// Breite der Tabelle in Zeichen und eine Hilfsfunktion für Trennlinien
const BREITE = 78;
const linie = (zeichen = "-") => zeichen.repeat(BREITE);

// Kopfbereich
console.log(linie("="));
console.log("ANGEBOT".padStart((BREITE + 7) / 2));
console.log(`Datum: ${new Date().toLocaleDateString("de-DE")}`);
console.log(linie("="));

// Spaltenüberschriften. padEnd/padStart füllen mit Leerzeichen auf,
// damit die Spalten sauber untereinander stehen.
console.log(
  "Pos".padEnd(4) +
    "Bezeichnung".padEnd(38) +
    "Menge".padStart(8) +
    "Einzelpreis".padStart(14) +
    "Gesamt".padStart(14)
);
console.log(linie());

// Eine Zeile pro Position
for (const z of zeilen) {
  console.log(
    String(z.nr).padEnd(4) +
      z.bezeichnung.padEnd(38) +
      zahl.format(z.menge).padStart(8) +
      euro.format(z.einzelpreis).padStart(14) +
      euro.format(z.gesamt).padStart(14)
  );
}

// Summenbereich: Text rechtsbündig, Betrag in der letzten Spalte
console.log(linie());
const summenZeile = (text, betrag) =>
  console.log(text.padStart(BREITE - 14) + euro.format(betrag).padStart(14));
summenZeile("Nettosumme:", netto);
summenZeile(`zzgl. ${MWST_SATZ * 100} % MwSt.:`, mwst);
console.log(linie("="));
summenZeile("Bruttosumme:", brutto);
console.log(linie("="));
