# KI-Automatisierung – mein Lern- und Projektportfolio

Hallo, ich bin **Cedrik Jammu** aus Duisburg, angehender **AI Implementation Architect (IHK)**.

In diesem Repository dokumentiere ich, wie ich mir KI-Automatisierung erarbeite: welche Werkzeuge ich nutze, welche Abläufe ich automatisiere und was ich dabei lerne. Alle Projekte sind Übungsprojekte, keine Kundenprojekte.

Ich baue die Projekte zusammen mit KI-Assistenten wie Claude. Ich lege die Anforderungen und Regeln fest, treffe die Entscheidungen, prüfe und teste die Ergebnisse. Einen Großteil der Bauarbeit übernimmt der Assistent nach meinen Vorgaben. Bei jedem Projekt steht dabei, wie es entstanden ist.

## Worum es geht

Viele kleine Unternehmen verlieren jeden Tag Zeit mit Aufgaben, die sich wiederholen: E-Mails sortieren, Daten von A nach B kopieren, Anfragen beantworten, Termine abstimmen.
Mein Ziel ist es, solche Abläufe mit KI und Automatisierungswerkzeugen zu vereinfachen, damit Menschen sich auf die Arbeit konzentrieren können, die wirklich zählt.

Mein Grundsatz dabei: **Die KI schlägt vor, der Mensch entscheidet.** Nichts Wichtiges geht ohne Freigabe raus, und Datenschutz (DSGVO) sowie der EU AI Act sind von Anfang an mitgedacht.

## Projekte

| Projekt | Was es macht | Werkzeuge | Stand |
|---|---|---|---|
| [Bewerbungsassistent](automationen/bewerbungsassistent/) | Holt jede Woche neue Stellen aus der Jobbörse der Bundesagentur für Arbeit, lässt sie von einer KI nach festen Teilnoten bewerten (n8n rechnet die Summe), speichert passende Stellen in einer Tabelle und bereitet für sehr passende ein Anschreiben als Gmail-Entwurf vor. Nichts wird automatisch verschickt | n8n, REST-API, Claude Haiku, Google Workspace | läuft wöchentlich, mit Claude gebaut |
| [KI-E-Mail-Triage](automationen/ki-email-triage/) | KI ordnet eingehende Mails nach Kategorie und Dringlichkeit ein; Notfälle fallen sofort auf, heikle Fälle gehen an einen Menschen | Make, Gmail, OpenAI | umgesetzt |
| [Kundenanfragen erfassen](automationen/kundenanfragen-erfassung/) | Neue Anfragen landen automatisch in einer Tabelle, mit Duplikatschutz, Status und Fehlerbehandlung | Make, Gmail, Google Sheets | umgesetzt |
| [Bewerbungsübersicht am Morgen](automationen/bewerbungsuebersicht/) | Werktags um 7 Uhr filtert eine KI die Bewerbungs-Mails heraus und schickt eine Übersicht mit nächsten Terminen und offenen Punkten | Zapier, Gmail, AI by Zapier | umgesetzt |
| [Angebotsrechner](skripte/angebotsrechner/) | Rechenkern für Handwerker-Angebote: Positionen, Netto, 19 % MwSt., Brutto | JavaScript (Node.js) | umgesetzt, Grundlage für den KI-Angebotsentwurf |

Jedes Projekt ist nach dem Schema **Problem → Lösung → Ergebnis** beschrieben.

## Werkzeuge, mit denen ich arbeite

| Bereich | Werkzeuge |
|---|---|
| Automatisierung | n8n, Make, Zapier |
| KI-Modelle und Assistenten | Claude, ChatGPT |
| Schnittstellen | REST-APIs, Webhooks |
| Daten | Google Sheets, Make Data Stores |
| Versionierung und Dokumentation | Git, GitHub |
| Entwicklungsumgebung | VS Code, Claude Code |

## Aufbau dieses Repositorys

| Ordner | Inhalt |
|---|---|
| [`automationen/`](automationen/) | Fertige Automationen mit Beschreibung: welches Problem, welche Lösung, welches Ergebnis |
| [`prompts/`](prompts/) | Erprobte Prompts für wiederkehrende Aufgaben, mit Beispielen |
| [`skripte/`](skripte/) | Kleine Skripte, z. B. in JavaScript |
| [`notizen/`](notizen/) | Was ich gelernt habe, in meinen eigenen Worten, und Pläne für neue Projekte |

## Mein Hintergrund

Ich komme nicht aus der IT, sondern war rund sechs Jahre bei der Bundeswehr, zuletzt in der Stabsarbeit. Mitgenommen habe ich: Abläufe planen und in Schritte zerlegen, Aufgaben zuverlässig zu Ende bringen und ruhig bleiben, wenn etwas nicht auf Anhieb funktioniert.

Seit ich verstanden habe, dass KI nicht nur zum Konsumieren da ist, sondern ein Werkzeug, mit dem man echte Arbeit erledigen kann, lerne ich gezielt, sie praktisch einzusetzen. Ich lerne am besten, indem ich Dinge ausprobiere, verstehe, warum sie funktionieren, und das Ergebnis festhalte. Dieses Repository ist der Beweis dafür.

**Kontakt:** [LinkedIn](https://www.linkedin.com/in/cedrikjammu)

---

*Dieses Repository wird laufend erweitert.*
