/* Tool Inventar · Browser-App (eine Seite, Routen im Hash)
 * #/                      Sammlungen
 * #/s/<id>[?ort=<ort>]    Sammlung (Kacheln/Liste, Suche, Filter)
 * #/s/<id>/g/<id>         Gegenstand bearbeiten (speichert automatisch)
 * Tool-Grundsätze: Leiste oben mit Werkzeugen als Kind-Elementen, automatisch speichern, X + Klick daneben schließt, DE/EN.
 */
(function () {
  "use strict";
  var L = (document.documentElement.lang || "de").slice(0, 2) === "en" ? "en" : "de";
  var T = {
    de: {
      sammlungen: "Deine Sammlungen", neueSammlung: "Neue Sammlung", gegenstaende: "Gegenstände", vorlageWaehlen: "Wofür ist die Sammlung?",
      name: "Name", kategorie: "Kategorie", ort: "Ort", menge: "Menge", status: "Status", notizen: "Notizen", ohneOrt: "– ohne Ort –",
      st: { vorhanden: "vorhanden", verliehen: "verliehen", verkauft: "verkauft", weg: "weg" },
      fotoAufnehmen: "Foto aufnehmen", fotoWaehlen: "Fotos wählen", titelbild: "Titelbild", fotoLoeschen: "Foto entfernen",
      loeschen: "Löschen", gegenstandLoeschen: "Gegenstand löschen?", gespeichert: "gespeichert ✓", fehler: "Nicht gespeichert – bitte nochmal",
      leer: "Noch nichts drin. Tippe auf ＋ und mach ein Foto.", nichtsGefunden: "Nichts gefunden.", alle: "Alle", neu: "Neu",
      orte: "Orte", ortNeu: "Ort hinzufügen", darunter: "darunter", ortLoeschen: "Ort entfernen? Gegenstände und Unter-Orte rücken eine Ebene hoch.", liegtIn: "liegt in",
      teilen: "Teilen", privat: "Privat", privatTxt: "Nur du", link: "Mit Link", linkTxt: "Wer den Link hat", oeffentlich: "Öffentlich", oeffentlichTxt: "Alle, auch Suchmaschinen",
      kopieren: "Link kopieren", kopiert: "Kopiert ✓", neuerLink: "Neuen Link erzeugen (alter gilt nicht mehr)", adresse: "Adresse", ansehen: "Ansehen",
      teilenHinweis: "Werte, Kaufpreise, Notizen, Seriennummern und genaue Orte bleiben immer privat – außer du schaltest ein Feld ausdrücklich öffentlich.",
      daten: "Import / Export", export: "Als CSV herunterladen", import: "Datei übernehmen (CSV, Excel)", importStart: "Übernehmen",
      spalte: "Spalte", ziel: "wird zu", ignorieren: "– nicht übernehmen –", neuesFeld: "＋ neues Feld", zeilen: "Zeilen", importiert: "übernommen",
      einstellungen: "Sammlung einstellen", vorlage: "Vorlage", praefix: "Nummern-Kürzel", felder: "Felder", feldNeu: "Feld hinzufügen",
      an: "an", oeff: "öffentlich", typ: { text: "Text", lang: "Langtext", zahl: "Zahl", datum: "Datum", janein: "Ja/Nein" },
      sammlungLoeschen: "Sammlung löschen", loeschenFrage: "Zum Löschen den Namen der Sammlung eintippen:", ja: "ja", nein: "nein",
      grenze: { sammlungen: "Mehr Sammlungen gibt es mit Inventar Plus.", gegenstaende: "Mehr Gegenstände gibt es mit Inventar Plus.", fotos: "Mehr Fotos je Gegenstand gibt es mit Inventar Plus." },
      zumStore: "Im Store ansehen", qr: "QR-Code", qrOrt: "QR für diesen Ort – aufkleben, scannen, Inhalt sehen", qrDing: "QR für diesen Gegenstand", etiketten: "Etiketten drucken", etikettenOrt: "Etikett für diesen Ort drucken (Tool Etiketten)", etikettenMax: "Es werden die ersten %n übergeben.",
      inOrt: "Inhalt von", ansicht: "Kacheln / Liste", namePlatz: "Wie heißt der Gegenstand?", eigene: "eigene", ortNeuPlatz: "z. B. Wohnzimmer", anlegen: "Anlegen", details: "Details", wertBelege: "Wert, Kauf & Versicherung", fotoHier: "Foto hinzufügen", wert: "Gesamt-Schätzwert", laedt: "Lädt …", foto: "Foto", fotoLaedt: "Foto wird hochgeladen …",
      tags: "Tags", tagNeu: "＋ Tag", tagsVerwalten: "Tags der Sammlung", tagWegFrage: "Tag „%s“ löschen? Er verschwindet auch bei allen Gegenständen.", ziehen: "Ziehen zum Verschieben",
      sammlungWegFrage: "Sammlung „%s“ löschen?", sammlungWegMit: "Sie enthält %n Gegenstände mit allen Fotos. Zum Bestätigen den Namen eintippen:", endgueltig: "Endgültig löschen", abbrechen: "Abbrechen",
      dingWegFrage: "„%s“ löschen? Fotos werden mitgelöscht.", vor: "Nächstes Foto", zurueckFoto: "Voriges Foto", vergroessern: "Groß ansehen",
    },
    en: {
      sammlungen: "Your collections", neueSammlung: "New collection", gegenstaende: "items", vorlageWaehlen: "What is the collection for?",
      name: "Name", kategorie: "Category", ort: "Place", menge: "Quantity", status: "Status", notizen: "Notes", ohneOrt: "– no place –",
      st: { vorhanden: "here", verliehen: "lent out", verkauft: "sold", weg: "gone" },
      fotoAufnehmen: "Take photo", fotoWaehlen: "Choose photos", titelbild: "Cover", fotoLoeschen: "Remove photo",
      loeschen: "Delete", gegenstandLoeschen: "Delete this item?", gespeichert: "saved ✓", fehler: "Not saved – please try again",
      leer: "Nothing here yet. Tap ＋ and take a photo.", nichtsGefunden: "Nothing found.", alle: "All", neu: "New",
      orte: "Places", ortNeu: "Add place", darunter: "inside", ortLoeschen: "Remove place? Items and sub-places move up one level.", liegtIn: "inside",
      teilen: "Share", privat: "Private", privatTxt: "Only you", link: "With link", linkTxt: "Anyone with the link", oeffentlich: "Public", oeffentlichTxt: "Everyone, incl. search engines",
      kopieren: "Copy link", kopiert: "Copied ✓", neuerLink: "Create new link (old one stops working)", adresse: "Address", ansehen: "View",
      teilenHinweis: "Values, prices, notes, serial numbers and exact places always stay private – unless you explicitly make a field public.",
      daten: "Import / Export", export: "Download as CSV", import: "Import file (CSV, Excel)", importStart: "Import",
      spalte: "Column", ziel: "becomes", ignorieren: "– skip –", neuesFeld: "＋ new field", zeilen: "rows", importiert: "imported",
      einstellungen: "Collection settings", vorlage: "Template", praefix: "Number prefix", felder: "Fields", feldNeu: "Add field",
      an: "on", oeff: "public", typ: { text: "Text", lang: "Long text", zahl: "Number", datum: "Date", janein: "Yes/No" },
      sammlungLoeschen: "Delete collection", loeschenFrage: "Type the collection's name to delete it:", ja: "yes", nein: "no",
      grenze: { sammlungen: "More collections with Inventory Plus.", gegenstaende: "More items with Inventory Plus.", fotos: "More photos per item with Inventory Plus." },
      zumStore: "See in store", qr: "QR code", qrOrt: "QR for this place – stick it on, scan, see contents", qrDing: "QR for this item", etiketten: "Print labels", etikettenOrt: "Print a label for this place (Labels tool)", etikettenMax: "Only the first %n are handed over.",
      inOrt: "Contents of", ansicht: "Grid / list", namePlatz: "What is it called?", eigene: "custom", ortNeuPlatz: "e.g. Living room", anlegen: "Add", details: "Details", wertBelege: "Value, purchase & insurance", fotoHier: "Add photo", wert: "Total estimate", laedt: "Loading …", foto: "Photo", fotoLaedt: "Uploading photo …",
      tags: "Tags", tagNeu: "＋ Tag", tagsVerwalten: "Collection tags", tagWegFrage: "Delete tag “%s”? It is removed from all items too.", ziehen: "Drag to move",
      sammlungWegFrage: "Delete collection “%s”?", sammlungWegMit: "It contains %n items with all photos. Type the name to confirm:", endgueltig: "Delete for good", abbrechen: "Cancel",
      dingWegFrage: "Delete “%s”? Its photos are deleted too.", vor: "Next photo", zurueckFoto: "Previous photo", vergroessern: "View large",
    },
  }[L];

  var ICON = {
    liste: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/></svg>',
    kacheln: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg>',
  };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var app = $("#app"), leiste = $("cleebration-leiste");
  var W = { suche: $("#w-suche"), neu: $("#w-neu"), orte: $("#w-orte"), teilen: $("#w-teilen"), sammlung: $("#w-sammlung") };
  var S = { start: null, akt: null, ansicht: "kacheln", filter: { t: [], o: "", s: "" } };
  // Gegenstände immer als Kacheln wie die Sammlungen (Wunsch Chris 2026-11-04) – keine Listenansicht mehr
  // Titel der Werkzeuge in der Sprache der Seite
  W.suche.title = W.suche.placeholder = L === "en" ? "Search" : "Suchen"; W.neu.title = T.neu; W.orte.title = T.orte; W.teilen.title = T.teilen; W.sammlung.title = T.einstellungen;
  if (L === "en") $("cleebration-fuss").setAttribute("eigen", "Create your own inventory for free");

  /* ---------- Server ---------- */
  function api(pfad, opt) {
    opt = opt || {};
    var h = opt.body && !(opt.body instanceof Blob) ? { "Content-Type": "application/json" } : opt.typ ? { "Content-Type": opt.typ } : {};
    return fetch("/api" + pfad, { method: opt.method || "GET", headers: h, credentials: "same-origin",
      body: opt.body instanceof Blob ? opt.body : opt.body ? JSON.stringify(opt.body) : undefined })
      .then(function (r) {
        if (r.status === 401) { location.href = "/anmelden?zurueck=" + encodeURIComponent("/" + location.hash); throw new Error("401"); }
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (r.status === 402) { grenzeZeigen(j.grenze); var e = new Error("grenze"); e.grenze = true; throw e; }
          if (!r.ok) throw new Error(j.fehler || r.status);
          return j;
        });
      });
  }
  // Tipp (Baukasten, Auftrag 444): ab dem dritten Gegenstand einmal den cleebration-Tipp zeigen
  function tipp(anlass) {
    if (!window.customElements || !customElements.get("cleebration-tipp")) return;
    var p = document.getElementById("tipp-platz"); if (!p || p.firstChild) return;
    var t = document.createElement("cleebration-tipp"); t.setAttribute("tool", "inventar"); t.setAttribute("anlass", anlass); p.appendChild(t);
  }
  var toastT;
  function toast(text, fehler) {
    var g = $("#gespeichert"); g.textContent = text; g.className = fehler ? "fehler" : ""; g.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(function () { g.hidden = true; }, fehler ? 4000 : 1400);
  }
  function grenzeZeigen(art) {
    dialog(T.grenze[art] || T.grenze.gegenstaende, '<p>' + esc(T.grenze[art] || "") + '</p><p><cleebration-schloss produkt="inventar" set="plus"></cleebration-schloss> <a class="knopf" href="https://store.cleebration.com/p/inventar">' + esc(T.zumStore) + '</a></p>');
  }

  /* ---------- Leiste ---------- */
  // zurueck: Adresse für den Zurück-Knopf. Die Leiste nimmt nur Adressen mit „/“ oder „https://“ → „/#/s/…“.
  // Ohne zurueck (Übersicht) führt das X zu den Tools im Store.
  function werkzeuge(liste, zurueck) {
    Object.keys(W).forEach(function (k) { W[k].hidden = liste.indexOf(k) < 0; });
    if (zurueck) { leiste.setAttribute("schliessen", zurueck); leiste.setAttribute("schliessen-art", "zurueck"); }
    else { leiste.setAttribute("schliessen", "https://store.cleebration.com/"); leiste.removeAttribute("schliessen-art"); }
    leiste.setAttribute("sprache", "/sprache?l=" + (L === "en" ? "de" : "en") + "&zurueck=" + encodeURIComponent("/" + (location.hash || "#/")));
    leiste.setAttribute("lang", L); // neu zeichnen (Kinder ein-/ausgeblendet)
  }
  function fmt(t, w, n) { return String(t).replace("%s", w == null ? "" : w).replace("%n", n == null ? "" : n); }
  // Rückfrage im App-Stil (statt confirm/prompt); mitName = Name muss eingetippt werden
  function fragen(titel, text, knopf, mitName) {
    return new Promise(function (ok) {
      var fertig = false;
      var d = dialog(titel, '<p>' + esc(text) + "</p>" + (mitName ? '<input id="q-name" autocomplete="off" placeholder="' + esc(mitName) + '">' : "") +
        '<div class="reihe knoepfe rechts"><button type="button" class="knopf leise" id="q-nein">' + esc(T.abbrechen) + '</button><button type="button" class="knopf gefahr" id="q-ja"' + (mitName ? " disabled" : "") + ">" + esc(knopf || T.loeschen) + "</button></div>",
        function () { if (!fertig) ok(false); });
      var ja = d.querySelector("#q-ja"), n = d.querySelector("#q-name");
      if (n) { n.oninput = function () { ja.disabled = n.value.trim() !== mitName.trim(); }; n.focus(); }
      d.querySelector("#q-nein").onclick = function () { d.close(); };
      ja.onclick = function () { fertig = true; d.close(); ok(true); };
    });
  }

  /* ---------- Kacheln ziehen (Sammlungen, Gegenstände) ----------
     Maus/Stift: Kachel festhalten und ziehen (ab 8 px). Finger: am Griff ⋮⋮ ziehen, sonst wird normal gescrollt.
     Nach dem Ziehen wird der Klick geschluckt, damit sich die Kachel nicht öffnet. */
  function kachelnZiehbar(box, auswahl, fertig) {
    var z = null;
    box.addEventListener("pointerdown", function (e) {
      if (e.button) return;
      var k = e.target.closest(auswahl); if (!k || !box.contains(k)) return;
      if (e.target.closest("button:not(.griff),input,select")) return;
      var griff = e.target.closest(".griff");
      if (e.pointerType === "touch" && !griff) return;
      z = { k: k, x: e.clientX, y: e.clientY, an: false, id: e.pointerId };
      if (griff) { e.preventDefault(); losgehen(); }
    });
    function losgehen() { z.an = true; z.k.classList.add("zieht"); box.classList.add("beimZiehen"); try { box.setPointerCapture(z.id); } catch (x) {} }
    box.addEventListener("pointermove", function (e) {
      if (!z) return;
      if (!z.an) { if (Math.abs(e.clientX - z.x) + Math.abs(e.clientY - z.y) < 8) return; losgehen(); }
      e.preventDefault();
      var el = document.elementFromPoint(e.clientX, e.clientY), ueber = el && el.closest(auswahl);
      if (!ueber || ueber === z.k || ueber.parentNode !== z.k.parentNode) return;
      var r = ueber.getBoundingClientRect(), zeile = Math.abs(r.top - z.k.getBoundingClientRect().top) < r.height / 2;
      var davor = zeile ? e.clientX < r.left + r.width / 2 : e.clientY < r.top + r.height / 2;
      z.k.parentNode.insertBefore(z.k, davor ? ueber : ueber.nextSibling);
    });
    function ende() {
      if (!z) return; var war = z.an, k = z.k; z = null;
      if (!war) return;
      k.classList.remove("zieht"); box.classList.remove("beimZiehen");
      var schlucken = function (e) { e.preventDefault(); e.stopPropagation(); };
      box.addEventListener("click", schlucken, { capture: true, once: true }); setTimeout(function () { box.removeEventListener("click", schlucken, true); }, 60);
      fertig([].map.call(box.querySelectorAll(auswahl), function (x) { return x.dataset.id; }));
    }
    box.addEventListener("pointerup", ende); box.addEventListener("pointercancel", ende);
    box.addEventListener("dragstart", function (e) { e.preventDefault(); });
  }

  /* ---------- Dialog ---------- */
  function dialog(titel, html, beimSchliessen) {
    var d = document.createElement("dialog");
    d.className = "fenster";
    d.innerHTML = '<header><h2>' + esc(titel) + '</h2><button type="button" class="x" aria-label="X">✕</button></header><div class="inhalt">' + html + "</div>";
    document.body.appendChild(d);
    function zu() { if (d.open) d.close(); }
    d.querySelector(".x").onclick = zu;
    d.addEventListener("click", function (e) { if (e.target === d) zu(); });
    d.addEventListener("close", function () { d.remove(); if (beimSchliessen) beimSchliessen(); });
    d.showModal();
    return d;
  }

  /* ---------- Fotos: im Browser verkleinern (lange Seite 2000 px) – entfernt dabei EXIF inkl. GPS ---------- */
  function verkleinern(datei) {
    var max = 2000;
    var bild = window.createImageBitmap ? createImageBitmap(datei, { imageOrientation: "from-image" }).catch(function () { return createImageBitmap(datei); })
      : new Promise(function (ok, nein) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = nein; i.src = URL.createObjectURL(datei); });
    return bild.then(function (b) {
      var f = Math.min(1, max / Math.max(b.width, b.height));
      var c = document.createElement("canvas"); c.width = Math.round(b.width * f); c.height = Math.round(b.height * f);
      c.getContext("2d").drawImage(b, 0, 0, c.width, c.height);
      return new Promise(function (ok) { c.toBlob(ok, "image/jpeg", 0.85); });
    });
  }
  function fotosHochladen(dateien, s, g) {
    var liste = [].slice.call(dateien || []);
    if (!liste.length) return Promise.resolve();
    toast(T.fotoLaedt);
    return liste.reduce(function (p, d) {
      return p.then(function () { return verkleinern(d); }).then(function (blob) {
        return api("/sammlungen/" + s.id + "/gegenstaende/" + g.id + "/fotos", { method: "POST", body: blob, typ: "image/jpeg" });
      }).then(function (j) { g.fotos = j.fotos; });
    }, Promise.resolve()).then(function () { toast(T.gespeichert); if (window.cleeb) cleeb.ereignis("foto"); }, function (e) { if (!e.grenze) toast(T.fehler, true); });
  }

  /* ---------- Orte ---------- */
  function ortPfad(oid) {
    var teile = [], orte = S.akt ? S.akt.orte : [];
    for (var i = 0; i < 20 && oid; i++) { var o = orte.find(function (x) { return x.id === oid; }); if (!o) break; teile.unshift(o.name); oid = o.eltern_id; }
    return teile.join(" › ");
  }
  function ortNachkommen(oid) {
    var aus = [oid], orte = S.akt.orte, neu = true;
    while (neu) { neu = false; orte.forEach(function (o) { if (aus.indexOf(o.eltern_id) >= 0 && aus.indexOf(o.id) < 0) { aus.push(o.id); neu = true; } }); }
    return aus;
  }
  function ortBaum(eltern, tiefe) {
    var aus = [];
    S.akt.orte.filter(function (o) { return (o.eltern_id || null) === (eltern || null); })
      .sort(function (a, b) { return a.pos - b.pos || a.name.localeCompare(b.name); })
      .forEach(function (o) { aus.push({ o: o, tiefe: tiefe }); aus = aus.concat(ortBaum(o.id, tiefe + 1)); });
    return aus;
  }
  function ortOptionen(gewaehlt, ohne) {
    return '<option value="">' + esc(T.ohneOrt) + "</option>" + ortBaum(null, 0).filter(function (x) { return !ohne || ohne.indexOf(x.o.id) < 0; }).map(function (x) {
      return '<option value="' + esc(x.o.id) + '"' + (x.o.id === gewaehlt ? " selected" : "") + ">" + "  ".repeat(x.tiefe) + esc(x.o.name) + "</option>";
    }).join("");
  }

  /* ---------- Ansichten ---------- */
  function start(direkt) {
    werkzeuge([]);
    document.title = "Inventar · cleebration";
    app.innerHTML = '<p class="laedt">' + esc(T.laedt) + "</p>";
    return api("/start").then(function (j) {
      S.start = j;
      if (direkt && j.sammlungen.length === 1) { location.replace("#/s/" + j.sammlungen[0].id); return; }
      app.innerHTML = '<h1 class="titel">' + esc(T.sammlungen) + '</h1><section class="raster sammlungen">' +
        j.sammlungen.map(function (s) {
          var v = j.vorlagen[s.vorlage] || j.vorlagen.frei;
          return '<a class="karte sammlung" draggable="false" data-id="' + esc(s.id) + '" href="#/s/' + esc(s.id) + '"><span class="griff" title="' + esc(T.ziehen) + '" aria-hidden="true">⋮⋮</span>' +
            '<button type="button" class="weg" data-weg="' + esc(s.id) + '" title="' + esc(T.sammlungLoeschen) + '" aria-label="' + esc(T.sammlungLoeschen) + '">✕</button>' +
            '<span class="gross">' + v.icon + "</span><h2>" + esc(s.name) + "</h2><p>" + (s.anzahl || 0) + " " + esc(T.gegenstaende) +
            (s.sicht !== "privat" ? " · " + esc(s.sicht === "link" ? T.link : T.oeffentlich) : "") + "</p></a>";
        }).join("") +
        '<button type="button" class="karte sammlung neu" id="neueSammlung"><span class="gross">＋</span><h2>' + esc(T.neueSammlung) + "</h2></button></section>";
      $("#neueSammlung").onclick = neueSammlung;
      var box = $(".sammlungen");
      box.addEventListener("click", function (e) {
        var b = e.target.closest("[data-weg]"); if (!b) return;
        e.preventDefault(); e.stopPropagation();
        var s = j.sammlungen.find(function (x) { return x.id === b.dataset.weg; });
        sammlungLoeschen(s).then(function (weg) { if (weg) start(false); });
      });
      kachelnZiehbar(box, "a.sammlung", function (ids) {
        api("/sammlungen/reihenfolge", { method: "PUT", body: { ids: ids } }).then(function () { toast(T.gespeichert); }, function () { toast(T.fehler, true); });
      });
    });
  }

  function sammlungLoeschen(s) {
    var n = s.anzahl != null ? s.anzahl : (S.akt && S.akt.sammlung.id === s.id ? S.akt.gegenstaende.length : 0);
    return fragen(fmt(T.sammlungWegFrage, s.name), n ? fmt(T.sammlungWegMit, null, n) : "", T.endgueltig, n ? s.name : null).then(function (ja) {
      if (!ja) return false;
      return api("/sammlungen/" + s.id, { method: "DELETE" }).then(function () { if (S.akt && S.akt.sammlung.id === s.id) S.akt = null; toast(T.gespeichert); return true; });
    });
  }

  function neueSammlung() {
    var v = S.start.vorlagen;
    var d = dialog(T.vorlageWaehlen, '<div class="vorlagen">' + Object.keys(v).map(function (k) {
      return '<button type="button" class="karte vorlage" data-v="' + k + '"><span class="gross">' + v[k].icon + "</span><b>" + esc(v[k][L]) + "</b><small>" + esc(v[k].beschreibung[L]) + "</small></button>";
    }).join("") + "</div>");
    [].forEach.call(d.querySelectorAll("[data-v]"), function (b) {
      b.onclick = function () {
        api("/sammlungen", { method: "POST", body: { vorlage: b.dataset.v, name: v[b.dataset.v][L] } }).then(function (s) { d.close(); location.hash = "#/s/" + s.id; }).catch(function () {});
      };
    });
  }

  function sammlungLaden(id) {
    if (S.akt && S.akt.sammlung.id === id) return Promise.resolve(S.akt);
    return api("/sammlungen/" + id).then(function (j) { S.akt = j; S.filter = { t: [], o: "", s: "" }; W.suche.value = ""; return j; });
  }

  function sammlung(id, ortFilter) {
    return sammlungLaden(id).then(function (j) {
      if (ortFilter != null) S.filter.o = ortFilter;
      werkzeuge(["suche", "neu", "orte", "teilen", "sammlung"], "/#/");
      document.title = j.sammlung.name + " · Inventar";
      zeichneSammlung();
    });
  }

  function feldName(f) { return L === "en" ? f.en : f.de; }
  function nrText(g) { return (S.akt.sammlung.praefix || "INV") + "-" + String(g.nr).padStart(4, "0"); }

  /* ---------- Etiketten drucken (Auftrag 44): Liste geht im Browser an Tool Etiketten, Daten bleiben hier ---------- */
  // Auftrag 338: Etiketten-QR zeigen auf go.cleebration.com (umleitbar), sobald der Server den Code liefert; sonst bleibt die Tool-Adresse.
  // Einträge tragen _art ("g"/"o") und _id; der Code wird erst jetzt (beim Drucken) angelegt.
  function qrLinks(sid, eintraege) {
    var g = [], o = [];
    eintraege.forEach(function (e) { if (e._art === "g") g.push(e._id); else if (e._art === "o") o.push(e._id); });
    if (!g.length && !o.length) return Promise.resolve({ g: {}, o: {} });
    return api("/sammlungen/" + sid + "/qr", { method: "POST", body: { gegenstaende: g.slice(0, 500), orte: o.slice(0, Math.max(0, 500 - g.length)) } })
      .then(function (j) { return { g: j.g || {}, o: j.o || {} }; }, function () { return { g: {}, o: {} }; });
  }
  function etikettenOeffnen(titel, eintraege, sid) {
    if (!eintraege.length || !window.etikettenLink) return;
    if (eintraege.length > window.etikettenLink.MAX) toast(fmt(T.etikettenMax, null, window.etikettenLink.MAX));
    // Tab sofort im Klick öffnen (sonst blockt der Browser nach dem Warten); danach Adresse setzen. Ohne Tab: Link wie bisher.
    var tab = null;
    try { tab = window.open("about:blank", "_blank"); if (tab) tab.opener = null; } catch (e) { tab = null; }
    qrLinks(sid, eintraege.slice(0, window.etikettenLink.MAX)).then(function (q) {
      var liste = eintraege.map(function (e) {
        var neu = e._art && q[e._art][e._id];
        return { nr: e.nr, name: e.name, ort: e.ort, link: neu || e.link };
      });
      var url = window.etikettenLink(titel, liste);
      if (tab) tab.location.href = url;
      else { var a = document.createElement("a"); a.href = url; a.target = "_blank"; a.rel = "noopener"; document.body.appendChild(a); a.click(); a.remove(); }
      if (window.cleeb) cleeb.ereignis("etiketten");
    });
  }
  function ortEintrag(o, sid) {
    return { nr: "", name: o.name, ort: ortPfad(o.eltern_id), link: location.origin + "/#/s/" + sid + "?ort=" + o.id, _art: "o", _id: o.id };
  }

  function zeichneSammlung() {
    var j = S.akt, s = j.sammlung, q = (W.suche.value || "").toLowerCase().trim();
    var orte = S.filter.o ? ortNachkommen(S.filter.o) : null;
    var felder = s.felder.filter(function (f) { return !f.aus; });
    var liste = j.gegenstaende.filter(function (g) {
      if (S.filter.t.length && S.filter.t.some(function (t) { return (g.tags || []).indexOf(t) < 0; })) return false;
      if (orte && orte.indexOf(g.ort_id) < 0) return false;
      if (S.filter.s && g.status !== S.filter.s) return false;
      if (!q) return true;
      var t = [nrText(g), g.name, (g.tags || []).join(" "), ortPfad(g.ort_id), g.notizen].concat(felder.map(function (f) { return g.werte[f.id]; })).join(" ").toLowerCase();
      return t.indexOf(q) >= 0;
    });
    var tags = [], zahl = {}, sts = [];
    j.gegenstaende.forEach(function (g) { (g.tags || []).forEach(function (t) { zahl[t] = (zahl[t] || 0) + 1; }); if (sts.indexOf(g.status) < 0) sts.push(g.status); });
    // Reihenfolge der Sammlung (Vorlage/eigene), dann übrige
    (s.tags || []).concat(Object.keys(zahl).sort(function (a, b) { return a.localeCompare(b); })).forEach(function (t) { if (zahl[t] && tags.indexOf(t) < 0) tags.push(t); });
    S.filter.t = S.filter.t.filter(function (t) { return zahl[t]; });
    var chip = function (art, wert, text) { return '<button type="button" class="chip" data-f="' + art + '" data-w="' + esc(wert) + '" aria-pressed="' + (S.filter[art] === wert) + '">' + esc(text) + "</button>"; };
    var tagChip = function (t) { return '<button type="button" class="chip tag" data-tag="' + esc(t) + '" aria-pressed="' + (S.filter.t.indexOf(t) >= 0) + '">#' + esc(t) + ' <small>' + zahl[t] + "</small></button>"; };
    var sortierbar = !q && !S.filter.t.length && !S.filter.o && !S.filter.s;
    var wertSumme = 0, hatWert = false;
    liste.forEach(function (g) { var v = g.werte.wert_bis != null ? g.werte.wert_bis : g.werte.wert_von; if (typeof v === "number") { wertSumme += v * (g.menge || 1); hatWert = true; } });

    app.innerHTML =
      '<header class="kopf"><h1 class="titel">' + esc(S.filter.o ? T.inOrt + " " + ortPfad(S.filter.o) : s.name) + '</h1><p class="zahl">' + liste.length + " " + esc(T.gegenstaende) +
      (hatWert ? " · " + esc(T.wert) + " " + wertSumme.toLocaleString(L === "en" ? "en-GB" : "de-AT", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }) : "") +
      (liste.length ? ' <button type="button" class="knopf leise klein" id="etiketten">🏷 ' + esc(T.etiketten) + "</button>" : "") + "</p>" +
      '<nav class="chips">' +
        (S.filter.o ? '<button type="button" class="chip an" data-f="o" data-w="">📍 ' + esc(ortPfad(S.filter.o)) + " ✕</button>" : "") +
        (tags.length ? '<button type="button" class="chip" data-tag="" aria-pressed="' + !S.filter.t.length + '">' + esc(T.alle) + "</button>" + tags.map(tagChip).join("") : "") +
        (sts.length > 1 ? sts.map(function (st) { return chip("s", st === S.filter.s ? "" : st, T.st[st]); }).join("") : "") +
      "</nav></header>" +
      (liste.length ? '<section class="dinge ' + "raster" + (sortierbar ? " sortierbar" : "") + '">' + liste.map(function (g) {
        var bild = g.fotos[0] ? '<img loading="lazy" draggable="false" src="/f/' + s.id + "/" + g.id + "/" + g.fotos[0] + '" alt="">' : platzhalter(s.vorlage, true);
        return '<a class="karte ding' + (g.status === "verkauft" || g.status === "weg" ? " blass" : "") + '" draggable="false" data-id="' + esc(g.id) + '" href="#/s/' + s.id + "/g/" + g.id + '">' +
          (sortierbar ? '<span class="griff" title="' + esc(T.ziehen) + '" aria-hidden="true">⋮⋮</span>' : "") +
          '<button type="button" class="weg" data-weg="' + esc(g.id) + '" title="' + esc(T.loeschen) + '" aria-label="' + esc(T.loeschen) + '">✕</button>' +
          '<span class="bild">' + bild + (g.fotos.length > 1 ? '<span class="anz">' + g.fotos.length + "</span>" : "") + '</span><span class="text"><small>' + esc(nrText(g)) +
          (g.status !== "vorhanden" ? " · " + esc(T.st[g.status]) : "") + "</small><b>" + esc(g.name || "—") + "</b><small>" + esc(ortPfad(g.ort_id)) + "</small>" +
          ((g.tags || []).length ? '<span class="tags">' + g.tags.map(function (t) { return "<i>#" + esc(t) + "</i>"; }).join("") + "</span>" : "") + "</span></a>";
      }).join("") + "</section>"
      : '<p class="leer">' + esc(j.gegenstaende.length ? T.nichtsGefunden : T.leer) + "</p>");

    [].forEach.call(app.querySelectorAll(".chip[data-f]"), function (b) {
      b.onclick = function () { S.filter[b.dataset.f] = b.dataset.f === "s" ? b.dataset.w : (S.filter[b.dataset.f] === b.dataset.w ? "" : b.dataset.w); if (b.dataset.f === "o" && !b.dataset.w) history.replaceState(null, "", "#/s/" + s.id); zeichneSammlung(); };
    });
    // Tags: mehrere wählbar (alle müssen passen), „Alle“ setzt zurück
    [].forEach.call(app.querySelectorAll(".chip[data-tag]"), function (b) {
      b.onclick = function () { var t = b.dataset.tag, i = S.filter.t.indexOf(t); if (!t) S.filter.t = []; else if (i < 0) S.filter.t.push(t); else S.filter.t.splice(i, 1); zeichneSammlung(); };
    });
    var etk = app.querySelector("#etiketten");
    if (etk) etk.onclick = function () {
      etikettenOeffnen(S.filter.o ? ortPfad(S.filter.o) : s.name, liste.map(function (g) {
        return { nr: nrText(g), name: g.name, ort: ortPfad(g.ort_id), link: location.origin + "/#/s/" + s.id + "/g/" + g.id, _art: "g", _id: g.id };
      }), s.id);
    };
    var box = app.querySelector("section.dinge");
    if (!box) return;
    box.addEventListener("click", function (e) {
      var b = e.target.closest("[data-weg]"); if (!b) return;
      e.preventDefault(); e.stopPropagation();
      var g = j.gegenstaende.find(function (x) { return x.id === b.dataset.weg; });
      fragen(T.gegenstandLoeschen, fmt(T.dingWegFrage, g.name || nrText(g)), T.loeschen).then(function (ja) {
        if (!ja) return;
        api("/sammlungen/" + s.id + "/gegenstaende/" + g.id, { method: "DELETE" }).then(function () {
          j.gegenstaende = j.gegenstaende.filter(function (x) { return x.id !== g.id; }); toast(T.gespeichert); zeichneSammlung();
        }, function () { toast(T.fehler, true); });
      });
    });
    if (sortierbar) kachelnZiehbar(box, "a.ding", function (ids) {
      j.gegenstaende.sort(function (a, b) { return ids.indexOf(a.id) - ids.indexOf(b.id); });
      api("/sammlungen/" + s.id + "/reihenfolge", { method: "PUT", body: { ids: ids } }).then(function () { toast(T.gespeichert); }, function () { toast(T.fehler, true); });
    });
  }

  /* ---------- Gegenstand ---------- */
  /* ---------- Stilisiertes Bild je Vorlage (Platzhalter, bis ein Foto da ist) ---------- */
  var MOTIV = {
    wertsachen: '<rect x="34" y="26" width="92" height="108" rx="6"/><rect x="46" y="38" width="68" height="84" rx="3"/><path d="M52 112l18-26 14 16 10-12 16 22z"/><circle cx="96" cy="58" r="7"/>',
    werkzeug: '<path d="M44 116l46-46"/><path d="M84 54a20 20 0 0 1 26-26l-14 14 4 10 10 4 14-14a20 20 0 0 1-26 26z"/><path d="M38 122l10-10 8 8-10 10z"/>',
    instrumente: '<path d="M62 118V46l52-12v70"/><circle cx="50" cy="118" r="12"/><circle cx="102" cy="104" r="12"/><path d="M62 64l52-12"/>',
    kisten: '<path d="M80 30l48 22v56l-48 22-48-22V52z"/><path d="M32 52l48 22 48-22M80 74v56"/><path d="M56 41l48 22v18"/>',
    frei: '<path d="M80 30l48 22v56l-48 22-48-22V52z"/><path d="M32 52l48 22 48-22M80 74v56"/>',
  };
  function platzhalter(vorlage, klein) {
    var m = MOTIV[vorlage] || MOTIV.frei;
    return '<svg class="motiv' + (klein ? " klein" : "") + '" viewBox="0 0 160 160" aria-hidden="true"><defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--m1)"/><stop offset="1" style="stop-color:var(--m2)"/></linearGradient></defs>' +
      '<rect width="160" height="160" rx="28" fill="url(#mg)"/><g fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".85">' + m + "</g></svg>";
  }

  /* ---------- Gegenstand ---------- */
  var GELD = ["kaufpreis", "kaufdatum", "wert_von", "wert_bis", "wert_quelle", "gutachten", "versicherung", "garantie", "seriennummer", "verliehen"];
  function gegenstand(sid, gid) {
    return sammlungLaden(sid).then(function (j) {
      var g = j.gegenstaende.find(function (x) { return x.id === gid; });
      if (!g) { location.replace("#/s/" + sid); return; }
      werkzeuge([], "/#/s/" + sid);
      var s = j.sammlung;
      g.tags = g.tags || [];
      document.title = (g.name || nrText(g)) + " · Inventar";
      var felder = s.felder.filter(function (f) { return !f.aus; });
      var details = felder.filter(function (f) { return GELD.indexOf(f.id) < 0; }), geld = felder.filter(function (f) { return GELD.indexOf(f.id) >= 0; });

      function feldHtml(f) {
        var w = g.werte[f.id], id = "f-" + f.id, auge = f.oeffentlich && s.sicht !== "privat" ? ' <span class="sicht" title="' + esc(T.oeff) + '">👁</span>' : "";
        var lab = '<label for="' + id + '">' + esc(feldName(f)) + auge + "</label>";
        if (f.typ === "lang") return '<div class="feld breit">' + lab + '<textarea id="' + id + '" data-w="' + f.id + '" rows="2" placeholder="' + esc(feldName(f)) + '">' + esc(w) + "</textarea></div>";
        if (f.typ === "janein") return '<div class="feld"><span class="lab">' + esc(feldName(f)) + auge + '</span><div class="segment" data-seg="w:' + f.id + '">' +
          [["ja", T.ja, w === true], ["nein", T.nein, w === false], ["", "–", w == null || w === ""]].map(function (o) { return '<button type="button" data-v="' + o[0] + '" aria-pressed="' + o[2] + '">' + esc(o[1]) + "</button>"; }).join("") + "</div></div>";
        var typ = f.typ === "zahl" ? 'inputmode="decimal"' : f.typ === "datum" ? 'type="date"' : "";
        var einheit = /\(€\)/.test(f.de) ? ' class="euro"' : "";
        return '<div class="feld">' + lab + '<span' + einheit + '><input id="' + id + '" data-w="' + f.id + '" ' + typ + ' value="' + esc(w) + '" placeholder="' + (f.typ === "zahl" ? "0" : "") + '"></span></div>';
      }
      function karte(titel, inhalt, offen) { return inhalt ? '<details class="karte block"' + (offen ? " open" : "") + '><summary><h3>' + esc(titel) + '</h3><span class="ch" aria-hidden="true">⌄</span></summary><div class="raster2">' + inhalt + "</div></details>" : ""; }

      app.innerHTML =
        '<article class="editor2">' +
          '<aside class="buehne"><div class="fotos2" id="fotos"></div>' +
            '<div class="fotoknoepfe"><button type="button" class="knopf" id="fotoKamera">📷 ' + esc(T.fotoAufnehmen) + '</button><button type="button" class="knopf leise" id="fotoGalerie">🖼 ' + esc(T.fotoWaehlen) + "</button></div></aside>" +
          '<div class="formular">' +
            '<div class="kopfzeile"><small class="nr">' + esc(nrText(g)) + '</small><input id="g-name" class="titelfeld" data-g="name" value="' + esc(g.name) + '" placeholder="' + esc(T.namePlatz) + '" autocomplete="off" aria-label="' + esc(T.name) + '"></div>' +
            '<section class="karte block"><div class="raster2">' +
              '<div class="feld breit"><span class="lab">' + esc(T.tags) + '</span><div class="chips kat" id="tagChips"></div></div>' +
              '<div class="feld breit"><label for="g-ort">' + esc(T.ort) + '</label><div class="ortwahl"><select id="g-ort">' + ortOptionen(g.ort_id) + '<option value="__neu">＋ ' + esc(T.ortNeu) + ' …</option></select>' +
                '<span class="neuort" hidden><input id="g-ortneu" placeholder="' + esc(T.ortNeuPlatz) + '"><button type="button" class="knopf" id="g-ortok">' + esc(T.anlegen) + "</button></span></div>" +
                '<small class="pfad" id="ortPfad">' + esc(ortPfad(g.ort_id)) + "</small></div>" +
              '<div class="feld"><label for="g-menge">' + esc(T.menge) + '</label><div class="zahlfeld"><button type="button" data-d="-1" aria-label="−">−</button><input id="g-menge" data-g="menge" inputmode="decimal" value="' + esc(g.menge) + '"><button type="button" data-d="1" aria-label="+">+</button></div></div>' +
              '<div class="feld"><span class="lab">' + esc(T.status) + '</span><div class="segment" data-seg="status">' + S.start.status.map(function (st) { return '<button type="button" data-v="' + st + '" aria-pressed="' + (g.status === st) + '">' + esc(T.st[st]) + "</button>"; }).join("") + "</div></div>" +
            "</div></section>" +
            karte(T.details, details.map(feldHtml).join(""), true) +
            karte(T.wertBelege, geld.map(feldHtml).join(""), geld.some(function (f) { return g.werte[f.id] != null && g.werte[f.id] !== ""; })) +
            '<section class="karte block"><div class="feld breit"><label for="g-notizen">' + esc(T.notizen) + '</label><textarea id="g-notizen" data-g="notizen" rows="3">' + esc(g.notizen) + "</textarea></div></section>" +
            '<footer class="unten"><button type="button" class="knopf leise" id="qrDing">▣ ' + esc(T.qr) + '</button><button type="button" class="knopf gefahr" id="loeschen">' + esc(T.loeschen) + "</button></footer>" +
          "</div>" +
        "</article>";

      var akt = 0;
      function fotosZeichnen() {
        if (!g.fotos.length) {
          $("#fotos").innerHTML = '<button type="button" class="leer2" id="leerfoto" aria-label="' + esc(T.fotoAufnehmen) + '">' + platzhalter(s.vorlage) + '<span class="ueber">📷 ' + esc(T.fotoHier) + "</span></button>";
          $("#leerfoto").onclick = function () { fotoEingabe($("#w-fotoGalerie")); };
          return;
        }
        // Galerie: wischen, Pfeile, Tasten; unten Daumen zum Springen; ★ = Titelbild, ✕ = entfernen; Antippen = groß
        var url = function (f) { return "/f/" + s.id + "/" + g.id + "/" + f; };
        var n = g.fotos.length;
        akt = Math.min(akt, n - 1);
        $("#fotos").innerHTML = '<div class="galerie2"><div class="bahn" id="bahn">' + g.fotos.map(function (f, i) {
            return '<figure data-i="' + i + '"><img src="' + url(f) + '" alt="" draggable="false"' + (i ? ' loading="lazy"' : "") + "></figure>";
          }).join("") + "</div>" +
          (n > 1 ? '<button type="button" class="pf l" aria-label="' + esc(T.zurueckFoto) + '">‹</button><button type="button" class="pf r" aria-label="' + esc(T.vor) + '">›</button>' : "") +
          '<div class="ueber2"><span class="zaehler" id="zaehler"></span><span class="titelmarke" id="titelmarke">★ ' + esc(T.titelbild) + '</span>' +
          '<button type="button" id="fTitel" title="' + esc(T.titelbild) + '" aria-label="' + esc(T.titelbild) + '">★</button><button type="button" id="fGross" title="' + esc(T.vergroessern) + '" aria-label="' + esc(T.vergroessern) + '">⤢</button><button type="button" id="fWeg" title="' + esc(T.fotoLoeschen) + '" aria-label="' + esc(T.fotoLoeschen) + '">✕</button></div></div>' +
          (n > 1 ? '<div class="daumen">' + g.fotos.map(function (f, i) { return '<button type="button" data-zu="' + i + '"><img loading="lazy" draggable="false" src="' + url(f) + '" alt=""></button>'; }).join("") + "</div>" : "");
        var bahn = $("#bahn");
        function zeige(i, sanft) { akt = Math.max(0, Math.min(n - 1, i)); bahn.scrollTo({ left: akt * bahn.clientWidth, behavior: sanft === false ? "auto" : "smooth" }); stand(); }
        function stand() {
          $("#zaehler").textContent = n > 1 ? (akt + 1) + " / " + n : "";
          $("#titelmarke").hidden = akt !== 0; $("#fTitel").hidden = akt === 0;
          var l = app.querySelector(".galerie2 .l"), r = app.querySelector(".galerie2 .r"); if (l) l.hidden = akt <= 0; if (r) r.hidden = akt >= n - 1;
          [].forEach.call(app.querySelectorAll(".daumen [data-zu]"), function (b) { b.setAttribute("aria-current", String(+b.dataset.zu === akt)); });
        }
        bahn.addEventListener("scroll", function () { var i = Math.round(bahn.scrollLeft / Math.max(1, bahn.clientWidth)); if (i !== akt) { akt = i; stand(); } }, { passive: true });
        requestAnimationFrame(function () { zeige(akt, false); });
        var l = app.querySelector(".galerie2 .l"), r = app.querySelector(".galerie2 .r");
        if (l) l.onclick = function () { zeige(akt - 1); }; if (r) r.onclick = function () { zeige(akt + 1); };
        [].forEach.call(app.querySelectorAll(".daumen [data-zu]"), function (b) { b.onclick = function () { zeige(+b.dataset.zu); }; });
        bahn.onclick = function () { lightbox(g.fotos.map(url), akt); };
        $("#fGross").onclick = function () { lightbox(g.fotos.map(url), akt); };
        $("#fWeg").onclick = function () { var f = g.fotos[akt];
          api("/sammlungen/" + s.id + "/gegenstaende/" + g.id + "/fotos/" + f, { method: "DELETE" }).then(function (r) { g.fotos = r.fotos; fotosZeichnen(); toast(T.gespeichert); }); };
        $("#fTitel").onclick = function () { var f = g.fotos[akt], neu = [f].concat(g.fotos.filter(function (x) { return x !== f; }));
          api("/sammlungen/" + s.id + "/gegenstaende/" + g.id + "/fotos", { method: "PUT", body: { fotos: neu } }).then(function (r) { g.fotos = r.fotos; akt = 0; fotosZeichnen(); toast(T.gespeichert); }); };
        app.querySelector(".galerie2").tabIndex = 0;
        app.querySelector(".galerie2").addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") zeige(akt - 1); if (e.key === "ArrowRight") zeige(akt + 1); });
      }
      function fotoEingabe(inp) { inp.value = ""; inp.onchange = function () { var vorher = g.fotos.length; fotosHochladen(inp.files, s, g).then(function () { if (g.fotos.length > vorher) akt = vorher; fotosZeichnen(); }); }; inp.click(); }
      fotosZeichnen();
      $("#fotoKamera").onclick = function () { fotoEingabe($("#w-foto")); };
      $("#fotoGalerie").onclick = function () { fotoEingabe($("#w-fotoGalerie")); };

      // automatisch speichern (Grundsatz 12)
      var offen = {}, t;
      function merken(feld, wert, sofort) {
        if (feld.indexOf("w:") === 0) { offen.werte = offen.werte || {}; offen.werte[feld.slice(2)] = wert; } else offen[feld] = wert;
        clearTimeout(t); t = setTimeout(senden, sofort ? 0 : 600);
      }
      function senden() {
        var b = offen; offen = {};
        if (!Object.keys(b).length) return;
        api("/sammlungen/" + s.id + "/gegenstaende/" + g.id, { method: "PATCH", body: b }).then(function (neu) {
          Object.assign(g, { name: neu.name, kategorie: neu.kategorie, tags: neu.tags || [], ort_id: neu.ort_id, menge: neu.menge, status: neu.status, notizen: neu.notizen, werte: neu.werte });
          toast(T.gespeichert);
        }).catch(function () { toast(T.fehler, true); });
      }
      window.addEventListener("hashchange", senden, { once: true });
      [].forEach.call(app.querySelectorAll("input[data-g],textarea[data-g],input[data-w],textarea[data-w]"), function (el) {
        el.addEventListener("input", function () { merken(el.dataset.g || "w:" + el.dataset.w, el.value); });
      });
      // Segmente (Status, Ja/Nein): Antippen speichert sofort
      [].forEach.call(app.querySelectorAll(".segment"), function (seg) {
        seg.addEventListener("click", function (e) {
          var b = e.target.closest("button"); if (!b) return;
          [].forEach.call(seg.children, function (x) { x.setAttribute("aria-pressed", String(x === b)); });
          merken(seg.dataset.seg, b.dataset.v, true);
        });
      });
      // Tags: gewählte oben (✕ entfernt), Vorschläge der Sammlung antippen, eigene tippen (Enter oder Komma)
      var tagBox = $("#tagChips");
      function tagsZeichnen() {
        var vorschlag = (s.tags || []).filter(function (t) { return g.tags.indexOf(t) < 0; });
        tagBox.innerHTML = g.tags.map(function (t) { return '<span class="chip an tagan">#' + esc(t) + '<button type="button" data-tweg="' + esc(t) + '" aria-label="' + esc(T.loeschen + " " + t) + '">✕</button></span>'; }).join("") +
          vorschlag.map(function (t) { return '<button type="button" class="chip" data-tdazu="' + esc(t) + '">＋ ' + esc(t) + "</button>"; }).join("") +
          '<input id="g-tag" class="chipfeld" placeholder="' + esc(T.tagNeu) + '" autocomplete="off" enterkeyhint="done">';
        var f = $("#g-tag");
        f.addEventListener("keydown", function (e) {
          if ((e.key === "Enter" || e.key === ",") && f.value.trim()) { e.preventDefault(); var v = f.value; f.value = ""; tagDazu(v); setTimeout(function () { var n = $("#g-tag"); if (n) n.focus(); }, 0); }
          if (e.key === "Backspace" && !f.value && g.tags.length) { tagWeg(g.tags[g.tags.length - 1]); setTimeout(function () { var n = $("#g-tag"); if (n) n.focus(); }, 0); }
        });
        f.addEventListener("blur", function () { if (f.value.trim()) { var v = f.value; f.value = ""; tagDazu(v); } });
      }
      function tagDazu(t) {
        t = String(t).replace(/[,;]/g, " ").replace(/\s+/g, " ").trim().replace(/^#/, "").slice(0, 40); if (!t) return;
        if (!g.tags.some(function (x) { return x.toLowerCase() === t.toLowerCase(); })) g.tags.push(t);
        if (!(s.tags || []).some(function (x) { return x.toLowerCase() === t.toLowerCase(); })) s.tags = (s.tags || []).concat([t]);
        tagsZeichnen(); merken("tags", g.tags.slice(), true);
      }
      function tagWeg(t) { g.tags = g.tags.filter(function (x) { return x !== t; }); tagsZeichnen(); merken("tags", g.tags.slice(), true); }
      tagBox.addEventListener("click", function (e) {
        var a = e.target.closest("[data-tweg]"), b = e.target.closest("[data-tdazu]");
        if (a) tagWeg(a.dataset.tweg); if (b) tagDazu(b.dataset.tdazu);
      });
      tagsZeichnen();
      // Menge −/+
      [].forEach.call(app.querySelectorAll(".zahlfeld button"), function (b) {
        b.onclick = function () { var m = $("#g-menge"), n = Math.max(0, (parseFloat(String(m.value).replace(",", ".")) || 0) + +b.dataset.d); m.value = n; merken("menge", n, true); };
      });
      // Ort: wählen oder direkt hier neu anlegen
      var ortSel = $("#g-ort"), neuBox = app.querySelector(".neuort"), neuIn = $("#g-ortneu");
      ortSel.onchange = function () {
        if (ortSel.value === "__neu") { neuBox.hidden = false; neuIn.focus(); return; }
        neuBox.hidden = true; $("#ortPfad").textContent = ortPfad(ortSel.value || null); merken("ort_id", ortSel.value || null, true);
      };
      function ortAnlegen() {
        var name = neuIn.value.trim(); if (!name) return;
        var eltern = g.ort_id || null; // neuer Ort liegt im bisher gewählten (z. B. Haus → Wohnzimmer)
        api("/sammlungen/" + s.id + "/orte", { method: "POST", body: { name: name, eltern_id: eltern } }).then(function (o) {
          S.akt.orte.push(o); g.ort_id = o.id;
          ortSel.innerHTML = ortOptionen(o.id) + '<option value="__neu">＋ ' + esc(T.ortNeu) + " …</option>";
          neuBox.hidden = true; neuIn.value = ""; $("#ortPfad").textContent = ortPfad(o.id);
          merken("ort_id", o.id, true);
        }).catch(function () {});
      }
      $("#g-ortok").onclick = ortAnlegen;
      neuIn.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); ortAnlegen(); } if (e.key === "Escape") { neuBox.hidden = true; ortSel.value = g.ort_id || ""; } });

      $("#loeschen").onclick = function () {
        fragen(T.gegenstandLoeschen, fmt(T.dingWegFrage, g.name || nrText(g)), T.loeschen).then(function (ja) {
          if (!ja) return;
          api("/sammlungen/" + s.id + "/gegenstaende/" + g.id, { method: "DELETE" }).then(function () {
            j.gegenstaende = j.gegenstaende.filter(function (x) { return x.id !== g.id; }); location.hash = "#/s/" + s.id;
          });
        });
      };
      $("#qrDing").onclick = function () { qrZeigen(T.qrDing, location.origin + "/#/s/" + s.id + "/g/" + g.id, nrText(g), s.id, "g", g.id); };
      if (!g.name && !g.fotos.length) $("#g-name").focus();
    });
  }

  // Großansicht (ganzer Bildschirm) zum Durchblättern
  function lightbox(bilder, start) {
    var d = document.createElement("dialog"), i = start || 0, n = bilder.length;
    d.className = "lightbox";
    d.innerHTML = '<div class="bahn">' + bilder.map(function (u) { return '<figure><img src="' + esc(u) + '" alt="" draggable="false"></figure>'; }).join("") + "</div>" +
      '<button type="button" class="x" aria-label="X">✕</button>' + (n > 1 ? '<button type="button" class="pf l" aria-label="' + esc(T.zurueckFoto) + '">‹</button><button type="button" class="pf r" aria-label="' + esc(T.vor) + '">›</button><span class="zaehler"></span>' : "");
    document.body.appendChild(d); d.showModal();
    var bahn = d.querySelector(".bahn");
    function stand() { var z = d.querySelector(".zaehler"); if (z) z.textContent = (i + 1) + " / " + n; var l = d.querySelector(".l"), r = d.querySelector(".r"); if (l) l.hidden = i <= 0; if (r) r.hidden = i >= n - 1; }
    function zeige(j, sanft) { i = Math.max(0, Math.min(n - 1, j)); bahn.scrollTo({ left: i * bahn.clientWidth, behavior: sanft === false ? "auto" : "smooth" }); stand(); }
    bahn.addEventListener("scroll", function () { var j = Math.round(bahn.scrollLeft / Math.max(1, bahn.clientWidth)); if (j !== i) { i = j; stand(); } }, { passive: true });
    requestAnimationFrame(function () { zeige(i, false); });
    if (n > 1) { d.querySelector(".l").onclick = function () { zeige(i - 1); }; d.querySelector(".r").onclick = function () { zeige(i + 1); }; }
    d.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") zeige(i - 1); if (e.key === "ArrowRight") zeige(i + 1); });
    d.querySelector(".x").onclick = function () { d.close(); };
    d.addEventListener("click", function (e) { if (e.target === d || e.target.tagName === "FIGURE") d.close(); });
    d.addEventListener("close", function () { d.remove(); });
  }

  // Auftrag 338: Adresse im QR = umleitbarer Code auf go.cleebration.com (wird beim ersten Zeigen angelegt); ohne Antwort die Tool-Adresse wie bisher
  function qrZeigen(titel, text, name, sid, art, id) {
    var l = window.cleeb && cleeb.qr ? cleeb.qr() : Promise.resolve();
    var e = { _art: art, _id: id };
    Promise.all([l, sid ? qrLinks(sid, [e]) : { g: {}, o: {} }]).then(function (r) {
      text = (art && r[1][art][id]) || text;
      dialog(titel, '<cleebration-qr text="' + esc(text) + '" name="' + esc(String(name).toLowerCase()) + '" lang="' + L + '"></cleebration-qr><p class="klein">' + esc(text) + "</p>");
    });
  }

  /* ---------- Werkzeuge der Sammlung ---------- */
  W.suche.addEventListener("input", function () { if (S.akt && /^#\/s\/[^/]+$/.test(location.hash.split("?")[0])) zeichneSammlung(); });
  W.neu.onclick = function () {
    var s = S.akt.sammlung, vorbelegt = {};
    if (S.filter.o) vorbelegt.ort_id = S.filter.o;
    if (S.filter.t.length) vorbelegt.tags = S.filter.t.slice();
    api("/sammlungen/" + s.id + "/gegenstaende", { method: "POST", body: vorbelegt }).then(function (g) {
      S.akt.gegenstaende.push(g); location.hash = "#/s/" + s.id + "/g/" + g.id;
      if (window.cleeb) cleeb.ereignis("angelegt");
      if (S.akt.gegenstaende.length === 3) tipp("angelegt");
    }).catch(function () {});
  };

  W.orte.onclick = function () {
    var s = S.akt.sammlung, d;
    function zeichnen() {
      var baum = ortBaum(null, 0);
      d.querySelector(".inhalt").innerHTML = '<ul class="orte">' + baum.map(function (x) {
        var n = S.akt.gegenstaende.filter(function (g) { return ortNachkommen(x.o.id).indexOf(g.ort_id) >= 0; }).length;
        return '<li style="--tiefe:' + x.tiefe + '" data-o="' + esc(x.o.id) + '"><input value="' + esc(x.o.name) + '" aria-label="' + esc(T.name) + '">' +
          '<select title="' + esc(T.liegtIn) + '">' + ortOptionen(x.o.eltern_id, ortNachkommen(x.o.id)) + "</select>" +
          '<a class="zahl" href="#/s/' + s.id + "?ort=" + esc(x.o.id) + '">' + n + "</a>" +
          '<button type="button" data-a="dazu" title="' + esc(T.ortNeu + " " + T.darunter) + '">＋</button><button type="button" data-a="qr" title="' + esc(T.qr) + '">▣</button><button type="button" data-a="etk" title="' + esc(T.etikettenOrt) + '">🏷</button><button type="button" data-a="weg" title="' + esc(T.loeschen) + '">✕</button></li>';
      }).join("") + '</ul><button type="button" class="knopf" id="ortNeu">＋ ' + esc(T.ortNeu) + "</button>";
      [].forEach.call(d.querySelectorAll("li[data-o]"), function (li) {
        var oid = li.dataset.o, o = S.akt.orte.find(function (x) { return x.id === oid; }), t;
        li.querySelector("input").oninput = function (e) { clearTimeout(t); var name = e.target.value; t = setTimeout(function () {
          api("/sammlungen/" + s.id + "/orte/" + oid, { method: "PATCH", body: { name: name } }).then(function () { o.name = name; toast(T.gespeichert); }); }, 600); };
        li.querySelector("select").onchange = function (e) {
          api("/sammlungen/" + s.id + "/orte/" + oid, { method: "PATCH", body: { eltern_id: e.target.value || null } }).then(function () { o.eltern_id = e.target.value || null; toast(T.gespeichert); zeichnen(); });
        };
        li.querySelector('[data-a="dazu"]').onclick = function () { neu(oid); };
        li.querySelector('[data-a="qr"]').onclick = function () { qrZeigen(T.qrOrt, location.origin + "/#/s/" + s.id + "?ort=" + oid, "ort-" + o.name, s.id, "o", oid); };
        li.querySelector('[data-a="etk"]').onclick = function () { etikettenOeffnen(o.name, [ortEintrag(o, s.id)], s.id); };
        li.querySelector('[data-a="weg"]').onclick = function () {
          if (!confirm(T.ortLoeschen)) return;
          api("/sammlungen/" + s.id + "/orte/" + oid, { method: "DELETE" }).then(function () {
            S.akt.orte.forEach(function (x) { if (x.eltern_id === oid) x.eltern_id = o.eltern_id; });
            S.akt.gegenstaende.forEach(function (g) { if (g.ort_id === oid) g.ort_id = o.eltern_id; });
            S.akt.orte = S.akt.orte.filter(function (x) { return x.id !== oid; }); zeichnen();
          });
        };
      });
      d.querySelector("#ortNeu").onclick = function () { neu(null); };
    }
    function neu(eltern) {
      api("/sammlungen/" + s.id + "/orte", { method: "POST", body: { name: T.ort, eltern_id: eltern } }).then(function (o) {
        S.akt.orte.push(o); zeichnen(); var f = d.querySelector('li[data-o="' + o.id + '"] input'); if (f) { f.focus(); f.select(); }
      }).catch(function () {});
    }
    d = dialog(T.orte, "", function () { zeichneSammlung(); });
    zeichnen();
  };

  W.teilen.onclick = function () {
    var s = S.akt.sammlung, d;
    function adresse() { return location.origin + "/o/" + s.slug + (s.sicht === "link" ? "?t=" + s.link_token : ""); }
    function zeichnen() {
      var opt = function (w, t1, t2) { return '<label class="wahl"><input type="radio" name="sicht" value="' + w + '"' + (s.sicht === w ? " checked" : "") + "><b>" + esc(t1) + "</b><small>" + esc(t2) + "</small></label>"; };
      d.querySelector(".inhalt").innerHTML = '<div class="wahlen">' + opt("privat", T.privat, T.privatTxt) + opt("link", T.link, T.linkTxt) + opt("oeffentlich", T.oeffentlich, T.oeffentlichTxt) + "</div>" +
        (s.sicht === "privat" ? "" :
          '<div class="feld"><label for="t-slug">' + esc(T.adresse) + '</label><div class="reihe"><span class="klein">' + esc(location.host) + '/o/</span><input id="t-slug" value="' + esc(s.slug) + '"></div></div>' +
          '<div class="reihe"><input readonly id="t-link" value="' + esc(adresse()) + '"><button type="button" class="knopf" id="t-kopie">' + esc(T.kopieren) + '</button><a class="knopf leise" target="_blank" href="' + esc(adresse()) + '">' + esc(T.ansehen) + "</a></div>" +
          '<cleebration-qr text="' + esc(adresse()) + '" name="' + esc(s.slug) + '" lang="' + L + '"></cleebration-qr>' +
          (s.sicht === "link" ? '<button type="button" class="knopf leise" id="t-neu">' + esc(T.neuerLink) + "</button>" : "")) +
        '<p class="klein">ⓘ ' + esc(T.teilenHinweis) + "</p>";
      [].forEach.call(d.querySelectorAll('input[name="sicht"]'), function (r) { r.onchange = function () { speichern({ sicht: r.value }); }; });
      var sl = d.querySelector("#t-slug"), t;
      if (sl) sl.oninput = function () { clearTimeout(t); t = setTimeout(function () { speichern({ slug: sl.value }); }, 800); };
      var k = d.querySelector("#t-kopie");
      if (k) k.onclick = function () { navigator.clipboard.writeText(adresse()).then(function () { k.textContent = T.kopiert; if (window.cleeb) cleeb.ereignis("geteilt", { tipp: k }); }); };
      var nl = d.querySelector("#t-neu"); if (nl) nl.onclick = function () { speichern({ neuerLink: true }); };
    }
    function speichern(b) {
      api("/sammlungen/" + s.id, { method: "PATCH", body: b }).then(function (neu) { Object.assign(s, neu); toast(T.gespeichert); zeichnen(); })
        .catch(function (e) { toast(String(e.message) === "slug" ? (L === "en" ? "Address taken" : "Adresse schon vergeben") : T.fehler, true); });
    }
    if (window.cleeb && cleeb.qr) cleeb.qr();
    d = dialog(T.teilen, ""); zeichnen();
  };

  function importStarten(d) {
    d.querySelector("#i-datei").onclick = function () {
      var inp = $("#w-datei"); inp.value = "";
      inp.onchange = function () { if (inp.files[0]) dateiLesen(inp.files[0]).then(function (tab) { zuordnen(d, tab); }).catch(function (e) { toast(String(e.message || e), true); }); };
      inp.click();
    };
  }

  /* ---------- Import ---------- */
  function csvLesen(text) {
    text = text.replace(/^﻿/, "");
    var erste = text.split(/\r?\n/)[0] || "";
    var trenner = [";", "\t", ","].sort(function (a, b) { return erste.split(b).length - erste.split(a).length; })[0];
    var zeilen = [], z = [], f = "", inQ = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (inQ) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else inQ = false; } else f += c; }
      else if (c === '"') inQ = true;
      else if (c === trenner) { z.push(f); f = ""; }
      else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; z.push(f); f = ""; if (z.some(function (x) { return x !== ""; })) zeilen.push(z); z = []; }
      else f += c;
    }
    z.push(f); if (z.some(function (x) { return x !== ""; })) zeilen.push(z);
    return zeilen;
  }
  function dateiLesen(datei) {
    if (/\.xlsx?$/i.test(datei.name)) {
      var laden = window.XLSX ? Promise.resolve() : new Promise(function (ok, nein) {
        var sc = document.createElement("script"); sc.src = "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js"; sc.onload = ok; sc.onerror = function () { nein(new Error("Excel-Leser nicht ladbar")); }; document.head.appendChild(sc);
      });
      return laden.then(function () { return datei.arrayBuffer(); }).then(function (buf) {
        var wb = XLSX.read(buf, { type: "array", cellDates: true }), ws = wb.Sheets[wb.SheetNames[0]];
        return XLSX.utils.sheet_to_json(ws, { header: 1, raw: false, defval: "" }).filter(function (r) { return r.some(function (x) { return String(x).trim(); }); });
      });
    }
    return datei.text().then(csvLesen);
  }
  var NORM = function (t) { return String(t || "").toLowerCase().replace(/[^a-z0-9äöüß]/g, ""); };
  function zuordnen(d, tab) {
    if (tab.length < 2) { toast(L === "en" ? "No rows found" : "Keine Zeilen gefunden", true); return; }
    var s = S.akt.sammlung, kopf = tab[0], daten = tab.slice(1);
    var ziele = [["", T.ignorieren], ["name", T.name], ["tags", T.tags], ["ort", T.ort], ["menge", T.menge], ["status", T.status], ["notizen", T.notizen]]
      .concat(s.felder.map(function (f) { return ["w:" + f.id, feldName(f)]; })).concat([["+", T.neuesFeld]]);
    var synonyme = { name: ["name", "bezeichnung", "titel", "instrument", "gerät", "gegenstand", "item", "title"], tags: ["tags", "tag", "schlagworte", "kategorie", "kategorien", "category", "categories", "art", "typ"],
      ort: ["ort", "raum", "raumstandort", "standort", "place", "location", "box", "regal"], menge: ["menge", "anzahl", "stück", "quantity", "qty"], status: ["status"], notizen: ["notizen", "notiz", "bemerkung", "notes"] };
    function raten(h) {
      var n = NORM(h); if (!n || n === "id" || n === "nr") return "";
      for (var k in synonyme) if (synonyme[k].some(function (x) { return NORM(x) === n; })) return k;
      var f = s.felder.find(function (f) { return NORM(f.de) === n || NORM(f.en) === n || NORM(f.id) === n; });
      return f ? "w:" + f.id : "+";
    }
    var wahl = kopf.map(raten), benutzt = {};
    wahl = wahl.map(function (w) { if (w && w !== "+" && benutzt[w]) return "+"; benutzt[w] = 1; return w; });
    var box = d.querySelector("#i-zuordnung");
    box.innerHTML = '<p class="klein">' + daten.length + " " + esc(T.zeilen) + '</p><table class="zuordnung"><thead><tr><th>' + esc(T.spalte) + "</th><th>" + esc(T.ziel) + "</th></tr></thead><tbody>" +
      kopf.map(function (h, i) {
        return "<tr><td><b>" + esc(h || "#" + (i + 1)) + '</b><br><small>' + esc(String(daten[0][i] == null ? "" : daten[0][i]).slice(0, 40)) + '</small></td><td><select data-i="' + i + '">' +
          ziele.map(function (z) { return '<option value="' + esc(z[0]) + '"' + (wahl[i] === z[0] ? " selected" : "") + ">" + esc(z[1]) + "</option>"; }).join("") + "</select></td></tr>";
      }).join("") + '</tbody></table><button type="button" class="knopf" id="i-los">' + esc(T.importStart) + "</button>";
    box.querySelector("#i-los").onclick = function () {
      var knopf = this; knopf.disabled = true;
      var sel = [].map.call(box.querySelectorAll("select"), function (x) { return x.value; });
      // neue Felder zuerst an der Sammlung anlegen
      var neueFelder = [], ids = s.felder.map(function (f) { return f.id; });
      sel = sel.map(function (w, i) {
        if (w !== "+") return w;
        var basis = NORM(kopf[i]).replace(/[äöüß]/g, function (c) { return { "ä": "ae", "ö": "oe", "ü": "ue", "ß": "ss" }[c]; }).slice(0, 24) || "feld" + (i + 1), fid = basis, n = 2;
        while (ids.indexOf(fid) >= 0) fid = basis + n++;
        ids.push(fid);
        neueFelder.push({ id: fid, de: kopf[i] || fid, en: kopf[i] || fid, typ: "text", oeffentlich: false, aus: false, eigen: true });
        return "w:" + fid;
      });
      var schritt = neueFelder.length ? api("/sammlungen/" + s.id, { method: "PATCH", body: { felder: s.felder.concat(neueFelder) } }).then(function (neu) { Object.assign(s, neu); }) : Promise.resolve();
      var zeilen = daten.map(function (r) {
        var z = { werte: {} };
        sel.forEach(function (w, i) { var v = r[i] == null ? "" : String(r[i]).trim(); if (!w || v === "") return; if (w.indexOf("w:") === 0) z.werte[w.slice(2)] = v; else z[w] = v; });
        if (z.status) { var st = Object.keys(T.st).find(function (k) { return NORM(T.st[k]) === NORM(z.status) || k === NORM(z.status); }); z.status = st || "vorhanden"; }
        return z;
      }).filter(function (z) { return z.name || Object.keys(z.werte).length; });
      var gesamt = 0;
      for (var i = 0; i < zeilen.length; i += 200) (function (teil) {
        schritt = schritt.then(function () { return api("/sammlungen/" + s.id + "/import", { method: "POST", body: { zeilen: teil } }); }).then(function (r) { gesamt += r.neu; });
      })(zeilen.slice(i, i + 200));
      schritt.then(function () {
        toast(gesamt + " " + T.importiert); S.akt = null; d.close(); sammlung(s.id);
      }, function (e) { knopf.disabled = false; if (!e.grenze) toast(T.fehler, true); S.akt = null; });
    };
  }

  /* ---------- Sammlung einstellen ---------- */
  W.sammlung.onclick = function () {
    var s = S.akt.sammlung, v = S.start.vorlagen, d, t;
    function speichern(b, neuZeichnen) {
      api("/sammlungen/" + s.id, { method: "PATCH", body: b }).then(function (neu) { Object.assign(s, neu); toast(T.gespeichert); if (neuZeichnen) zeichnen(); }).catch(function () { toast(T.fehler, true); });
    }
    function spaeter(b) { clearTimeout(t); t = setTimeout(function () { speichern(b); }, 700); }
    function zeichnen() {
      d.querySelector(".inhalt").innerHTML =
        '<div class="feld"><label for="e-name">' + esc(T.name) + '</label><input id="e-name" value="' + esc(s.name) + '"></div>' +
        '<div class="reihe"><div class="feld"><label for="e-vorlage">' + esc(T.vorlage) + '</label><select id="e-vorlage">' + Object.keys(v).map(function (k) { return '<option value="' + k + '"' + (s.vorlage === k ? " selected" : "") + ">" + v[k].icon + " " + esc(v[k][L]) + "</option>"; }).join("") + "</select></div>" +
        '<div class="feld klein"><label for="e-praefix">' + esc(T.praefix) + '</label><input id="e-praefix" value="' + esc(s.praefix) + '" maxlength="6"></div></div>' +
        "<h3>" + esc(T.daten) + '</h3><div class="reihe knoepfe"><a class="knopf leise" href="/api/sammlungen/' + s.id + '/export.csv" download>⬇ ' + esc(T.export) + '</a><button type="button" class="knopf leise" id="i-datei">⬆ ' + esc(T.import) + '</button></div><div id="i-zuordnung"></div>' +
        "<h3>" + esc(T.tagsVerwalten) + '</h3><div class="chips kat" id="e-tags">' + (s.tags || []).map(function (t) {
          return '<span class="chip an tagan">#' + esc(t) + '<button type="button" data-tweg="' + esc(t) + '" aria-label="' + esc(T.loeschen + " " + t) + '">✕</button></span>'; }).join("") +
          '<input id="e-tag" class="chipfeld" placeholder="' + esc(T.tagNeu) + '" autocomplete="off"></div>' +
        "<h3>" + esc(T.felder) + '</h3><ul class="feldliste">' + s.felder.map(function (f, i) {
          return '<li data-i="' + i + '" draggable="true"><span class="griff" aria-hidden="true">⋮⋮</span><input value="' + esc(feldName(f)) + '" aria-label="' + esc(T.name) + '">' +
            '<select aria-label="Typ">' + Object.keys(T.typ).map(function (k) { return '<option value="' + k + '"' + (f.typ === k ? " selected" : "") + ">" + esc(T.typ[k]) + "</option>"; }).join("") + "</select>" +
            '<label class="schalter"><input type="checkbox" data-x="an"' + (f.aus ? "" : " checked") + "> " + esc(T.an) + '</label><label class="schalter"><input type="checkbox" data-x="oeff"' + (f.oeffentlich ? " checked" : "") + "> 👁 " + esc(T.oeff) + "</label></li>";
        }).join("") + '</ul><button type="button" class="knopf leise" id="e-feld">＋ ' + esc(T.feldNeu) + '</button><hr><button type="button" class="knopf gefahr" id="e-weg">' + esc(T.sammlungLoeschen) + "</button>";
      d.querySelector("#e-name").oninput = function (e) { spaeter({ name: e.target.value }); };
      d.querySelector("#e-praefix").oninput = function (e) { spaeter({ praefix: e.target.value }); };
      importStarten(d);
      d.querySelector("#e-vorlage").onchange = function (e) { speichern({ vorlage: e.target.value }, true); };
      [].forEach.call(d.querySelectorAll(".feldliste li"), function (li) {
        var f = s.felder[+li.dataset.i];
        li.querySelector("input").oninput = function (e) { f[L] = e.target.value; if (f.eigen) f[L === "en" ? "de" : "en"] = f[L === "en" ? "de" : "en"] || e.target.value; spaeter({ felder: s.felder }); };
        li.querySelector("select").onchange = function (e) { f.typ = e.target.value; speichern({ felder: s.felder }); };
        li.querySelector('[data-x="an"]').onchange = function (e) { f.aus = !e.target.checked; speichern({ felder: s.felder }); };
        li.querySelector('[data-x="oeff"]').onchange = function (e) { f.oeffentlich = e.target.checked; speichern({ felder: s.felder }); };
      });
      ziehbar(d.querySelector(".feldliste"), function (reihenfolge) { s.felder = reihenfolge.map(function (i) { return s.felder[i]; }); speichern({ felder: s.felder }, true); });
      d.querySelector("#e-feld").onclick = function () {
        var ids = s.felder.map(function (f) { return f.id; }), n = 1; while (ids.indexOf("feld" + n) >= 0) n++;
        s.felder.push({ id: "feld" + n, de: "Feld " + n, en: "Field " + n, typ: "text", oeffentlich: false, aus: false, eigen: true });
        speichern({ felder: s.felder }, true);
      };
      d.querySelector("#e-weg").onclick = function () {
        sammlungLoeschen(s).then(function (weg) { if (weg) { S.akt = null; d.close(); location.hash = "#/"; } });
      };
      [].forEach.call(d.querySelectorAll("#e-tags [data-tweg]"), function (b) {
        b.onclick = function () {
          var t = b.dataset.tweg;
          fragen(T.tagsVerwalten, fmt(T.tagWegFrage, t), T.loeschen).then(function (ja) {
            if (!ja) return;
            api("/sammlungen/" + s.id, { method: "PATCH", body: { tagWeg: t } }).then(function (neu) {
              Object.assign(s, neu);
              S.akt.gegenstaende.forEach(function (g) { g.tags = (g.tags || []).filter(function (x) { return x !== t; }); });
              S.filter.t = S.filter.t.filter(function (x) { return x !== t; });
              toast(T.gespeichert); zeichnen();
            }, function () { toast(T.fehler, true); });
          });
        };
      });
      var et = d.querySelector("#e-tag");
      et.onkeydown = function (e) {
        if ((e.key === "Enter" || e.key === ",") && et.value.trim()) {
          e.preventDefault(); var t = et.value.replace(/^#/, "").trim();
          speichern({ tags: (s.tags || []).concat([t]) }, true);
          setTimeout(function () { var n = d.querySelector("#e-tag"); if (n) n.focus(); }, 300);
        }
      };
    }
    d = dialog(T.einstellungen, "", function () { if (S.akt) { document.title = s.name + " · Inventar"; zeichneSammlung(); } });
    zeichnen();
  };

  // Zeilen per Griff ziehen (Maus, Finger, Stift) – nie Pfeile (Grundsatz 10)
  function ziehbar(ul, fertig) {
    var drag = null;
    ul.addEventListener("pointerdown", function (e) {
      var g = e.target.closest(".griff"); if (!g) return;
      drag = g.closest("li"); drag.classList.add("zieht"); ul.setPointerCapture(e.pointerId); e.preventDefault();
    });
    ul.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var ueber = document.elementFromPoint(e.clientX, e.clientY); ueber = ueber && ueber.closest("li");
      if (!ueber || ueber === drag || ueber.parentNode !== ul) return;
      var r = ueber.getBoundingClientRect();
      ul.insertBefore(drag, e.clientY < r.top + r.height / 2 ? ueber : ueber.nextSibling);
    });
    function ende() {
      if (!drag) return; drag.classList.remove("zieht"); drag = null;
      fertig([].map.call(ul.children, function (li) { return +li.dataset.i; }));
    }
    ul.addEventListener("pointerup", ende); ul.addEventListener("pointercancel", ende);
    [].forEach.call(ul.querySelectorAll("li"), function (li) { li.removeAttribute("draggable"); });
  }

  /* ---------- Router ---------- */
  function route() {
    var h = location.hash || "#/", teile = h.split("?"), pfad = teile[0], q = new URLSearchParams(teile[1] || "");
    var m;
    var bereit = S.start ? Promise.resolve() : api("/start").then(function (j) { S.start = j; });
    bereit.then(function () {
      if ((m = pfad.match(/^#\/s\/([A-Za-z0-9_-]+)\/g\/([A-Za-z0-9_-]+)$/))) return gegenstand(m[1], m[2]);
      if ((m = pfad.match(/^#\/s\/([A-Za-z0-9_-]+)$/))) return sammlung(m[1], q.has("ort") ? q.get("ort") : null);
      // Erster Aufruf ohne Hash und nur eine Sammlung → direkt hinein (sofort bearbeiten); „#/“ zeigt immer die Übersicht
      var direkt = !location.hash && S.start.sammlungen.length === 1;
      S.start = null; S.akt = null; return start(direkt);
    }).catch(function (e) { if (String(e.message) !== "401") app.innerHTML = '<p class="leer">' + esc(T.fehler) + "</p>"; });
  }
  window.addEventListener("hashchange", route);
  route();
})();
