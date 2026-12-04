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
  ["data.js", "keywords.js", "quiz.js"].map(read).join("\n") +
    ";this.D={UI_STRINGS,MANA_COLORS,CARD_ANATOMY,CARD_TYPES,TURN_PHASES,KEYWORDS,KEYWORD_CATEGORIES,KEYWORD_CATEGORY_ORDER,COMMANDER_CATEGORIES,COMMANDER_PRESETS,BEGINNER_TIPS,QUIZ_QUESTIONS};",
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
  const unused = Object.keys(D.UI_STRINGS.de).filter((k) => !html.includes(`"${k}"`) && !new RegExp(`\\b${k}\\b`).test(app));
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
    for (const f of ["desc", "tip"]) for (const l of ["de", "en"]) if (!k[f] || !k[f][l] || k[f][l].length < 10) fail(`${id}: ${f}.${l} fehlt/zu kurz`);
    if (!D.KEYWORD_CATEGORIES[k.cat]) fail(`${id}: unbekannte Kategorie ${k.cat}`);
    if (!types.has(k.type)) fail(`${id}: unbekannter Typ ${k.type}`);
    if (!Array.isArray(k.alias)) fail(`${id}: alias muss ein Array sein`);
    const key = k.en.toLowerCase();
    if (seen.has(key)) fail(`${id}: doppelter Eintrag`);
    seen.add(key);
  });
  const order = D.KEYWORD_CATEGORY_ORDER;
  for (const c of order) if (!D.KEYWORD_CATEGORIES[c]) fail(`Kategorie-Reihenfolge enthält unbekannte ${c}`);
  for (const c of Object.keys(D.KEYWORD_CATEGORIES)) if (!order.includes(c)) fail(`Kategorie ${c} fehlt in der Reihenfolge`);
  if (failures === before) ok(`Keywords: ${D.KEYWORDS.length} Einträge vollständig (DE/EN, Kategorie, Typ)`);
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

// 6. Quiz
{
  const before = failures;
  D.QUIZ_QUESTIONS.forEach((q, i) => {
    for (const l of ["de", "en"]) {
      if (!q.question[l] || !q.explanation[l]) fail(`Quiz #${i + 1}: Text ${l} fehlt`);
      if (!Array.isArray(q.options[l]) || q.options[l].length !== 4) fail(`Quiz #${i + 1}: ${l} braucht genau 4 Optionen`);
    }
    if (q.options.de.length !== q.options.en.length) fail(`Quiz #${i + 1}: DE/EN Optionsanzahl verschieden`);
    if (!(q.correct >= 0 && q.correct < q.options.de.length)) fail(`Quiz #${i + 1}: correct außerhalb`);
  });
  if (failures === before) ok(`Quiz: ${D.QUIZ_QUESTIONS.length} Fragen gültig`);
}

// 7. Phasen, Farben, Tipps: DE/EN vollständig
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

// 8. Veraltete/falsche Begriffe dürfen nicht zurückkehren
{
  const before = failures;
  const all = ["data.js", "keywords.js", "quiz.js", "index.html"].map(read).join("\n");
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
  if (/mouseover|mouseenter|mousemove/.test(read("app.js"))) fail("app.js enthält Maus-Ereignisse (mouseover/mouseenter/mousemove)");
  if (/:hover[^{]*\{[^}]*transform/.test(read("styles.css"))) fail("styles.css enthält :hover mit transform");
  if (failures === before) ok("Keine veralteten Begriffe und keine Maus-Bewegungseffekte");
}

if (failures) {
  console.error(`\n${failures} Prüfung(en) fehlgeschlagen.`);
  process.exit(1);
}
console.log("\nAlle Prüfungen bestanden.");
