#!/usr/bin/env node
/*
 * Schreibt die deutschen Texte aus data.js als statischen Fallback in index.html
 * (für Suchmaschinen und Leser ohne JavaScript) und verhindert so Drift zwischen HTML und data.js.
 *
 *   node tools/sync-static.js          # index.html aktualisieren
 *   node tools/sync-static.js --check  # nur prüfen (Exit-Code 1, wenn nicht synchron)
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const crypto = require("crypto");

const ROOT = path.join(__dirname, "..");
const htmlPath = path.join(ROOT, "index.html");
const check = process.argv.includes("--check");

const ctx = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, "data.js"), "utf8") + ";this.__ui=UI_STRINGS;", ctx);
const de = ctx.__ui.de;

const escText = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escAttr = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;");

function setAttr(tag, name, value) {
  const re = new RegExp(`(\\s${name}=)"[^"]*"`);
  if (re.test(tag)) return tag.replace(re, `$1"${escAttr(value)}"`);
  return tag.replace(/\s*\/?>$/, (end) => ` ${name}="${escAttr(value)}"${end.trim() === "/>" ? " />" : ">"}`);
}

const original = fs.readFileSync(htmlPath, "utf8");
let html = original;
const problems = [];

// Elemente mit data-i18n / data-i18n-html: Innenleben ersetzen; Attribut-Varianten: placeholder / aria / title
const openTag = /<([a-zA-Z][a-zA-Z0-9]*)\b([^<>]*\bdata-i18n[a-z-]*="[^"]+"[^<>]*)>/g;
let out = "";
let last = 0;
let m;
while ((m = openTag.exec(html))) {
  const [full, name, attrs] = m;
  let tag = full;
  const get = (a) => {
    const r = new RegExp(`\\sdata-${a}="([^"]+)"`).exec(attrs);
    return r ? r[1] : null;
  };
  const need = (key) => {
    if (!(key in de) || typeof de[key] !== "string") {
      problems.push(`UI-Key fehlt oder ist keine Zeichenkette: ${key}`);
      return null;
    }
    return de[key];
  };

  for (const [a, attr] of [["i18n-placeholder", "placeholder"], ["i18n-aria", "aria-label"], ["i18n-title", "title"]]) {
    const key = get(a);
    if (key) {
      const v = need(key);
      if (v !== null) tag = setAttr(tag, attr, v);
    }
  }

  const textKey = get("i18n");
  const htmlKey = get("i18n-html");
  out += html.slice(last, m.index);
  last = m.index + full.length;
  out += tag;

  const key = htmlKey || textKey;
  if (key && !full.endsWith("/>")) {
    const closeRe = new RegExp(`</${name}>`);
    const rest = html.slice(last);
    const c = closeRe.exec(rest);
    if (!c) {
      problems.push(`Schließendes </${name}> fehlt für ${key}`);
    } else {
      const v = need(key);
      if (v !== null) {
        out += htmlKey ? v : escText(v);
        last += c.index; // überspringe das alte Innenleben, behalte das schließende Tag
      }
    }
  }
  openTag.lastIndex = last;
}
out += html.slice(last);
html = out;

// Cache-Busting: lokale CSS/JS/SVG-Dateien bekommen ?v=<Inhalts-Hash>, damit Browser nach jeder
// Änderung (GitHub Pages cacht ~10 Min.) garantiert die neue Datei laden.
html = html.replace(/((?:href|src)=")([^"?:#]+\.(?:css|js|svg))(?:\?v=[0-9a-f]+)?(")/g, (m, a, file, c) => {
  const full = path.join(ROOT, file);
  if (!fs.existsSync(full)) {
    problems.push(`Asset fehlt: ${file}`);
    return m;
  }
  const hash = crypto.createHash("sha1").update(fs.readFileSync(full)).digest("hex").slice(0, 8);
  return `${a}${file}?v=${hash}${c}`;
});

// <title>
html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escText(de.pageTitle)}</title>`);

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(2);
}

if (check) {
  if (html !== original) {
    console.error("index.html ist nicht synchron mit data.js — bitte `node tools/sync-static.js` ausführen.");
    process.exit(1);
  }
  console.log("index.html ist synchron mit data.js.");
} else if (html !== original) {
  fs.writeFileSync(htmlPath, html);
  console.log("index.html aktualisiert.");
} else {
  console.log("index.html war bereits synchron.");
}
