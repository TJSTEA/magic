#!/usr/bin/env node
/*
 * Konsistenz-Prüfung ohne Abhängigkeiten:  node tests/check.js
 * Prüft Daten, Übersetzungen und die Synchronität von index.html mit data.js.
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { spawnSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");

const ctx = {};
vm.createContext(ctx);
vm.runInContext(
  ["data.js", "keywords.js"].map(read).join("\n") +
    ";this.D={UI_STRINGS,MANA_COLORS,CARD_ANATOMY,CARD_TYPES,TURN_PHASES,KEYWORDS,KEYWORD_CATEGORIES,KEYWORD_CATEGORY_ORDER,COMMANDER_CATEGORIES,COMMANDER_PRESETS,BEGINNER_TIPS};",
  ctx
);
const D = ctx.D;

let failures = 0;
const fail = (msg) => { failures++; console.error("✗ " + msg); };
const ok = (msg) => console.log("✓ " + msg);

// 1. i18n: gleiche Keys in DE und EN, gleicher Typ
{
  const de = D.UI_STRINGS.de, en = D.UI_STRINGS.en;
  const kd = Object.keys(de), ke = Object.keys(en);
  const before = failures;
  for (const k of kd) if (!(k in en)) fail(`UI-Key fehlt in EN: ${k}`);
  for (const k of ke) if (!(k in de)) fail(`UI-Key fehlt in DE: ${k}`);
  for (const k of kd) if (k in en && typeof de[k] !== typeof en[k]) fail(`UI-Typ weicht ab: ${k}`);
  if (failures === before) ok(`i18n: ${kd.length} Keys in DE und EN deckungsgleich`);
}

// 2. HTML: alle data-i18n-Keys existieren; Text-Keys enthalten kein HTML (sonst würden Tags sichtbar)
{
  const html = read("index.html");
  const before = failures;
  const re = /data-i18n(-html|-placeholder|-aria|-title)?="([^"]+)"/g;
  let m;
  while ((m = re.exec(html))) {
    const [, kind, key] = m;
    for (const lang of ["de", "en"]) {
      const v = D.UI_STRINGS[lang][key];
      if (typeof v !== "string") { fail(`HTML nutzt unbekannten/ungeeigneten Key ${key} (${lang})`); continue; }
      if (!kind && /<[a-z]/i.test(v)) fail(`data-i18n="${key}" (${lang}) enthält HTML — data-i18n-html verwenden`);
    }
  }
  if (failures === before) ok("HTML: alle i18n-Keys vorhanden, Text/HTML korrekt getrennt");

  // Ungenutzte Keys (HTML oder app.js)
  const app = read("app.js");
  const magic = read("magic.js");
  const unused = Object.keys(D.UI_STRINGS.de).filter((k) => !html.includes(`"${k}"`) && !new RegExp(`\\b${k}\\b`).test(app + magic));
  if (unused.length) fail("Ungenutzte UI-Keys: " + unused.join(", ")); else ok("Keine ungenutzten UI-Keys");
}

// 3. Statisches HTML synchron mit data.js
{
  const r = spawnSync(process.execPath, [path.join(ROOT, "tools", "sync-static.js"), "--check"], { encoding: "utf8" });
  if (r.status !== 0) fail((r.stderr || r.stdout).trim()); else ok("index.html synchron mit data.js");
}

// 4. Keywords
{
  const before = failures;
  const seen = new Set();
  const types = new Set(["keyword", "action", "term", "abilityword"]);
  D.KEYWORDS.forEach((k, i) => {
    const id = `#${i + 1} ${k.en}`;
    for (const f of ["de", "en"]) if (!k[f]) fail(`${id}: Name ${f} fehlt`);
    for (const l of ["de", "en"]) if (!k.desc || !k.desc[l] || k.desc[l].length < 10) fail(`${id}: desc.${l} fehlt/zu kurz`);
    if (typeof k.core !== "boolean") fail(`${id}: core (true/false) fehlt`);
    if (k.core) {
      for (const l of ["de", "en"]) if (!k.tip || !k.tip[l] || k.tip[l].length < 10) fail(`${id}: Praxis-Tipp ${l} fehlt (Grundwissen)`);
    } else {
      if (k.tip !== null) fail(`${id}: Register-Eintrag sollte tip: null haben`);
      if (!/^\d{3}(\.\d+[a-z]?)?$/.test(k.rule || "")) fail(`${id}: Register-Eintrag ohne gültige Regelnummer`);
      if (k.type === "abilityword" && k.rule !== "207.2c") fail(`${id}: Fähigkeitswort mit Regel ${k.rule} statt 207.2c`);
    }
    if (!D.KEYWORD_CATEGORIES[k.cat]) fail(`${id}: unbekannte Kategorie ${k.cat}`);
    if (!types.has(k.type)) fail(`${id}: unbekannter Typ ${k.type}`);
    if (!Array.isArray(k.alias)) fail(`${id}: alias muss ein Array sein`);
    if ("scry" in k && k.scry !== null && (typeof k.scry !== "string" || !k.scry.trim())) fail(`${id}: scry muss eine Suche oder null sein`);
    if ("inCR" in k && k.inCR !== false) fail(`${id}: inCR nur als false setzen`);
    const key = k.en.toLowerCase();
    if (seen.has(key)) fail(`${id}: doppelter Eintrag`);
    seen.add(key);
  });
  const order = D.KEYWORD_CATEGORY_ORDER;
  for (const c of order) if (!D.KEYWORD_CATEGORIES[c]) fail(`Kategorie-Reihenfolge enthält unbekannte ${c}`);
  for (const c of Object.keys(D.KEYWORD_CATEGORIES)) if (!order.includes(c)) fail(`Kategorie ${c} fehlt in der Reihenfolge`);
  // Vollständigkeit gegen die Comprehensive Rules (6. Nov. 2026): 195 Fähigkeiten, 71 Aktionen, 66 Fähigkeitswörter
  // Gezählt werden nur Hauptregeln (702.37, nicht Varianten wie 702.37b Megamorph); Fähigkeitswörter ohne inCR:false.
  const rules = new Set(D.KEYWORDS.map((k) => k.rule).filter((r) => /^70[12]\.\d+$/.test(r || "")));
  const kw702 = [...rules].filter((r) => r.startsWith("702.")).length;
  const kw701 = [...rules].filter((r) => r.startsWith("701.")).length;
  const aw = D.KEYWORDS.filter((k) => k.type === "abilityword" && k.inCR !== false).length;
  if (kw702 !== 195) fail(`Schlüsselwortfähigkeiten: ${kw702} statt 195`);
  if (kw701 !== 71) fail(`Schlüsselwortaktionen: ${kw701} statt 71`);
  if (aw !== 66) fail(`Fähigkeitswörter: ${aw} statt 66`);
  if (!D.KEYWORDS.some((k) => k.en === "Populate" && k.de === "Bevölkern")) fail("Populate/Bevölkern fehlt");
  if (!D.KEYWORDS.some((k) => k.en === "Grand Summon" && k.de === "Meister-Ruf")) fail("Grand Summon/Meister-Ruf fehlt");
  if (failures === before) ok(`Keywords: ${D.KEYWORDS.length} Einträge vollständig – 195 Fähigkeiten, 71 Aktionen, 66 Fähigkeitswörter laut CR`);
}

// 5. Deck-Presets und Kategorien
{
  const before = failures;
  const keys = D.COMMANDER_CATEGORIES.map((c) => c.key);
  for (const [name, p] of Object.entries(D.COMMANDER_PRESETS)) {
    const sum = Object.values(p.counts).reduce((a, b) => a + b, 0);
    if (sum !== 99) fail(`Preset ${name}: ${sum} Karten + Kommandeur ≠ 100`);
    for (const c of D.COMMANDER_CATEGORIES) {
      const v = p.counts[c.key];
      if (v === undefined) fail(`Preset ${name}: Kategorie ${c.key} fehlt`);
      else if (v < c.min || v > c.max) fail(`Preset ${name}: ${c.key}=${v} außerhalb ${c.min}–${c.max}`);
    }
    for (const k of Object.keys(p.counts)) if (!keys.includes(k)) fail(`Preset ${name}: unbekannte Kategorie ${k}`);
  }
  if (failures === before) ok("Presets summieren sich auf 100 Karten und liegen in den Slider-Grenzen");
}

// 6. Phasen, Farben, Tipps: DE/EN vollständig
{
  const before = failures;
  const need = (obj, p) => {
    if (obj && typeof obj === "object" && ("de" in obj || "en" in obj)) {
      if (!obj.de) fail(`${p}: de leer`);
      if (!obj.en) fail(`${p}: en leer`);
    } else if (obj && typeof obj === "object") {
      for (const k of Object.keys(obj)) need(obj[k], `${p}.${k}`);
    }
  };
  need(D.TURN_PHASES, "TURN_PHASES");
  need(D.MANA_COLORS.map((c) => ({ name: c.name, land: c.land, philosophy: c.philosophy, strengths: c.strengths, weaknesses: c.weaknesses, keywords: c.keywords })), "MANA_COLORS");
  need(D.BEGINNER_TIPS, "BEGINNER_TIPS");
  need(D.CARD_TYPES, "CARD_TYPES");
  if (D.TURN_PHASES.length !== 5) fail("Es müssen genau 5 Phasen sein");
  if (failures === before) ok("Phasen, Farben, Tipps, Kartentypen: DE und EN vollständig");
}

// 7. Veraltete/falsche Begriffe dürfen nicht zurückkehren
{
  const before = failures;
  const all = ["data.js", "keywords.js", "index.html", "magic.js", "app.js"].map(read).join("\n");
  const banned = [
    ["Elfen-Llanowar", "heißt „Llanowar-Elfen“"],
    ["Beginnphase", "offiziell „Startphase“"],
    ["Aufstacheln", "offiziell „Anstacheln“ (nur als Alias erlaubt)"],
    ["Erpressung", "Extort heißt „Abnötigen“"],
    ["text-gold", "Klasse heißt jetzt text-ember"]
  ];
  for (const [w, why] of banned) {
    const hits = all.split(w).length - 1;
    const allowed = w === "Aufstacheln" ? 1 : 0; // einmal als Alias im Goad-Eintrag
    if (hits > allowed) fail(`„${w}“ kommt ${hits}× vor — ${why}`);
  }
  if (failures === before) ok("Keine veralteten Begriffe");
}

// 8. Keine Maus-Effekte in IRGENDEINER Datei
{
  const before = failures;
  for (const f of ["app.js", "magic.js"]) {
    const src = read(f);
    for (const ev of ["mouseover", "mouseenter", "mousemove", "mouseout", "mouseleave", "pointermove", "pointerover", "pointerenter", "pointerout", "pointerleave", "mousedown", "touchmove"]) {
      if (new RegExp(`["'\\\`]${ev}["'\\\`]`).test(src)) fail(`${f}: Maus-/Zeiger-Ereignis „${ev}“`);
    }
    if (/--mx|--my|transformPerspective/.test(src)) fail(`${f}: Kipp-/Holo-Effekt-Reste`);
  }
  if (fs.existsSync(path.join(ROOT, "quiz.js"))) fail("quiz.js existiert noch");
  const html = read("index.html");
  if (/id="wand"|class="holo"/.test(html)) fail("index.html: Zauberstab-Canvas/Holo-Element vorhanden");
  for (const f of ["styles.css", "theme.css"]) {
    const css = read(f).replace(/\/\*[\s\S]*?\*\//g, "");
    const rules = css.match(/[^{}]+\{[^{}]*\}/g) || [];
    for (const r of rules) {
      const sel = r.slice(0, r.indexOf("{"));
      const body = r.slice(r.indexOf("{"));
      if (/:hover/.test(sel) && /(transform|box-shadow|scale|translate|rotate|filter|animation|perspective)/.test(body)) fail(`${f}: Hover mit Bewegung/Leuchten: ${sel.trim()}`);
      if (/:hover/.test(sel) && /::(before|after)/.test(sel)) fail(`${f}: Hover-Pseudo-Element: ${sel.trim()}`);
    }
    if (/perspective|preserve-3d/.test(css)) fail(`${f}: 3D-Kipp-Reste (perspective/preserve-3d)`);
  }
  if (failures === before) ok("Keine Maus-/Hover-Bewegungseffekte, kein Quiz, kein Zauberstab");
}

// 8b. Performance-Wächter: Effekte, die beim Scrollen jedes Frame teuer neu zeichnen (gemessen: 14 → 60 fps)
{
  const before = failures;
  for (const f of ["styles.css", "theme.css"]) {
    const css = read(f).replace(/\/\*[\s\S]*?\*\//g, "");
    const rules = css.match(/[^{}]+\{[^{}]*\}/g) || [];
    for (const r of rules) {
      const sel = r.slice(0, r.indexOf("{")).trim();
      const body = r.slice(r.indexOf("{"));
      if (/backdrop-filter/.test(body) && sel !== "#modal") fail(`${f}: backdrop-filter in „${sel}“ (nur im Dialog erlaubt)`);
      if (/mix-blend-mode/.test(body)) fail(`${f}: mix-blend-mode in „${sel}“`);
      if (/(?<!backdrop-)filter\s*:[^;}]*blur\(/.test(body) && sel !== "#sbg") fail(`${f}: filter: blur() in „${sel}“ (nur statisch im Schaukasten erlaubt)`);
      if (/background[^;}]*\bfixed\b/.test(body)) fail(`${f}: background-attachment: fixed in „${sel}“`);
    }
  }
  if (failures === before) ok("Performance: kein backdrop-filter/mix-blend-mode/blur-Animation/fixed-Background");
}

// 9. Rot-Schwarz: keine Lila/Blau-Töne außer den echten Mana-Farben
{
  const before = failures;
  const allowedFiles = { "styles.css": /pip-[ubc]|--mana-[ubc]|\.rarity|mock|\.holo-oval/, "data.js": /accent/ };
  const hsl = (r, g, b) => { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let h = 0, s = 0; if (mx !== mn) { const d = mx - mn; s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; } return [h, s, l]; };
  for (const f of ["index.html", "styles.css", "theme.css", "magic.js", "favicon.svg"]) {
    read(f).split("\n").forEach((line, i) => {
      if (allowedFiles[f] && allowedFiles[f].test(line)) return;
      const cols = [...line.matchAll(/#([0-9a-fA-F]{6})\b/g)].map((m) => { const n = parseInt(m[1], 16); return [m[0], n >> 16, (n >> 8) & 255, n & 255]; })
        .concat([...line.matchAll(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/g)].map((m) => [m[0], +m[1], +m[2], +m[3]]));
      for (const [name, r, g, b] of cols) {
        const [h, s, l] = hsl(r, g, b);
        if (h >= 190 && h <= 330 && s > 0.18 && l > 0.04 && l < 0.97) fail(`${f}:${i + 1} ${name} wirkt blau/lila`);
      }
    });
  }
  if (failures === before) ok("Farbpalette: keine Lila/Blau-Töne außerhalb der Mana-Symbole");
}

// 10. Startseite zeigt die richtige Anzahl
{
  const m = /id="keywordCountStat">(\d+)</.exec(read("index.html"));
  if (!m || Number(m[1]) !== D.KEYWORDS.length) fail(`Statische Keyword-Anzahl (${m && m[1]}) ≠ ${D.KEYWORDS.length}`); else ok("Statische Keyword-Anzahl stimmt");
}

if (failures) {
  console.error(`\n${failures} Prüfung(en) fehlgeschlagen.`);
  process.exit(1);
}
console.log("\nAlle Prüfungen bestanden.");
