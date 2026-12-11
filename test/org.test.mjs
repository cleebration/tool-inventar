// Org-Test (Auftrag 425, Container-Muster): Sammlung in einer Organisation sehen/verwalten (Orte+Gegenstände);
// nur Besitzer löscht; Rechte-Entzug wirkt SOFORT. In-Memory (node:sqlite), ohne wrangler. Start: node test/org.test.mjs
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import worker from "../src/worker.js";

let ok = 0, fehler = 0;
const p = (name, bed, info = "") => { if (bed) ok++; else { fehler++; console.log("FEHLER:", name, "|", info); } };

function d1() {
  const db = new DatabaseSync(":memory:");
  for (const f of ["0001_kit_sitzungen.sql", "0002_inventar.sql", "0003_reihenfolge_tags.sql"]) db.exec(readFileSync(new URL("../migrations/" + f, import.meta.url), "utf8"));
  const stmt = (sql, args = []) => ({
    bind: (...a) => stmt(sql, a),
    first: async col => { const r = db.prepare(sql).get(...args); return r === undefined ? null : col ? r[col] : { ...r }; },
    all: async () => ({ results: db.prepare(sql).all(...args).map(r => ({ ...r })) }),
    run: async () => { const r = db.prepare(sql).run(...args); return { meta: { changes: Number(r.changes) } }; },
  });
  return { prepare: sql => stmt(sql), batch: async l => { const out = []; db.exec("BEGIN"); try { for (const x of l) out.push(await x.run()); db.exec("COMMIT"); } catch (e) { db.exec("ROLLBACK"); throw e; } return out; } };
}
const KONTEN = {
  chris: { konto_id: "k_chris", email: "chris@cleebration.com", name: "chris", rollen: [{ bereich: "alle", rolle: "inhaber" }], freischaltungen: { plus: true } },
  renate: { konto_id: "k_renate", email: "renate@x.at", name: "Renate", rollen: [], freischaltungen: { plus: true } },
};
const WERTE = { sammlungen_frei: 3, gegenstaende_frei: 250, fotos_frei: 5, fotos_plus: 20 };
const ORG = {};
const storeFetch = async (u, o) => {
  const url = new URL(u), b = o.body ? JSON.parse(o.body) : null;
  const send = (j, st = 200) => new Response(JSON.stringify(j), { status: st, headers: { "Content-Type": "application/json" } });
  if (url.pathname === "/api/v1/anmeldung/einloesen") return send({ ...KONTEN[b.code], werte: WERTE });
  const fr = url.pathname.match(/^\/api\/v1\/konto\/([^/]+)\/freischaltungen$/);
  if (fr) { const k = Object.values(KONTEN).find(x => x.konto_id === fr[1]); return send({ name: k.name, freischaltungen: k.freischaltungen, werte: WERTE }); }
  if (url.pathname === "/api/v1/produkt/werte") return send({ werte: WERTE });
  const si = url.pathname.match(/^\/api\/v1\/konto\/([^/]+)\/sichtbar$/);
  if (si) { const x = ORG[si[1]] || {}; return send({ konto_id: si[1], gesperrt: false, eigen: x.eigen || [], team: x.team || [], teams: x.teams || [] }); }
  if (/\/inhalte$/.test(url.pathname) || url.pathname === "/api/v1/ereignis" || url.pathname === "/api/v1/meldung") return send({ ok: true });
  if (url.pathname === "/api/v1/gesperrt") return send({ schluessel: [] });
  if (url.pathname === "/api/v1/geloeschte-konten") return send({ konten: [], bis: 0 });
  return send({ fehler: "unbekannt" }, 404);
};
const env = { DB: d1(), STORE_SCHLUESSEL: "test_schluessel_1234567890", STORE_FETCH: storeFetch, MEDIEN: { put: async () => {}, get: async () => null, delete: async () => {} },
  ASSETS: { fetch: async r => new Response("<html>" + new URL(r.url).pathname + "</html>", { headers: { "Content-Type": "text/html" } }) } };
const O = "https://inventar.cleebration.com", cookies = {}, warte = [], ctx = { waitUntil: x => warte.push(x) };
const fertig = async () => { while (warte.length) await warte.shift(); };
async function req(pfad, { method = "GET", body, wer } = {}) {
  const h = new Headers();
  if (wer && cookies[wer]) h.set("Cookie", cookies[wer]);
  if (method !== "GET") h.set("Origin", O);
  if (body !== undefined) h.set("Content-Type", "application/json");
  const r = await worker.fetch(new Request(O + pfad, { method, headers: h, body: body !== undefined ? JSON.stringify(body) : undefined, redirect: "manual" }), env, ctx);
  await fertig();
  const typ = r.headers.get("Content-Type") || "";
  return { status: r.status, j: typ.includes("json") ? await r.json() : null };
}
async function anmelden(wer) {
  const a = await worker.fetch(new Request(O + "/anmelden?zurueck=/"), env, ctx);
  const st = a.headers.get("Set-Cookie").match(/cleeb_inventar_state=([^;]+)/)[1];
  const state = decodeURIComponent(st).split("|")[0];
  const z = await worker.fetch(new Request(O + `/anmelden/zurueck?code=${wer}&state=${state}`, { headers: { Cookie: "cleeb_inventar_state=" + st } }), env, ctx);
  const sid = [...z.headers.entries()].filter(([k]) => k === "set-cookie").map(([, v]) => v).join(",").match(/cleeb_inventar=([^;]+)/)[1];
  cookies[wer] = "cleeb_inventar=" + sid;
}
const start = async wer => ((await req("/api/start", { wer })).j.sammlungen || []);

(async () => {
  await anmelden("chris"); await anmelden("renate");
  let r = await req("/api/sammlungen", { method: "POST", wer: "chris", body: { name: "LKO", vorlage: "frei" } });
  p("Sammlung anlegen", r.status === 201, JSON.stringify(r.j));
  const S = r.j.id;
  p("Gegenstand anlegen (Inhaber)", (await req("/api/sammlungen/" + S + "/gegenstaende", { method: "POST", wer: "chris", body: { name: "Pauke" } })).status === 201);

  // 1 ohne Org
  p("ohne Org: Zugriff 404", (await req("/api/sammlungen/" + S, { wer: "renate" })).status === 404);
  p("ohne Org: nicht in Liste", !(await start("renate")).some(x => x.id === S));

  // 2 Org
  ORG.k_renate = { teams: [{ name: "lko", anzeigename: "LKO", art: "organisation", rolle: "mitglied" }], team: [{ schluessel: S, team: "lko", rolle: "mitglied" }] };
  r = await req("/api/sammlungen/" + S, { wer: "renate" });
  p("mit Org: Zugriff 200", r.status === 200);
  const inL = (await start("renate")).find(x => x.id === S);
  p("mit Org: Liste org/von", !!inL && inL.rolle === "org" && inL.von === "LKO", JSON.stringify(inL));

  // 3 verwalten
  p("org darf Gegenstand anlegen", (await req("/api/sammlungen/" + S + "/gegenstaende", { method: "POST", wer: "renate", body: { name: "Geige" } })).status === 201);
  p("org darf umbenennen (PATCH)", (await req("/api/sammlungen/" + S, { method: "PATCH", wer: "renate", body: { name: "LKO 2026" } })).status === 200);

  // 4 löschen nur Besitzer
  p("org darf NICHT löschen (403)", (await req("/api/sammlungen/" + S, { method: "DELETE", wer: "renate" })).status === 403);

  // 5 Entzug
  ORG.k_renate = { teams: [], team: [] };
  p("Entzug: Zugriff 404", (await req("/api/sammlungen/" + S, { wer: "renate" })).status === 404);
  p("Entzug: nicht in Liste", !(await start("renate")).some(x => x.id === S));

  // 6 Besitzer
  p("Besitzer: in Liste", (await start("chris")).some(x => x.id === S));

  console.log(`\norg.test: ${ok} ok, ${fehler} Fehler`);
  process.exit(fehler ? 1 : 0);
})();
