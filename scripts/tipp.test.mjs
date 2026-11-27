// Baukasten-Baustein „Tipp“ (Auftrag 444): Seite lädt tipp.js, hat einen Platz und zeigt den Tipp ab dem dritten Gegenstand
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const h = readFileSync(new URL("../public/index.html", import.meta.url), "utf8");
const a = readFileSync(new URL("../public/app.js", import.meta.url), "utf8");
assert.match(h, /store\.cleebration\.com\/tipp\.js/);
assert.match(h, /id="tipp-platz"/);
assert.match(a, /"tool", "inventar"/);
assert.match(a, /tipp\("angelegt"\)/);
console.log("tipp ok");
