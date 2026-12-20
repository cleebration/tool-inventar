// Auftrag 338: umleitbare QR-Codes für Gegenstände und Orte im zentralen qr-dienst (D1 „qr-dienst“, Binding QR).
// Muster: braumeister/src/worker.js (qrSichern). Code = „iv-<Zufall>“ im Bereich go.cleebration.com, Ziel = bisherige Tool-Adresse
// (…/#/s/<sammlung>/g/<gegenstand> bzw. …?ort=<ort>), im QR-Cockpit änderbar. Gedruckte alte QR (Tool-Adresse) bleiben gültig.
// Angelegt wird erst, wenn ein QR gezeigt/gedruckt wird – nie beim Laden der Liste. Fehlt das Binding oder klappt etwas nicht → null (alter Weg).
export const QR_DOMAIN = "go.cleebration.com", SEITE = "https://inventar.cleebration.com", PRAEFIX = "iv-";
export const KONTO = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const qrAdressen = k => ({ link: `https://${QR_DOMAIN}/${k}`, svg: `https://${QR_DOMAIN}/_qr/${k}.svg`, png: `https://${QR_DOMAIN}/_qr/${k}.png` });
// Notiz nach dem Vertrag des QR-Tools: „inventar: <Titel ≤40> · Konto <uuid>“ → Code gehört dem Besitzer der Sammlung
export const qrNotiz = (titel, konto) => `inventar: ${String(titel ?? "").replace(/\s+/g, " ").trim().slice(0, 40)} · Konto ${String(konto).toLowerCase()}`;
const unserer = notiz => /^inventar\b/i.test(String(notiz || ""));
const ZEICHEN = "abcdefghijklmnopqrstuvwxyz0123456789";
export function neuerSlug() {
  const a = crypto.getRandomValues(new Uint8Array(10));
  return PRAEFIX + Array.from(a, x => ZEICHEN[x % ZEICHEN.length]).join("");
}
export const qrZiel = (art, sid, id) => art === "g" ? `${SEITE}/#/s/${sid}/g/${id}` : `${SEITE}/#/s/${sid}?ort=${id}`;

const BLOCK = 40; // D1: höchstens 100 gebundene Werte je Abfrage
/** items: [{ id, slug (gemerkt oder null), titel, untertitel, ziel, kategorie }] → { id: slug } (nur gelungene). Ohne Konto/Binding → null. */
export async function qrSichern(env, items, konto) {
  if (!env || !env.QR || !konto || !KONTO.test(konto) || !items || !items.length) return null;
  try {
    const bereich = await env.QR.prepare("SELECT id FROM bereich WHERE domain = ?").bind(QR_DOMAIN).first("id");
    if (!bereich) return null;
    const aus = {};
    for (let i = 0; i < items.length; i += BLOCK) Object.assign(aus, await block(env, bereich, items.slice(i, i + BLOCK), konto));
    return aus;
  } catch (e) { console.log("qr-dienst:", e && e.message); return null; }
}

async function block(env, bereich, items, konto) {
  const fertig = {}, offen = items.map(x => ({ ...x, bekannt: !!x.slug, slug: x.slug || neuerSlug() }));
  let todo = offen;
  for (let runde = 0; runde < 4 && todo.length; runde++) {
    const slugs = [...new Set(todo.map(x => x.slug))];
    const { results } = await env.QR.prepare(`SELECT slug, notiz FROM code WHERE bereich = ? AND slug IN (${slugs.map(() => "?").join(",")})`).bind(bereich, ...slugs).all();
    const da = new Map((results || []).map(r => [r.slug, r.notiz]));
    const anlegen = [], neu = [];
    for (const x of todo) {
      if (!da.has(x.slug)) anlegen.push(x);
      else if (x.bekannt && unserer(da.get(x.slug))) fertig[x.id] = x.slug;      // gemerkt und vorhanden: nichts tun
      else { x.slug = neuerSlug(); x.bekannt = false; neu.push(x); }              // fremder Code (oder Zufallstreffer): nie anfassen, neuen Slug
    }
    const stmts = [];
    for (const x of anlegen) {
      const notiz = qrNotiz(x.titel, konto), titel = String(x.codeTitel || x.titel).slice(0, 60);
      stmts.push(env.QR.prepare("INSERT OR IGNORE INTO code (slug, bereich, sammlung, art, titel, untertitel, status, notiz) VALUES (?, ?, NULL, 'einzel', ?, ?, 'aktiv', ?)")
        .bind(x.slug, bereich, titel, String(x.untertitel || "").slice(0, 60), notiz));
      // Ziel nur, wenn der Code wirklich unserer ist (kein Anhängen an fremden Code bei Gleichzeitigkeit) und noch keins da ist
      stmts.push(env.QR.prepare("INSERT INTO ziel (bereich, slug, kategorie, titel, beschreibung, url, reihenfolge, aktiv) SELECT ?, ?, ?, ?, ?, ?, 1, 1 WHERE EXISTS (SELECT 1 FROM code WHERE bereich = ? AND slug = ? AND notiz = ?) AND NOT EXISTS (SELECT 1 FROM ziel WHERE bereich = ? AND slug = ?)")
        .bind(bereich, x.slug, x.kategorie || "Inventar", titel, "Inventar", x.ziel, bereich, x.slug, notiz, bereich, x.slug));
    }
    if (stmts.length) await env.QR.batch(stmts);
    // angelegte prüfen (Gleichzeitigkeit: Slug könnte inzwischen einem anderen gehören)
    if (anlegen.length) {
      const s2 = anlegen.map(x => x.slug);
      const { results: r2 } = await env.QR.prepare(`SELECT slug, notiz FROM code WHERE bereich = ? AND slug IN (${s2.map(() => "?").join(",")})`).bind(bereich, ...s2).all();
      const n2 = new Map((r2 || []).map(r => [r.slug, r.notiz]));
      for (const x of anlegen) {
        if (n2.get(x.slug) === qrNotiz(x.titel, konto)) fertig[x.id] = x.slug;
        else { x.slug = neuerSlug(); x.bekannt = false; neu.push(x); }
      }
    }
    todo = neu;
  }
  return fertig;
}

const inListe = (l, n) => `(${l.slice(0, n).map(() => "?").join(",")})`;
/** Gegenstände/Orte einer Sammlung → { g: {id: link}, o: {id: link} }. Slug wird im Objekt (qr_slug) gemerkt, nie doppelt angelegt.
 *  Leere Antwort heißt: alter Weg (Tool-Adresse im QR). */
export async function qrFuerSammlung(env, s, gids, oids) {
  const aus = { g: {}, o: {} };
  try {
    if (!env.QR || !s || !s.konto_id || !KONTO.test(s.konto_id)) return aus;
    const rows = [];
    for (const [art, tab, ids] of [["g", "gegenstaende", gids], ["o", "orte", oids]])
      for (let i = 0; i < ids.length; i += BLOCK) {
        const teil = ids.slice(i, i + BLOCK);
        const { results } = await env.DB.prepare(`SELECT * FROM ${tab} WHERE sammlung_id = ? AND id IN ${inListe(teil, teil.length)}`).bind(s.id, ...teil).all();
        for (const r of results || []) rows.push({ art, tab, r });
      }
    const nr = g => (s.praefix || "INV") + "-" + String(g.nr).padStart(4, "0");
    const items = rows.map(({ art, r }) => art === "g"
      ? { id: r.id, art, slug: r.qr_slug || null, titel: r.name || nr(r), codeTitel: `${nr(r)} · ${r.name || ""}`.trim(), untertitel: s.name, kategorie: "Gegenstand", ziel: qrZiel("g", s.id, r.id) }
      : { id: r.id, art, slug: r.qr_slug || null, titel: r.name, codeTitel: `Ort ${r.name}`, untertitel: s.name, kategorie: "Ort", ziel: qrZiel("o", s.id, r.id) });
    const slugs = await qrSichern(env, items, s.konto_id);
    if (!slugs) return aus;
    const neu = rows.filter(({ r }) => slugs[r.id] && r.qr_slug !== slugs[r.id]);
    if (neu.length) {
      await env.DB.batch(neu.map(({ tab, r }) => env.DB.prepare(`UPDATE ${tab} SET qr_slug = ?2 WHERE id = ?1 AND (qr_slug IS ?3)`).bind(r.id, slugs[r.id], r.qr_slug ?? null)));
      // Gleichzeitigkeit: gilt, was im Objekt steht (erster Eintrag gewinnt; ein zuvor gemerkter, aber fremder Slug wird ersetzt)
      for (const { art, tab, r } of neu) { const w = await env.DB.prepare(`SELECT qr_slug FROM ${tab} WHERE id = ?1`).bind(r.id).first("qr_slug"); if (w) slugs[r.id] = w; }
    }
    for (const { art, r } of rows) if (slugs[r.id]) aus[art][r.id] = qrAdressen(slugs[r.id]).link;
  } catch (e) { console.log("qr-dienst:", e && e.message); return { g: {}, o: {} }; }
  return aus;
}
