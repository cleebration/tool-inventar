// Auftrag 338: umleitbare QR-Codes (qr-dienst) für Gegenstände und Orte – node:sqlite als gefälschtes D1, ohne Netz, ohne wrangler.
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { qrSichern, qrFuerSammlung, qrNotiz, qrZiel, qrAdressen, neuerSlug } from "../src/qr.js";

let ok = 0; const pruef = async (n, f) => { await f(); ok++; console.log("✓ " + n); };
function d1(sqls) {
  const db = new DatabaseSync(":memory:");
  for (const s of sqls) db.exec(s);
  const stmt = (sql, args = []) => ({
    sql, args,
    bind: (...a) => stmt(sql, a),
    first: async col => { const r = db.prepare(sql).get(...args); return r === undefined ? null : col ? r[col] : { ...r }; },
    all: async () => ({ results: db.prepare(sql).all(...args).map(r => ({ ...r })) }),
    run: async () => { const r = db.prepare(sql).run(...args); return { meta: { changes: Number(r.changes) } }; },
  });
  return { db, prepare: sql => stmt(sql), batch: async l => { for (const s of l) await s.run(); } };
}
const QR_SCHEMA = `
CREATE TABLE bereich (id TEXT PRIMARY KEY, name TEXT NOT NULL, domain TEXT NOT NULL UNIQUE, fallback TEXT NOT NULL);
CREATE TABLE code (slug TEXT NOT NULL, bereich TEXT NOT NULL REFERENCES bereich(id), sammlung TEXT, art TEXT NOT NULL CHECK (art IN ('einzel','sammel')),
  titel TEXT NOT NULL, untertitel TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'entwurf' CHECK (status IN ('entwurf','aktiv','gedruckt','archiviert')),
  notiz TEXT NOT NULL DEFAULT '', PRIMARY KEY (bereich, slug));
CREATE TABLE ziel (id INTEGER PRIMARY KEY AUTOINCREMENT, bereich TEXT NOT NULL, slug TEXT NOT NULL, kategorie TEXT NOT NULL, titel TEXT NOT NULL,
  beschreibung TEXT NOT NULL DEFAULT '', url TEXT NOT NULL, extern TEXT NOT NULL DEFAULT '', gueltig_ab TEXT, gueltig_bis TEXT,
  reihenfolge INTEGER NOT NULL DEFAULT 0, aktiv INTEGER NOT NULL DEFAULT 1, FOREIGN KEY (bereich, slug) REFERENCES code(bereich, slug));
INSERT INTO bereich VALUES ('cleebration', 'cleebration', 'go.cleebration.com', 'https://cleebration.com/');
INSERT INTO code (slug, bereich, art, titel, status, notiz) VALUES ('shirt', 'cleebration', 'einzel', 'T-Shirt', 'gedruckt', 'Spreadshop');`;
const mig = ["0001_kit_sitzungen.sql", "0002_inventar.sql", "0003_reihenfolge_tags.sql", "0004_qr_slug.sql"].map(m => readFileSync(new URL("../migrations/" + m, import.meta.url), "utf8"));

const KONTO = "0F8FAD5B-D9CB-469F-A165-70867728950E";
const S = { id: "s1", konto_id: KONTO.toLowerCase(), name: "Keller", praefix: "INV" };
function welt() {
  const QR = d1([QR_SCHEMA]), DB = d1(mig);
  DB.db.exec(`INSERT INTO sammlungen (id, konto_id, name, slug, link_token, erstellt, geaendert) VALUES ('s1','${S.konto_id}','Keller','keller','t',1,1)`);
  DB.db.exec(`INSERT INTO orte (id, sammlung_id, name) VALUES ('o1','s1','Regal 2')`);
  DB.db.exec(`INSERT INTO gegenstaende (id, sammlung_id, nr, name, erstellt, geaendert) VALUES ('g1','s1',1,'Bohrmaschine',1,1), ('g2','s1',2,'',1,1)`);
  return { QR, DB, env: { QR, DB } };
}

await pruef("Migration 0004 ist rein additiv (nur ADD COLUMN)", () => {
  const t = readFileSync(new URL("../migrations/0004_qr_slug.sql", import.meta.url), "utf8").split("\n").filter(l => l.trim() && !l.startsWith("--"));
  assert.ok(t.length && t.every(l => /^ALTER TABLE \w+ ADD COLUMN qr_slug TEXT;$/.test(l)));
});
await pruef("Notiz nach Vertrag: „inventar: <Titel ≤40> · Konto <uuid klein>“", () => {
  assert.equal(qrNotiz("Bohrmaschine", KONTO), `inventar: Bohrmaschine · Konto ${KONTO.toLowerCase()}`);
  assert.ok(qrNotiz("x".repeat(80), KONTO).startsWith("inventar: " + "x".repeat(40) + " · Konto "));
  assert.match(qrNotiz("a\nb", KONTO), /^inventar: a b · Konto /);
});
await pruef("Slug nur [a-z0-9-] mit Präfix iv-, Adresse go.cleebration.com", () => {
  for (let i = 0; i < 50; i++) assert.match(neuerSlug(), /^iv-[a-z0-9]{10}$/);
  assert.equal(qrAdressen("iv-abc").link, "https://go.cleebration.com/iv-abc");
});
await pruef("Gegenstand: Code + Ziel angelegt, Slug im Objekt gemerkt", async () => {
  const { QR, DB, env } = welt();
  const r = await qrFuerSammlung(env, S, ["g1"], ["o1"]);
  const gl = r.g.g1, ol = r.o.o1;
  assert.match(gl, /^https:\/\/go\.cleebration\.com\/iv-[a-z0-9]{10}$/); assert.match(ol, /^https:\/\/go\.cleebration\.com\/iv-[a-z0-9]{10}$/);
  const c = QR.db.prepare("SELECT * FROM code WHERE slug = ?").get(gl.split("/").pop());
  assert.deepEqual([c.bereich, c.art, c.status, c.sammlung], ["cleebration", "einzel", "aktiv", null]);
  assert.equal(c.notiz, `inventar: Bohrmaschine · Konto ${S.konto_id}`);
  const z = QR.db.prepare("SELECT * FROM ziel WHERE slug = ?").all(c.slug);
  assert.equal(z.length, 1); assert.equal(z[0].url, "https://inventar.cleebration.com/#/s/s1/g/g1"); assert.equal(z[0].aktiv, 1);
  const co = QR.db.prepare("SELECT * FROM code WHERE slug = ?").get(ol.split("/").pop());
  assert.equal(co.notiz, `inventar: Regal 2 · Konto ${S.konto_id}`);
  assert.equal(QR.db.prepare("SELECT url FROM ziel WHERE slug = ?").get(co.slug).url, "https://inventar.cleebration.com/#/s/s1?ort=o1");
  assert.equal(DB.db.prepare("SELECT qr_slug FROM gegenstaende WHERE id='g1'").get().qr_slug, c.slug);
  assert.equal(DB.db.prepare("SELECT qr_slug FROM orte WHERE id='o1'").get().qr_slug, co.slug);
  assert.equal(DB.db.prepare("SELECT qr_slug FROM gegenstaende WHERE id='g2'").get().qr_slug, null); // nicht angefragt → kein Code
});
await pruef("Gegenstand ohne Namen: Titel aus Nummer", async () => {
  const { QR, env } = welt();
  await qrFuerSammlung(env, S, ["g2"], []);
  assert.equal(QR.db.prepare("SELECT notiz FROM code WHERE notiz LIKE 'inventar: INV-0002%'").all().length, 1);
});
await pruef("zweiter Aufruf legt nicht doppelt an, gleicher Link, Umleitung bleibt", async () => {
  const { QR, env } = welt();
  const a = await qrFuerSammlung(env, S, ["g1"], ["o1"]);
  QR.db.prepare("UPDATE ziel SET url = 'https://example.org/neu' WHERE slug = ?").run(a.g.g1.split("/").pop());
  const b = await qrFuerSammlung(env, S, ["g1", "g2"], ["o1"]);
  assert.equal(b.g.g1, a.g.g1); assert.equal(b.o.o1, a.o.o1);
  assert.equal(QR.db.prepare("SELECT COUNT(*) n FROM code WHERE slug LIKE 'iv-%'").get().n, 3);
  assert.equal(QR.db.prepare("SELECT COUNT(*) n FROM ziel WHERE slug LIKE 'iv-%'").get().n, 3);
  assert.equal(QR.db.prepare("SELECT url FROM ziel WHERE slug = ?").get(a.g.g1.split("/").pop()).url, "https://example.org/neu");
});
await pruef("ohne Binding → leer (alter Weg), nichts im Objekt gemerkt", async () => {
  const { DB } = welt();
  assert.deepEqual(await qrFuerSammlung({ DB }, S, ["g1"], ["o1"]), { g: {}, o: {} });
  assert.equal(await qrSichern({ DB }, [{ id: "x" }], KONTO), null);
  assert.equal(DB.db.prepare("SELECT COUNT(*) n FROM gegenstaende WHERE qr_slug IS NOT NULL").get().n, 0);
});
await pruef("ohne gültiges Konto kein Code (alter Weg)", async () => {
  const { QR, env } = welt();
  assert.deepEqual(await qrFuerSammlung(env, { ...S, konto_id: "k_chris" }, ["g1"], []), { g: {}, o: {} });
  assert.equal(QR.db.prepare("SELECT COUNT(*) n FROM code WHERE slug LIKE 'iv-%'").get().n, 0);
});
await pruef("Fehler im QR-Dienst (Tabelle fehlt) wirft nicht, alter Weg", async () => {
  const { DB } = welt();
  assert.deepEqual(await qrFuerSammlung({ DB, QR: d1([]) }, S, ["g1"], []), { g: {}, o: {} });
  const kaputt = { prepare() { throw new Error("D1 kaputt"); } };
  assert.deepEqual(await qrFuerSammlung({ DB, QR: kaputt }, S, ["g1"], []), { g: {}, o: {} });
});
await pruef("fehlende Spalte qr_slug (Migration noch nicht eingespielt) → alter Weg", async () => {
  const QR = d1([QR_SCHEMA]), DB = d1(mig.slice(0, 3));
  DB.db.exec(`INSERT INTO gegenstaende (id, sammlung_id, nr, name, erstellt, geaendert) VALUES ('g1','s1',1,'x',1,1)`);
  assert.deepEqual(await qrFuerSammlung({ DB, QR }, S, ["g1"], []), { g: {}, o: {} });
});
await pruef("fremder Code mit gleichem Slug wird nie angefasst, neuer Slug", async () => {
  const { QR, DB, env } = welt();
  DB.db.exec("UPDATE gegenstaende SET qr_slug = 'shirt' WHERE id = 'g1'"); // gemerkter Slug gehört (jetzt) einem Fremden
  const r = await qrFuerSammlung(env, S, ["g1"], []);
  assert.match(r.g.g1, /\/iv-[a-z0-9]{10}$/);
  const c = QR.db.prepare("SELECT * FROM code WHERE slug = 'shirt'").get();
  assert.deepEqual([c.titel, c.status, c.notiz], ["T-Shirt", "gedruckt", "Spreadshop"]);
  assert.equal(QR.db.prepare("SELECT COUNT(*) n FROM ziel WHERE slug = 'shirt'").get().n, 0);
  assert.equal(QR.db.prepare("SELECT COUNT(*) n FROM code").get().n, 2);
});
await pruef("Zufallstreffer auf fremden Slug: neuer Slug statt Anfassen", async () => {
  const { QR, env } = welt();
  const alt = globalThis.crypto.getRandomValues; let n = 0;
  // erster Versuch liefert „shirt“-ähnlich nicht möglich → fremden Code mit dem ersten erzeugten Slug vorher anlegen
  const items = [{ id: "g1", slug: null, titel: "A", ziel: "https://x/1" }];
  const spaeh = []; const orig = QR.prepare.bind(QR);
  QR.prepare = sql => { const s = orig(sql); if (/FROM code WHERE bereich = \? AND slug IN/.test(sql) && !spaeh.length) { const b = s.bind; s.bind = (...a) => { spaeh.push(a[1]); QR.db.prepare("INSERT INTO code (slug, bereich, art, titel, notiz) VALUES (?, 'cleebration', 'einzel', 'Fremd', 'fremd')").run(a[1]); return b(...a); }; } return s; };
  const r = await qrSichern(env, items, KONTO);
  assert.notEqual(r.g1, spaeh[0]);
  assert.equal(QR.db.prepare("SELECT notiz FROM code WHERE slug = ?").get(spaeh[0]).notiz, "fremd");
  assert.equal(QR.db.prepare("SELECT notiz FROM code WHERE slug = ?").get(r.g1).notiz, qrNotiz("A", KONTO));
});
await pruef("viele Objekte (90) in Blöcken, jeder genau einmal", async () => {
  const { QR, DB, env } = welt();
  for (let i = 3; i < 93; i++) DB.db.exec(`INSERT INTO gegenstaende (id, sammlung_id, nr, name, erstellt, geaendert) VALUES ('x${i}','s1',${i},'Ding ${i}',1,1)`);
  const ids = Array.from({ length: 90 }, (_, i) => "x" + (i + 3));
  const a = await qrFuerSammlung(env, S, ids, []), b = await qrFuerSammlung(env, S, ids, []);
  assert.equal(Object.keys(a.g).length, 90); assert.deepEqual(a, b);
  assert.equal(new Set(Object.values(a.g)).size, 90);
  assert.equal(QR.db.prepare("SELECT COUNT(*) n FROM code WHERE slug LIKE 'iv-%'").get().n, 90);
});
await pruef("Objekt aus anderer Sammlung wird ignoriert", async () => {
  const { QR, env } = welt();
  const r = await qrFuerSammlung(env, { ...S, id: "s9" }, ["g1"], ["o1"]);
  assert.deepEqual(r, { g: {}, o: {} }); assert.equal(QR.db.prepare("SELECT COUNT(*) n FROM code WHERE slug LIKE 'iv-%'").get().n, 0);
});
await pruef("Worker: Route /qr nur über Sammlungs-Zugriff; App ruft sie erst beim Zeigen/Drucken", () => {
  const w = readFileSync(new URL("../src/worker.js", import.meta.url), "utf8"), a = readFileSync(new URL("../public/app.js", import.meta.url), "utf8");
  assert.match(w, /rest === "\/qr" && M === "POST"/); assert.match(w, /qrFuerSammlung\(env, s,/);
  assert.match(a, /"\/sammlungen\/" \+ sid \+ "\/qr"/);
  assert.equal((a.match(/qrLinks\(/g) || []).length, 3); // Definition + Etiketten drucken + QR zeigen – sonst nirgends (nicht beim Laden der Liste)
  assert.match(readFileSync(new URL("../wrangler.jsonc", import.meta.url), "utf8"), /"binding": "QR"[^}]*a8c724ee-ef16-44d9-b71c-f83dc66f12b6/);
  assert.equal(qrZiel("g", "s", "i"), "https://inventar.cleebration.com/#/s/s/g/i");
});
console.log(`\nqr.test: ${ok} ok, 0 Fehler`);
