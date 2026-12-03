// Bewerbungsübersicht am Morgen – Zapier-Workflow (Durable Workflow, TypeScript)
//
// Was es tut:  Werktags um 7:00 Uhr (Europe/Berlin) die Mails der letzten 14 Tage lesen,
//              per KI nur die Bewerbungs-Mails herausfiltern und eine Übersicht pro Stelle
//              an die eigene Adresse schicken.
// Auslöser:    Schedule by Zapier → "Every Day", 7:00 AM, keine Wochenenden, Zeitzone Europe/Berlin
//              (wird in Zapier am Workflow eingestellt, nicht im Code).
// Braucht:     Gmail-Verbindung in Zapier (Alias "gmail_primary"), AI by Zapier (ohne eigene Verbindung).
//
// Hinweis: Adresse ist ein Platzhalter. Verbindungs-IDs stehen nicht im Code, sondern in Zapier.

import { defineDurable } from "@zapier/zapier-durable";
import { createZapierSdk } from "@zapier/zapier-sdk";
import { z } from "zod";

const sdk = createZapierSdk();

const GMAIL_APP_KEY = "GoogleMailV2CLIAPI";
const GMAIL_CONNECTION = "gmail_primary";
const AI_APP_KEY = "AICLIAPI";
const RECIPIENT = "deine-adresse@example.com";
const SUMMARY_SUBJECT_PREFIX = "Bewerbungsübersicht";

// Letzte 14 Tage, ohne Werbung/Social und ohne selbst gesendete Mails
// (damit die eigene Übersicht nicht wieder eingelesen wird).
const SEARCH_QUERY = "newer_than:14d -category:promotions -category:social -from:me";
const MAX_EMAILS = 40;
const MAX_BODY_CHARS = 1500;

const InputSchema = z.looseObject({});

const INSTRUCTIONS = `Du bekommst die E-Mails der letzten 14 Tage aus meinem Postfach (JSON-Liste mit Absender, Datum, Betreff, Text, Link).
Erstelle daraus eine kurze deutsche Übersicht NUR zu meinen laufenden Bewerbungen bei Arbeitgebern.

Zählt: Mails von Arbeitgebern oder deren Recruiting-Tools zu einer konkreten Bewerbung (Einladungen, Termine, Kalendereinladungen, Bitten um Unterlagen oder Fragebogen, Zusagen, Absagen).
Zählt NICHT: Jobbenachrichtigungen und Empfehlungen (z. B. LinkedIn), Newsletter, Kurs-/Weiterbildungsbestätigungen, Sicherheits- und Anmeldecodes, Kontohinweise.

Regeln:
- Nichts erfinden. Nur was in den Mails steht. Keine Codes oder Passwörter übernehmen.
- Pro Arbeitgeber und Stelle ein Abschnitt mit drei Teilen: "Nächster Termin" (Datum, Uhrzeit, mit wem, Link zur Teilnahme falls vorhanden), "Offen" (worum gebeten wurde, mit Frist falls genannt), "Bisher" (bereits stattgefundene Schritte).
- Ob ich eine Bitte (z. B. Fragebogen) schon erledigt habe, kannst du nicht wissen: schreibe dann "bitte prüfen, ob erledigt".
- Vergangene Termine (vor dem heutigen Datum) gehören unter "Bisher", nicht unter "Nächster Termin".
- Klartext ohne Markdown, kurze Zeilen mit "- " als Aufzählung. Großgeschriebene Abschnittsüberschriften sind erlaubt.
- Gibt es keine einzige Bewerbungs-Mail, setze has_updates auf "nein" und lasse summary leer. Sonst has_updates = "ja".`;

// Macht aus Gmail-Feldern (Text oder {name, email}) einen lesbaren String.
function str(v: unknown): string {
  if (v == null) return "";
  if (typeof v === "string") return v;
  if (typeof v === "object") {
    const o = v as Record<string, unknown>;
    const name = typeof o.name === "string" ? o.name : "";
    const email = typeof o.email === "string" ? o.email : "";
    if (name || email) return email ? `${name} <${email}>`.trim() : name;
  }
  return String(v);
}

const workflow = defineDurable({
  name: "bewerbungsuebersicht-am-morgen",
  inputSchema: InputSchema,
  run: async (ctx) => {
    const today = await ctx.step("capture-today", async () =>
      new Date().toLocaleDateString("de-DE", {
        timeZone: "Europe/Berlin",
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    );

    // Liest die Mails und gibt nur die nötigen, gekürzten Felder zurück.
    const emails = await ctx.step("find-recent-emails", async () => {
      const found = await sdk.runAction({
        appKey: GMAIL_APP_KEY,
        actionType: "search",
        actionKey: "message",
        connection: GMAIL_CONNECTION,
        inputs: { query: SEARCH_QUERY },
      });
      const records = (Array.isArray(found?.data) ? found.data : []) as Record<string, unknown>[];
      return records.slice(0, MAX_EMAILS).map((r) => ({
        from: str(r.from),
        date: str(r.date),
        subject: str(r.subject),
        link: str(r.message_url),
        text: str(r.body_plain).replace(/\s+/g, " ").slice(0, MAX_BODY_CHARS),
      }));
    });

    if (emails.length === 0) {
      return { sent: false, reason: "no-emails-found", today };
    }

    const ai = await ctx.step("summarize-applications", async () =>
      sdk.runAction({
        appKey: AI_APP_KEY,
        actionType: "write",
        actionKey: "get_completion",
        inputs: {
          model_id: "standard/auto",
          authentication_id: "0",
          instructions: INSTRUCTIONS,
          inputFields: {
            heute: today,
            emails: JSON.stringify(emails),
          },
          includeWorkflowData: false,
          outputFields: [
            { name: "has_updates", type: "category_single", options: ["ja", "nein"], isRequired: true, description: "ja, wenn mindestens eine Bewerbungs-Mail gefunden wurde" },
            { name: "summary", type: "text", isRequired: false, description: "Die Übersicht als Klartext" },
          ],
        },
      }),
    );

    const result = (ai?.data?.[0] ?? {}) as Record<string, unknown>;
    const hasUpdates = ["ja", "true", "yes"].includes(str(result.has_updates).trim().toLowerCase());
    const summary = str(result.summary).trim();

    // Keine Bewerbungs-Mails → an diesem Tag keine Mail verschicken.
    if (!hasUpdates || !summary) {
      return { sent: false, reason: "no-application-emails", today, checked: emails.length };
    }

    const body = `Bewerbungsübersicht – Stand ${today}\n\n${summary}\n\n—\nAutomatisch aus deinem Gmail-Posteingang (letzte 14 Tage) zusammengestellt. Bitte Termine und Fristen in der Original-Mail prüfen.`;

    const sent = await ctx.step("send-summary-email", async () =>
      sdk.runAction({
        appKey: GMAIL_APP_KEY,
        actionType: "write",
        actionKey: "message",
        connection: GMAIL_CONNECTION,
        inputs: {
          to: [RECIPIENT],
          subject: `${SUMMARY_SUBJECT_PREFIX} – ${today}`,
          body,
          body_type: "plain",
        },
      }),
    );

    return { sent: true, today, checked: emails.length, summary, messageId: str((sent?.data?.[0] as Record<string, unknown> | undefined)?.id) };
  },
});

export default workflow;
