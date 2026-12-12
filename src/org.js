// Organisationen für Inventar – Muster QR 379/410 (Auftrag 425, Container-Muster: Sammlung = Einheit).
// Store ist die Quelle für Besitz: GET /api/v1/konto/<id>/sichtbar → {eigen, team:[{schluessel,team,rolle}], teams:[...]}.
// Eine Sammlung in einer Organisation sehen/verwalten die Mitglieder (Orte + Gegenstände); nur der Besitzer löscht sie.
// WICHTIG (Chris, 2026-12-11): KEIN Cache. /sichtbar je Anfrage frisch → sofortiger Entzug. Fehler blockieren nie.
const STORE_ORG = "https://store.cleebration.com";
async function storeOrg(env, pfad) {
  if (!env.STORE_SCHLUESSEL) { const e = new Error("STORE_SCHLUESSEL fehlt"); e.status = 0; throw e; }
  const r = await (env.STORE_FETCH || fetch)((env.STORE_URL || STORE_ORG) + pfad, { headers: { Authorization: "Bearer " + env.STORE_SCHLUESSEL, "Content-Type": "application/json" } });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(j.fehler || "Store " + r.status); e.status = r.status; throw e; }
  return j;
}
export async function orgSichtbar(env, se) {
  const leer = { inhalte: {}, teams: [] };
  if (!se || !env.STORE_SCHLUESSEL) return leer;
  try {
    const j = await storeOrg(env, `/api/v1/konto/${encodeURIComponent(se.konto_id)}/sichtbar`);
    if (j.gesperrt) return leer;
    const anzeige = Object.fromEntries((j.teams || []).map(t => [t.name, t.anzeigename || t.anzeige || t.name]));
    const inhalte = {};
    for (const x of j.team || []) if (x && x.schluessel && x.team) inhalte[x.schluessel] = { name: x.team, anzeige: anzeige[x.team] || x.team, rolle: x.rolle || "mitglied" };
    const teams = (j.teams || []).filter(t => t.art === "organisation" || t.art === undefined).map(t => ({ name: t.name, anzeige: t.anzeigename || t.anzeige || t.name, rolle: t.rolle }));
    return { inhalte, teams };
  } catch (e) { console.error("org sichtbar", e.status, e.message); return leer; }
}
