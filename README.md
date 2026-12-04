# MTG Kompendium

Zweisprachiger (DE/EN) Lernleitfaden für Magic: The Gathering — Grundlagen, Zugablauf, Schlüsselwort-Lexikon, Commander-Deckbau-Planer und Quiz. Reine statische Seite: keine Abhängigkeiten, kein Build, keine externen Anfragen.

**Starten:** `index.html` im Browser öffnen (oder `python3 -m http.server` im Ordner).

## Struktur

| Datei | Inhalt |
|---|---|
| `index.html` | Seitengerüst; die deutschen Texte stehen als statischer Fallback darin (SEO, Lesen ohne JavaScript) |
| `app.js` | Rendering, Sprachumschalter, Suche, Deck-Planer, Quiz |
| `data.js` | UI-Texte (`UI_STRINGS`, DE/EN), Farben, Kartentypen, Zugphasen, Commander-Daten, Tipps |
| `keywords.js` | Lexikon (Schlüsselwörter, -aktionen, Regelbegriffe) |
| `quiz.js` | Quizfragen |
| `styles.css` | Rot-Schwarz-Theme |
| `tools/sync-static.js` | Schreibt die deutschen Texte aus `data.js` in `index.html` |
| `tests/check.js` | Konsistenz-Prüfung (i18n, Daten, Presets, Quiz, veraltete Begriffe) |

## Inhalte ändern

1. Text in `data.js` / `keywords.js` / `quiz.js` ändern (immer **DE und EN**).
2. `node tools/sync-static.js` — aktualisiert die statischen Texte in `index.html`.
3. `node tests/check.js` — muss grün sein.

Neues Schlüsselwort: Eintrag in `keywords.js` mit `de`, `en`, `alias` (umgangssprachliche Namen, die die Suche finden soll), `type` (`keyword` | `action` | `term` | `abilityword`), `cat`, `desc`, `tip`.

## Quellen und Stand

Deutsche Begriffe folgen den **Ausführlichen Regeln** (Stand 6. November 2026, deutsche Fassung auf magic.freizeitspieler.de). Beispiele, in denen Umgangssprache abweicht: Flugfähigkeit (nicht „Fliegen“), Verhüllt (Shroud), Anstacheln (Goad), Millen (Mill), Startphase, Abnötigen (Extort). Die Umgangssprache bleibt als `alias` über die Suche auffindbar.

Commander-Brackets und Game Changers werden von Wizards laufend angepasst (zuletzt als Beta mit Stand Februar 2026). Der Abschnitt „Regel 0“ verlinkt die offizielle Ankündigung — bitte bei größeren Änderungen dort gegenprüfen.

## Design-Entscheidungen

- Keine Maus-Bewegungseffekte: kein Anheben, Skalieren oder Hover-Umschalten von Inhalten. Interaktive Elemente zeigen nur einen Farbwechsel. Die Kartenanatomie reagiert auf Klick/Tippen/Tastatur.
- Tastaturbedienung und sichtbarer Fokus; Tabs mit Pfeiltasten; `prefers-reduced-motion` wird beachtet.

*Fan-Projekt. Magic: The Gathering ist eine Marke von Wizards of the Coast.*
