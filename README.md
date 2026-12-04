# MTG Kompendium

Zweisprachiger (DE/EN) Lernleitfaden für Magic: The Gathering — Grundlagen, Zugablauf, Schlüsselwort-Lexikon, Commander-Deckbau-Planer und ein Kartenregister mit Live-Daten von Scryfall. Reine statische Seite ohne Build.

**Externe Dienste (optional):** Google Fonts (Cinzel, Cormorant Garamond), GSAP von cdnjs (nur Übergangsanimationen — ohne GSAP funktioniert alles weiter) und die Scryfall-API (Kartenregister und Schaukasten). Ohne Internet bleibt der Rest der Seite voll nutzbar.

**Starten:** `index.html` im Browser öffnen (oder `python3 -m http.server` im Ordner).

## Struktur

| Datei | Inhalt |
|---|---|
| `index.html` | Seitengerüst; die deutschen Texte stehen als statischer Fallback darin (SEO, Lesen ohne JavaScript) |
| `app.js` | Rendering, Sprachumschalter, Lexikon-Suche, Deck-Planer |
| `magic.js` | Seiten-Tabs, Glut-Hintergrund, Zauberkreis, Scryfall-Kartenregister, Schaukasten |
| `data.js` | UI-Texte (`UI_STRINGS`, DE/EN), Farben, Kartentypen, Zugphasen, Commander-Daten, Tipps |
| `keywords.js` | Lexikon: alle 195 Schlüsselwortfähigkeiten, 71 Schlüsselwortaktionen, 66 Fähigkeitswörter (CR 6. Nov. 2026) + Varianten, vordefinierte Spielsteine, Marken, Bezeichnungen, Kartenarten, Anekdotenelemente |
| `og-image.jpg` | Vorschaubild für geteilte Links (1200×630) |
| `styles.css` | Basis-Layout und Komponenten im Rot-Schwarz-Theme |
| `theme.css` | Schrift, Tabs, Schaukasten, Kartenregister, Atmosphäre (liegt über `styles.css`) |
| `tools/sync-static.js` | Schreibt die deutschen Texte aus `data.js` in `index.html` |
| `tests/check.js` | Konsistenz-Prüfung (i18n, Daten, Presets, veraltete Begriffe, Maus-Effekte, Farbpalette) |

## Inhalte ändern

1. Text in `data.js` / `keywords.js` ändern (immer **DE und EN**).
2. `node tools/sync-static.js` — aktualisiert die statischen Texte in `index.html`.
3. `node tests/check.js` — muss grün sein.

Neues Schlüsselwort: Eintrag in `keywords.js` mit `de`, `en`, `alias` (umgangssprachliche Namen, die die Suche finden soll), `type` (`keyword` | `action` | `term` | `abilityword`), `cat`, `rule` (Regelnummer), `core` (`true` = Grundwissen mit Praxis-Tipp in `tip`, `false` = Register-Eintrag mit `tip: null`), `desc`. Optional: `scry` (eigene Scryfall-Suche für „Karten mit diesem Begriff“, `null` = keine) und `inCR: false` (Fähigkeitswort, das auf Karten steht, aber in 207.2c fehlt – z. B. „Verdorben“).

Bei neuen Magic-Sets: Comprehensive Rules (TXT bei Wizards) mit `keywords.js` abgleichen – auch 111.10 (Spielsteine), 122.1 (Marken) und Kapitel 7 (Bezeichnungen, Kartenarten). Anekdotenelemente (207.2d, z. B. „Meister-Ruf“) stehen in keiner Regel-Liste; sie tauchen nur im `keywords`-Feld einzelner Karten bei Scryfall auf. `tests/check.js` prüft die Anzahl (195/71/66) und schlägt an, wenn sie nicht mehr passt — Zahlen dort und im Text `sec3Note` dann mitziehen.

## Quellen und Stand

Deutsche Begriffe folgen den **Ausführlichen Regeln** (Stand 6. November 2026, deutsche Fassung auf magic.freizeitspieler.de). Beispiele, in denen Umgangssprache abweicht: Flugfähigkeit (nicht „Fliegen“), Verhüllt (Shroud), Anstacheln (Goad), Millen (Mill), Startphase, Abnötigen (Extort). Die Umgangssprache bleibt als `alias` über die Suche auffindbar.

Commander-Brackets und Game Changers werden von Wizards laufend angepasst (zuletzt als Beta mit Stand Februar 2026). Der Abschnitt „Regel 0“ verlinkt die offizielle Ankündigung — bitte bei größeren Änderungen dort gegenprüfen.

## Design-Entscheidungen

- **Keine Maus-Effekte:** keine Mauszeiger-Spur, kein Kippen/Skalieren/Holo-Glanz, kein Hover-Leuchten. Interaktive Elemente wechseln beim Hover höchstens die Farbe. Die Kartenanatomie reagiert auf Klick/Tippen/Tastatur. `tests/check.js` schlägt an, wenn ein Zeiger-Ereignis oder eine Hover-Bewegung zurückkehrt.
- **Rot-Schwarz:** Lila/Blau gibt es nur noch in den echten Mana-Symbolen (Blau, Schwarz); auch das prüft der Test.
- **Barrierefreiheit (WCAG 2.1 AA, geprüft mit axe-core):** Tastaturbedienung, sichtbarer Fokus, Fokus springt beim Tab-Wechsel auf die neue Überschrift, Dialog mit Fokusfalle, Kontraste ≥ 4,5:1, Eingabefeld-Rahmen ≥ 3:1.
- **Bewegung:** Schalter „Animationen anhalten“ im Header (WCAG 2.2.2) stoppt Glut, Zauberkreis, Schimmer und das automatische Weiterblättern; Standard folgt `prefers-reduced-motion`, die Wahl wird gespeichert.
- **Performance (gemessen: Scrollen 14 → 54–59 fps bei 1920×1080, Retina):** keine `backdrop-filter`-Unschärfe (außer Dialog), kein `mix-blend-mode`, keine animierten `filter: blur()`, kein `background-attachment: fixed`, keine Dauerdrehung großer Ebenen. Verlauf, Vignette und Körnung liegen in der festen Hintergrund-Ebene (`.ambient-bg`, `z-index: -2`) hinter Glut und Zauberkreis; die Glut zeichnet mit 30 fps. `tests/check.js` wacht über diese Regeln.
- **Lexikon → Kartenregister:** „Karten mit diesem Begriff“ sucht passende Karten bei Scryfall (`keyword:` bzw. Kartentext bei Fähigkeitswörtern).

*Fan-Projekt. Magic: The Gathering ist eine Marke von Wizards of the Coast.*
