/* ============================================================
   MTG Kompendium — Zweisprachige Spieldaten (DE & EN)
   ============================================================ */

const MANA_SVGS = {
  W: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="4.6"/><path d="M12 1.5L13.4 5.5H10.6L12 1.5ZM12 22.5L10.6 18.5H13.4L12 22.5ZM1.5 12L5.5 10.6V13.4L1.5 12ZM22.5 12L18.5 13.4V10.6L22.5 12ZM4.6 4.6L8.2 6.4L6.4 8.2L4.6 4.6ZM19.4 19.4L15.8 17.6L17.6 15.8L19.4 19.4ZM19.4 4.6L17.6 8.2L15.8 6.4L19.4 4.6ZM4.6 19.4L6.4 15.8L8.2 17.6L4.6 19.4Z"/></svg>`,
  U: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2.2C12 2.2 5.5 10 5.5 14.8C5.5 18.7 8.4 21.6 12 21.6C15.6 21.6 18.5 18.7 18.5 14.8C18.5 10 12 2.2 12 2.2ZM9.6 16.5C8.9 15.7 8.7 14.4 9.1 13.1C9.4 14.4 10.1 15.6 11.2 16.6C10.5 17 10 16.9 9.6 16.5Z"/></svg>`,
  B: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2.5C7.6 2.5 4.5 5.6 4.5 9.8C4.5 12.1 5.6 14 7 15.2V18.5C7 19.3 7.7 20 8.5 20H15.5C16.3 20 17 19.3 17 18.5V15.2C18.4 14 19.5 12.1 19.5 9.8C19.5 5.6 16.4 2.5 12 2.5ZM9.2 12.2C8.1 12.2 7.3 11.3 7.3 10.2C7.3 9.1 8.1 8.2 9.2 8.2C10.3 8.2 11.1 9.1 11.1 10.2C11.1 11.3 10.3 12.2 9.2 12.2ZM12 15.3L10.9 13.2H13.1L12 15.3ZM14.8 12.2C13.7 12.2 12.9 11.3 12.9 10.2C12.9 9.1 13.7 8.2 14.8 8.2C15.9 8.2 16.7 9.1 16.7 10.2C16.7 11.3 15.9 12.2 14.8 12.2Z"/></svg>`,
  R: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M13.6 2.2C14.2 5.4 12.1 7.4 10.9 9.2C10.2 8 10 6.8 10.3 5.5C7.4 7.6 5.6 11 5.6 14.4C5.6 18.4 8.5 21.5 12.2 21.5C16.1 21.5 18.8 18.4 18.8 14.3C18.8 10.2 16.4 6.1 13.6 2.2ZM12.3 19C10.6 19 9.4 17.7 9.4 16C9.4 14.7 10.3 13.4 11.8 12.3C11.9 13.6 12.6 14.3 13.4 14.8C14.1 15.3 14.6 16 14.6 16.9C14.6 18.1 13.6 19 12.3 19Z"/></svg>`,
  G: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2.4C9.2 2.4 7.2 4.3 6.8 6.8C4.8 7.5 3.6 9.3 3.6 11.4C3.6 14 5.7 16 8.3 16H10.5V21H13.5V16H15.7C18.3 16 20.4 14 20.4 11.4C20.4 9.3 19.2 7.5 17.2 6.8C16.8 4.3 14.8 2.4 12 2.4Z"/></svg>`,
  C: `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 2.5L15.4 8.6L21.5 12L15.4 15.4L12 21.5L8.6 15.4L2.5 12L8.6 8.6L12 2.5Z"/></svg>`
};

const UI_STRINGS = {
  de: {
    pageTitle: "MTG Kompendium — Magic: The Gathering Grundlagen, Keywords & Commander",
    brandSub: "Grundlagen · Keywords DE/EN · Commander",
    navBasics: "Grundlagen",
    navTurn: "Zugablauf",
    navKeywords: "Schlüsselwörter",
    navCommander: "Commander",
    navTips: "Einsteiger-Tipps",
    navQuiz: "Quiz",
    heroBadge: "Für neue Planeswalker & Commander-Fans",
    heroTitle: 'Alles, was du für <span class="text-gold">Magic: The Gathering</span> wissen musst',
    heroLead: 'Von den 5 Farben des Manas über die exakten Zugphasen bis hin zum vollständigen <strong>Schlüsselwort-Lexikon (Deutsch &amp; Englisch)</strong> und einem praxisnahen <strong>Commander-Deckbau-Guide</strong>.',
    heroCtaKeywords: "Schlüsselwörter durchsuchen",
    heroCtaCommander: "Commander-Guide",
    heroCtaBasics: "Spielregeln lernen",
    statKeywords: "Keywords (DE & EN)",
    statColorsNum: "5 Farben",
    statColorsLabel: "WUBRG-System erklärt",
    statDeckNum: "100 Karten",
    statDeckLabel: "Commander-Planer",
    heroPanelKicker: "Arkaner Index · Schnellsuche",
    heroPanelTitle: "Was bedeutet …?",
    heroSearchPlaceholder: "z. B. Fliegen, Trample, Haste, Abwehr …",
    searchBtn: "Suchen",
    goldenRuleTitle: "Die goldene Magic-Regel",
    goldenRuleText: '<strong>Kartentext schlägt Grundregeln:</strong> Wenn auf einer Karte etwas steht, das den allgemeinen Spielregeln widerspricht (z. B. „Du hast kein maximales Handkartenlimit“), gilt immer die Karte.',
    sec1Tag: "Kapitel 1 · Das Fundament",
    sec1Title: "Grundlagen, Farben & Kartentypen",
    sec1Desc: 'In Magic schlüpfst du in die Rolle eines <em>Planeswalkers</em> (Weltenwanderers). Du nutzt Länder, um magische Energie (<strong>Mana</strong>) zu erzeugen, und wirkst damit Kreaturen und Zaubersprüche, um die Lebenspunkte deiner Gegner auf <strong>0</strong> zu bringen.',
    goal1Title: "Startleben & Sieg",
    goal1Text: 'Im normalen 1-gegen-1 (z. B. Standard) startest du mit <strong>20 Lebenspunkten</strong> und mindestens <strong>60 Karten</strong>. Im beliebten Mehrspieler-Format <strong>Commander</strong> sind es <strong>40 Lebenspunkte</strong> und exakt <strong>100 Karten</strong>.',
    goal2Title: "Starthand & Mulligan",
    goal2Text: 'Zu Beginn zieht jeder <strong>7 Karten</strong>. Hast du zu wenige oder zu viele Länder (ideal sind 2–4 Länder), kannst du einen <strong>Mulligan</strong> nehmen: Hand zurückmischen, 7 neue ziehen und für jeden Mulligan 1 Karte unter die Bibliothek legen (London Mulligan).',
    goal3Title: "Wie verliert man?",
    goal3Text: 'Du verlierst, wenn deine Lebenspunkte auf <strong>0 oder weniger</strong> fallen, du eine Karte aus einer <strong>leeren Bibliothek</strong> ziehen musst, du <strong>10 Giftmarken (Poison Counters)</strong> hast oder im Commander <strong>21 Kampfschaden</strong> durch denselben Kommandeur erhältst.',
    colorsTitle: "Die 5 Farben von Magic (WUBRG)",
    colorsDesc: "Klicke auf eine Farbe im Manarad oder in der Leiste, um ihre Philosophie, Stärken, Schwächen und typische Mechaniken zu entdecken.",
    wheelCaption: 'Benachbarte Farben sind <strong>verbündet</strong> (ähnliche Ziele); gegenüberliegende Farben sind <strong>Gegensätze</strong>.',
    anatomyHeading: "Aufbau einer Magic-Karte",
    anatomySub: "Fahre mit der Maus über die Bereiche oder tippe sie an, um jeden Teil einer Karte zu verstehen.",
    mockCardName: "Serra-Engel <small>(Serra Angel)</small>",
    mockCardType: "Kreatur — Engel",
    mockCardRules: "<strong>Fliegen</strong> <em>(Flying)</em>, <strong>Wachsamkeit</strong> <em>(Vigilance)</em>",
    mockCardFlavor: "„Geboren aus Licht, unermüdlich in der Wacht über die Schwachen.“",
    cardTypesHeading: "Die Kartentypen (Card Types)",
    cardTypesSub: "Alle wichtigen Kartentypen mit deutscher & englischer Bezeichnung und Timing-Regel.",
    zonesTitle: "Die Spielzonen (Zones)",
    zonesItems: [
      { title: "Bibliothek (Library)", desc: "Dein verdeckter Nachziehstapel. Du darfst ihn nicht einfach durchschauen." },
      { title: "Hand (Hand)", desc: "Deine Karten auf der Hand. Am Ende deines Zuges gilt meist ein Maximum von <strong>7 Karten</strong>." },
      { title: "Schlachtfeld (Battlefield)", desc: "Hier liegen bleibende Karten (<em>Permanents</em>): Länder, Kreaturen, Artefakte, Verzauberungen, Planeswalker." },
      { title: "Friedhof (Graveyard)", desc: "Dein offener Ablagestapel für benutzte Spontanzauber/Hexereien und zerstörte Kreaturen." },
      { title: "Exil (Exile)", desc: "„Ganz aus dem Spiel entfernt“ — Karten dort sind schwer zurückzuholen." },
      { title: "Kommandozone (Command Zone)", desc: "Im Commander-Format wartet hier dein Kommandeur." }
    ],
    stackTitle: "Der Stapel (The Stack) & Timing",
    stackIntro: 'Wenn jemand einen Zauberspruch wirkt oder eine Fähigkeit aktiviert, passiert sie <strong>nicht sofort</strong>, sondern wandert auf den <strong>Stapel</strong>.',
    stackTopBadge: "Wird ZUERST ausgeführt",
    stackTopText: "<strong>2. Reaktion:</strong> Gegenzauber / Schutz-Spontanzauber",
    stackArrow: "↑ „In Response“ darauf gespielt",
    stackBottomBadge: "Wird ZULETZT ausgeführt",
    stackBottomText: "<strong>1. Auslöser:</strong> Dein ursprünglicher Zauberspruch",
    stackNote: '<strong>LIFO-Prinzip (Last In, First Out):</strong> Was zuletzt auf den Stapel gelegt wird, wird zuerst verrechnet! Länder erzeugen Mana übrigens direkt ohne Stapel (<em>Manafähigkeiten</em>).',
    sec2Tag: "Kapitel 2 · Spielrhythmus",
    sec2Title: "Der genaue Zugablauf (Turn Structure)",
    sec2Desc: 'Jeder Zug in Magic folgt exakt derselben Reihenfolge aus <strong>5 Phasen</strong>. Klicke auf eine Phase, um zu sehen, was dort passiert und welche Profiregeln gelten.',
    prevPhase: "← Vorherige Phase",
    nextPhase: "Nächste Phase →",
    phaseNavLabel: "Navigation",
    sec3Tag: "Kapitel 3 · Lexikon (DE & EN)",
    sec3Title: "Schlüsselwörter & Mechaniken",
    sec3Desc: 'Viele Karten nutzen englische Begriffe in Community-Guides oder deutsche Begriffe auf gedruckten Karten. Durchsuche alle wichtigen Keywords mit exakter <strong>deutscher &amp; englischer Übersetzung</strong>, Regelklärung und Praxisbeispielen.',
    keywordSearchPlaceholder: "Suche nach Keyword (z. B. Fliegen, Flying, Abwehr, Ward, Mill, Trampel …)",
    allCategory: "Alle",
    resultsCount: (shown, total) => `${shown} von ${total} Begriffen`,
    emptyKeywordsTitle: "Keine passenden Schlüsselwörter gefunden.",
    emptyKeywordsSub: "Versuche einen anderen deutschen oder englischen Begriff (z. B. „Flying“, „Fliegen“, „Ward“, „Trample“).",
    tipPrefix: "Praxis-Tipp:",
    combosHeading: "Häufige Regel-Kombinationen (Wichtig zu wissen!)",
    combo1Title: "Todesberührung + Trampelschaden",
    combo1Sub: "Deathtouch + Trample",
    combo1Text: 'Da <strong>1 Schadenspunkt</strong> mit Todesberührung bereits als tödlich gilt, musst du jedem Blocker nur <strong>1 Schaden</strong> zuweisen — der gesamte restliche Schaden trampelt auf den Spieler durch!',
    combo2Title: "Erstschlag + Todesberührung",
    combo2Sub: "First Strike + Deathtouch",
    combo2Text: 'Deine Kreatur fügt ihren tödlichen Schaden im Erstschlag-Segment zu. Die blockende Kreatur stirbt sofort, <em>bevor</em> sie normalen Kampfschaden zurückgeben kann.',
    combo3Title: "Fluchsicher vs. Abwehr vs. Schutz",
    combo3Sub: "Hexproof vs. Ward vs. Protection",
    combo3Text: '<strong>Fluchsicher</strong> verbietet gegnerisches Anzielen komplett. <strong>Abwehr</strong> erlaubt es, kostet aber extra Mana/Leben. <strong>Massenvernichtung („Zerstöre alle Kreaturen“)</strong> zielt nicht und umgeht alle drei!',
    sec4Tag: "Kapitel 4 · Das beliebteste Format",
    sec4Title: "Commander (EDH) — Alles, worauf du achten musst",
    sec4Desc: 'Commander ist ein soziales <strong>4-Spieler-Format</strong> (Free-for-All) mit Fokus auf Kreativität, Synergien und epische Runden. Hier sind die Sonderregeln, typischen Fallen und der bewährte Deckbau-Leitfaden.',
    edhRule1Title: "100 Karten & Singleton",
    edhRule1Text: 'Dein Deck hat exakt <strong>100 Karten</strong> (1 Kommandeur + 99 andere). Jede Karte darf nur <strong>1×</strong> enthalten sein — einzige Ausnahme sind Standardländer (Ebene, Insel, Sumpf, Gebirge, Wald) und Karten, die es explizit erlauben.',
    edhRule2Title: "21 Kommandeur-Schaden",
    edhRule2Text: 'Zusätzlich zu den <strong>40 Lebenspunkten</strong> gilt: Erhält ein Spieler <strong>21 Kampfschaden</strong> von ein und demselben Kommandeur (auch über mehrere Züge hinweg), verliert er sofort! Lebensgewinn schützt davor nicht.',
    edhRule3Title: "Commander Tax (+2)",
    edhRule3Text: 'Jedes Mal, wenn du deinen Kommandeur aus der Kommandozone wirkst, kostet er zusätzlich <strong>{2} generisches Mana</strong> für jedes vorherige Wirken aus der Kommandozone (2, 4, 6 …). Stirbt er oder geht ins Exil, darfst du ihn zurück in die Kommandozone legen.',
    edhRule4Title: "Farbidentität (Color Identity)",
    edhRule4Text: 'Im Deck dürfen nur Karten sein, deren Farben in der <strong>Farbidentität</strong> deines Kommandeurs liegen. Dabei zählen nicht nur die Manakosten oben rechts, sondern <strong>alle Manasymbole im Regeltext</strong>!',
    identityTag: "Wichtige Anfänger-Falle",
    identityTitle: "Farbidentität ≠ Kartenfarbe!",
    identityText1: 'Ein Beispiel: Eine weiße Kreatur kostet nur weißes Mana, hat aber die Fähigkeit <em>„{R}: Diese Kreatur erhält +1/+0“</em>. Ihre <strong>Farbe</strong> ist Weiß, aber ihre <strong>Farbidentität</strong> ist Weiß-Rot! Sie darf also nur in Decks gespielt werden, deren Kommandeur sowohl Weiß als auch Rot hat.',
    identityText2: '<strong>Ausnahme Erinnerungstext (Reminder Text):</strong> Kursive Regelerklärungen in Klammern zählen <em>nicht</em> zur Farbidentität (bekanntestes Beispiel: <em>Erpressung / Extort</em> mit dem Hybrid-Symbol {W/B} in der Erklärung).',
    identityChips: [
      { ok: true, html: "✓ <strong>Standardländer:</strong> Nur solche passend zur Identität" },
      { ok: true, html: "✓ <strong>Farblose Artefakte (Sol Ring):</strong> Passen in jedes Deck" },
      { ok: false, html: "✕ <strong>Hybridsymbole ({U/G}):</strong> Brauchen BEIDE Farben im Kommandeur" },
      { ok: true, html: "✓ <strong>Erinnerungstext (Extort):</strong> Zählt nicht zur Farbidentität" }
    ],
    plannerTitle: "Interaktiver Commander-Deckbau-Planer (100 Karten)",
    plannerDesc: 'Das größte Anfänger-Problem ist zu wenig <strong>Mana-Beschleunigung (Ramp)</strong>, zu wenig <strong>Kartenziehen</strong> oder zu wenig <strong>Länder</strong>. Passe die Regler an oder lade ein Preset, um ein stabiles Deck-Skelett zu planen.',
    deckPerfect: "Perfekt! 1 Kommandeur + 99 Karten = 100 Karten.",
    deckMissing: (n) => `Es fehlen noch ${n} Karten bis 100 (inkl. 1 Kommandeur).`,
    deckOver: (n) => `Achtung: ${n} Karten zu viel! Maximal 100 erlaubt.`,
    fbLandsLow: "Zu wenige Länder (< 34): Risiko für Mana-Not in den ersten Zügen ist hoch.",
    fbLandsHigh: "Sehr viele Länder (> 40): Sinnvoll meist nur in speziellen Landfall-Decks.",
    fbLandsOk: "Länderzahl liegt im gesunden Wohlfühlbereich (34–40).",
    fbRampLow: "Wenig Ramp (< 8): Du könntest im Spieltempo hinterherhängen.",
    fbRampOk: "Solide Mana-Beschleunigung (Ramp).",
    fbDrawLow: "Wenig Kartenziehen (< 8): Im späten Spiel droht eine leere Hand.",
    fbDrawOk: "Genug Nachschub durch Kartenziehen.",
    fbRemovalLow: "Wenig Interaktion (< 8 Removal/Wipes): Gefährliche Karten der Gegner bleiben oft liegen.",
    fbRemovalOk: "Gute Balance aus Einzel-Entfernung und Massenvernichtung.",
    staplesTitle: "Bekannte Budget- & Pflicht-Karten (Beispiele)",
    staplesItems: [
      "<strong>Ramp:</strong> Sol Ring, Arcane Signet, Wayfarer’s Bauble, Rampant Growth, Signets / Talismans",
      "<strong>Länder:</strong> Command Tower, Exotic Orchard, Path of Ancestry, Evolving Wilds",
      "<strong>Removal:</strong> Swords to Plowshares, Beast Within, Generous Gift, Chaos Warp, Counterspell",
      "<strong>Board Wipes:</strong> Blasphemous Act, Wrath of God, Farewell, Austere Command"
    ],
    rule0Title: "Regel 0 (Rule Zero), Power-Level & Brackets",
    rule0Intro: 'Weil Commander kein strenges Turnierformat ist, gibt es die wichtigste soziale Regel: <strong>Sprecht vor dem Spiel 2 Minuten über eure Decks!</strong>',
    rule0Items: [
      "<strong>Precon / Einsteiger (Bracket 1–2):</strong> Unveränderte oder leicht verbesserte Starter-Decks, kaum Tutoren, keine schnellen Endlos-Kombos, Sieg über Kampfschaden um Zug 9–12+.",
      "<strong>Upgraded / Fokussiert (Bracket 3):</strong> Klare Strategie, bessere Manabasis, starke Synergien, gezielte Interaktion. Der beliebteste Bereich für Spielgruppen.",
      "<strong>High Power / cEDH (Bracket 4–5):</strong> Maximale Effizienz, „Free Spells“, Fast Mana, frühe Kombos (Zug 2–5). Nur wenn alle am Tisch dasselbe spielen wollen!",
      "<strong>Themen für Regel 0:</strong> Spielt jemand Endlos-Kombos, viele Extra-Züge, Landzerstörung (MLD) oder „Stax“ (Verbotskarten)? Vorher klären verhindert Frust."
    ],
    politicsTitle: "Multiplayer-Taktik & Tischpolitik",
    politicsItems: [
      "<strong>Bedrohungsanalyse (Threat Assessment):</strong> Entferne nicht reflexartig die erste Kreatur, die dich angreift. Schau, wer die meisten Karten zieht, das meiste Mana hat oder kurz vor einem Kombo-Sieg steht.",
      "<strong>Nicht zu früh der „Archenemy“ werden:</strong> Wer in Zug 3 alle überrennt, zieht das Removal aller drei Gegner auf sich. Manchmal ist es klüger, einen Trumpf auf der Hand zu halten.",
      "<strong>Deals am Tisch:</strong> Politik gehört zu Commander („Ich greife dich nicht an, wenn du dieses Artefakt zerstörst“). Halte dein Wort — sonst glaubt dir in zukünftigen Runden niemand mehr.",
      "<strong>Precon-Tipp zum Start:</strong> Ein aktuelles Wizards-Precon-Deck (ca. 40–55 €) ist der beste Einstieg. Tausche zuerst langsame, immer getappt kommende Länder und off-theme Karten gegen mehr Ramp & Card Draw."
    ],
    sec5Tag: "Kapitel 5 · Besser spielen ab Tag 1",
    sec5Title: "Wichtige Tipps & typische Anfängerfehler",
    sec5Desc: "Diese Gewohnheiten trennen Einsteiger von erfahrenen Spielern — leicht zu merken, sofort umsetzbar.",
    toolsHeading: "Praktisches Zubehör & kostenlose Online-Tools",
    toolsCols: [
      {
        title: "Ausstattung am Spieltisch",
        items: [
          "<strong>Kartenhüllen (Sleeves):</strong> Pflicht zum Schutz (z. B. Matte Sleeves, 100er-Pack für Commander).",
          "<strong>Würfel (W6 & W20):</strong> Für +1/+1-Marken, Loyalität und Lebenspunkte (oder eine Lebenspunkte-App).",
          "<strong>Spielsteine (Tokens):</strong> Zettel, leere Karten oder offizielle Tokens für Schatz-, Soldaten- oder Zombie-Tokens."
        ]
      },
      {
        title: "Kostenlos lernen (Digital)",
        items: [
          "<strong>Magic: The Gathering Arena:</strong> Kostenloses PC-/Mobile-Spiel mit perfektem Tutorial für Grundregeln & Stapel.",
          "<strong>SpellTable:</strong> Mit Webcam von zu Hause gegen Freunde Commander spielen."
        ]
      },
      {
        title: "Deckbau & Kartensuche",
        items: [
          "<strong>Scryfall:</strong> Die beste Kartensuchmaschine (inkl. offizieller deutscher/englischer Kartentexte & Rulings).",
          "<strong>EDHREC:</strong> Zeigt beliebte Synergien für jeden Kommandeur.",
          "<strong>Moxfield / Archidekt:</strong> Kostenlose Deckbuilder mit Manakurve & Test-Starthand."
        ]
      }
    ],
    sec6Tag: "Kapitel 6 · Wissenstest",
    sec6Title: "Regel-Check für Einsteiger",
    sec6Desc: "Teste dein Wissen zu Schlüsselwörtern, Timing und Commander-Regeln — mit sofortiger Auflösung.",
    quizResultTag: "Ergebnis",
    quizScoreTitle: (s, t, p) => `${s} von ${t} Fragen richtig (${p}%)`,
    quizVerdictPerf: "Perfekt! Du bist bereit für den Spieltisch!",
    quizVerdictGood: "Sehr gut — die wichtigsten Regeln sitzen!",
    quizVerdictStart: "Guter Anfang! Schau dir oben noch einmal die Schlüsselwörter & Zugphasen an.",
    quizRestart: "Quiz neu starten",
    quizProgress: (i, t) => `Frage ${i} von ${t}`,
    quizPoints: "Punkte:",
    quizRight: "Richtig!",
    quizWrong: "Nicht ganz:",
    quizChoosePrompt: "Wähle eine Antwort aus",
    quizNext: "Nächste Frage →",
    quizShowResult: "Auswertung zeigen",
    footerLeft: "<strong>MTG Kompendium</strong> — Interaktiver Leitfaden für Magic: The Gathering (Deutsch & Englisch)",
    footerRight: "Fan-Projekt für Lern- und Spielzwecke. Magic: The Gathering ist eine Marke von Wizards of the Coast.",
    manaLabels: {
      land: "Standardland",
      keywords: "Typische Schlüsselwörter",
      strengths: "Stärken im Spiel",
      weaknesses: "Schwächen & Lücken"
    }
  },
  en: {
    pageTitle: "MTG Compendium — Magic: The Gathering Basics, Keywords & Commander",
    brandSub: "Basics · Keywords EN/DE · Commander",
    navBasics: "Basics",
    navTurn: "Turn Order",
    navKeywords: "Keywords",
    navCommander: "Commander",
    navTips: "Beginner Tips",
    navQuiz: "Quiz",
    heroBadge: "For New Planeswalkers & Commander Players",
    heroTitle: 'Everything You Need to Know for <span class="text-gold">Magic: The Gathering</span>',
    heroLead: 'From the 5 colors of mana and exact turn phases to a complete <strong>bilingual Keyword Glossary (English &amp; German)</strong> and a hands-on <strong>Commander Deckbuilding Guide</strong>.',
    heroCtaKeywords: "Browse Keywords",
    heroCtaCommander: "Commander Guide",
    heroCtaBasics: "Learn the Rules",
    statKeywords: "Keywords (EN & DE)",
    statColorsNum: "5 Colors",
    statColorsLabel: "WUBRG Color Pie",
    statDeckNum: "100 Cards",
    statDeckLabel: "Commander Planner",
    heroPanelKicker: "Arcane Index · Quick Lookup",
    heroPanelTitle: "What does … mean?",
    heroSearchPlaceholder: "e.g. Flying, Fliegen, Trample, Ward, Haste …",
    searchBtn: "Search",
    goldenRuleTitle: "The Golden Rule of Magic",
    goldenRuleText: '<strong>Card text overrides game rules:</strong> Whenever a card directly contradicts the general rules (e.g., “You have no maximum hand size”), the card always wins.',
    sec1Tag: "Chapter 1 · The Foundation",
    sec1Title: "Basics, Colors & Card Types",
    sec1Desc: 'In Magic, you play as a <em>Planeswalker</em>. You tap lands to generate magical energy (<strong>Mana</strong>) and cast creatures and spells to reduce your opponents’ life totals to <strong>0</strong>.',
    goal1Title: "Starting Life & Winning",
    goal1Text: 'In standard 1v1 formats, you start with <strong>20 life</strong> and at least <strong>60 cards</strong>. In the popular multiplayer <strong>Commander</strong> format, you start with <strong>40 life</strong> and exactly <strong>100 cards</strong>.',
    goal2Title: "Opening Hand & Mulligan",
    goal2Text: 'Each player draws <strong>7 cards</strong> to start. If you have too few or too many lands (2–4 lands is ideal), you can take a <strong>Mulligan</strong>: shuffle back, draw 7, and put 1 card on the bottom of your library for each mulligan taken (London Mulligan).',
    goal3Title: "How Do You Lose?",
    goal3Text: 'You lose if your life drops to <strong>0 or less</strong>, you must draw from an <strong>empty library</strong>, you get <strong>10 Poison Counters</strong>, or in Commander you take <strong>21 combat damage</strong> from a single Commander.',
    colorsTitle: "The 5 Colors of Magic (WUBRG)",
    colorsDesc: "Click any color on the mana wheel or bar to explore its philosophy, strengths, weaknesses, and signature mechanics.",
    wheelCaption: 'Adjacent colors are <strong>allied</strong> (shared goals); opposite colors are <strong>enemies</strong>.',
    anatomyHeading: "Anatomy of a Magic Card",
    anatomySub: "Hover or tap any zone on the card to learn what each part means.",
    mockCardName: "Serra Angel <small>(Serra-Engel)</small>",
    mockCardType: "Creature — Angel",
    mockCardRules: "<strong>Flying</strong> <em>(Fliegen)</em>, <strong>Vigilance</strong> <em>(Wachsamkeit)</em>",
    mockCardFlavor: "“Born with wings of light and a sword of faith, this heavenly incarnation embodies both fury and purity.”",
    cardTypesHeading: "Card Types",
    cardTypesSub: "All core card types with English & German names and casting timing rules.",
    zonesTitle: "Game Zones",
    zonesItems: [
      { title: "Library (Bibliothek)", desc: "Your face-down draw deck. You cannot look through it unless an effect tells you to." },
      { title: "Hand (Hand)", desc: "Cards you are holding. At the end of your turn, the normal maximum hand size is <strong>7 cards</strong>." },
      { title: "Battlefield (Schlachtfeld)", desc: "Where <em>permanents</em> live: Lands, Creatures, Artifacts, Enchantments, and Planeswalkers." },
      { title: "Graveyard (Friedhof)", desc: "Your face-up discard pile for used instants/sorceries and destroyed creatures." },
      { title: "Exile (Exil)", desc: "Removed from the game — cards here are usually gone for good." },
      { title: "Command Zone (Kommandozone)", desc: "In Commander, this is where your Commander waits to be cast." }
    ],
    stackTitle: "The Stack & Timing",
    stackIntro: 'When someone casts a spell or activates an ability, it does <strong>not resolve immediately</strong> — it goes onto <strong>The Stack</strong>.',
    stackTopBadge: "Resolves FIRST",
    stackTopText: "<strong>2. Response:</strong> Counterspell / Protection Instant",
    stackArrow: "↑ Cast “In Response”",
    stackBottomBadge: "Resolves LAST",
    stackBottomText: "<strong>1. Original:</strong> Your initial spell",
    stackNote: '<strong>LIFO Rule (Last In, First Out):</strong> Whatever was put on the stack last resolves first! Note: Tapping lands for mana uses <em>mana abilities</em>, which skip the stack.',
    sec2Tag: "Chapter 2 · Game Rhythm",
    sec2Title: "Turn Structure (Phase by Phase)",
    sec2Desc: 'Every turn in Magic follows the exact same <strong>5-phase sequence</strong>. Click a phase to see each step and key tactical rules.',
    prevPhase: "← Previous Phase",
    nextPhase: "Next Phase →",
    phaseNavLabel: "Navigation",
    sec3Tag: "Chapter 3 · Glossary (EN & DE)",
    sec3Title: "Keywords & Mechanics",
    sec3Desc: 'Whether you play with English or German cards, search all essential keywords with exact <strong>English &amp; German translations</strong>, clear rules explanations, and practical tips.',
    keywordSearchPlaceholder: "Search keywords (e.g. Flying, Fliegen, Ward, Abwehr, Trample, Mill …)",
    allCategory: "All",
    resultsCount: (shown, total) => `${shown} of ${total} keywords`,
    emptyKeywordsTitle: "No matching keywords found.",
    emptyKeywordsSub: "Try another English or German term (e.g. “Flying”, “Fliegen”, “Ward”, “Trample”).",
    tipPrefix: "Pro Tip:",
    combosHeading: "Common Rule Interactions (Must-Know!)",
    combo1Title: "Deathtouch + Trample",
    combo1Sub: "Todesberührung + Trampelschaden",
    combo1Text: 'Because <strong>1 damage</strong> from Deathtouch counts as lethal, you only need to assign <strong>1 damage</strong> to each blocker — all remaining damage tramples over to the player!',
    combo2Title: "First Strike + Deathtouch",
    combo2Sub: "Erstschlag + Todesberührung",
    combo2Text: 'Your creature deals lethal damage during the First Strike step. The blocker dies immediately <em>before</em> it can deal regular combat damage back.',
    combo3Title: "Hexproof vs. Ward vs. Protection",
    combo3Sub: "Fluchsicher vs. Abwehr vs. Schutz",
    combo3Text: '<strong>Hexproof</strong> blocks opponent targeting completely. <strong>Ward</strong> allows targeting for an extra cost. <strong>Board wipes (“Destroy all creatures”)</strong> do not target and bypass all three!',
    sec4Tag: "Chapter 4 · Most Popular Format",
    sec4Title: "Commander (EDH) — Everything to Watch Out For",
    sec4Desc: 'Commander is a social <strong>4-player free-for-all</strong> format focused on creativity, synergy, and epic games. Here are the format rules, common pitfalls, and a proven deckbuilding template.',
    edhRule1Title: "100 Cards & Singleton",
    edhRule1Text: 'Your deck contains exactly <strong>100 cards</strong> (1 Commander + 99 others). Only <strong>1 copy</strong> of any card is allowed — except basic lands (Plains, Island, Swamp, Mountain, Forest) and cards that explicitly allow multiples.',
    edhRule2Title: "21 Commander Damage",
    edhRule2Text: 'Even with <strong>40 starting life</strong>: if a player takes <strong>21 combat damage</strong> from the same Commander over the course of the game, they lose immediately! Gaining life does not erase it.',
    edhRule3Title: "Commander Tax (+2)",
    edhRule3Text: 'Each time you cast your Commander from the Command Zone, it costs <strong>{2} more generic mana</strong> per previous cast from the Command Zone (2, 4, 6…). If it dies or is exiled, you may return it to the Command Zone.',
    edhRule4Title: "Color Identity",
    edhRule4Text: 'Every card in your deck must fit within your Commander’s <strong>Color Identity</strong>. That includes not just its mana cost, but <strong>every colored mana symbol in its rules text</strong>!',
    identityTag: "Common Beginner Trap",
    identityTitle: "Color Identity ≠ Card Color!",
    identityText1: 'Example: A white creature costs only white mana, but has the ability <em>“{R}: This creature gets +1/+0”</em>. Its <strong>color</strong> is White, yet its <strong>color identity</strong> is White-Red! It can only go in decks whose Commander includes both White and Red.',
    identityText2: '<strong>Reminder Text Exception:</strong> Italicized reminder text in parentheses does <em>not</em> count toward Color Identity (most famously <em>Extort</em> with its {W/B} reminder icon).',
    identityChips: [
      { ok: true, html: "✓ <strong>Basic Lands:</strong> Only types matching your Color Identity" },
      { ok: true, html: "✓ <strong>Colorless Artifacts (Sol Ring):</strong> Legal in every deck" },
      { ok: false, html: "✕ <strong>Hybrid Mana ({U/G}):</strong> Requires BOTH colors on your Commander" },
      { ok: true, html: "✓ <strong>Reminder Text (Extort):</strong> Does NOT count toward identity" }
    ],
    plannerTitle: "Interactive Commander Deck Planner (100 Cards)",
    plannerDesc: 'The #1 beginner mistake is running too little <strong>Ramp</strong>, too little <strong>Card Draw</strong>, or too few <strong>Lands</strong>. Adjust the sliders or load a preset to plan a balanced deck skeleton.',
    deckPerfect: "Perfect! 1 Commander + 99 cards = 100 cards.",
    deckMissing: (n) => `${n} more cards needed to reach 100 (including 1 Commander).`,
    deckOver: (n) => `Warning: ${n} cards too many! Maximum is 100.`,
    fbLandsLow: "Too few lands (< 34): High risk of getting mana-screwed early.",
    fbLandsHigh: "Very high land count (> 40): Usually only needed in Landfall decks.",
    fbLandsOk: "Land count is right in the sweet spot (34–40).",
    fbRampLow: "Low ramp (< 8): You may fall behind the table on mana.",
    fbRampOk: "Solid mana acceleration (Ramp).",
    fbDrawLow: "Low card draw (< 8): Risk of running out of gas in the late game.",
    fbDrawOk: "Healthy card draw engine.",
    fbRemovalLow: "Low interaction (< 8 removal/wipes): Opponents’ threats may stick unchecked.",
    fbRemovalOk: "Well-balanced single-target removal and board wipes.",
    staplesTitle: "Popular Budget & Format Staples (Examples)",
    staplesItems: [
      "<strong>Ramp:</strong> Sol Ring, Arcane Signet, Wayfarer’s Bauble, Rampant Growth, Signets / Talismans",
      "<strong>Lands:</strong> Command Tower, Exotic Orchard, Path of Ancestry, Evolving Wilds",
      "<strong>Removal:</strong> Swords to Plowshares, Beast Within, Generous Gift, Chaos Warp, Counterspell",
      "<strong>Board Wipes:</strong> Blasphemous Act, Wrath of God, Farewell, Austere Command"
    ],
    rule0Title: "Rule Zero, Power Level & Brackets",
    rule0Intro: 'Because Commander is a casual social format, follow the most important rule: <strong>Take 2 minutes before the game to talk about your decks!</strong>',
    rule0Items: [
      "<strong>Precon / Casual (Bracket 1–2):</strong> Unmodified or lightly upgraded starter decks, few tutors, no fast infinite combos, winning via combat around turns 9–12+.",
      "<strong>Upgraded / Focused (Bracket 3):</strong> Clear game plan, cleaner mana base, strong synergies, targeted interaction. The sweet spot for most playgroups.",
      "<strong>High Power / cEDH (Bracket 4–5):</strong> Maximum efficiency, free spells, fast mana, early combos (turns 2–5). Only when everyone at the table agrees!",
      "<strong>Rule 0 Topics:</strong> Does anyone run infinite combos, extra turns, mass land destruction (MLD), or heavy stax? Aligning upfront keeps games fun."
    ],
    politicsTitle: "Multiplayer Tactics & Table Politics",
    politicsItems: [
      "<strong>Threat Assessment:</strong> Don’t reflexively remove the first creature that attacks you. Watch who is drawing the most cards, ramping hardest, or assembling a combo.",
      "<strong>Don’t Become the Archenemy Too Early:</strong> Running away with the board on turn 3 invites 3 players’ removal onto you. Sometimes holding back a threat is smarter.",
      "<strong>Table Deals:</strong> Politics are part of Commander (“I won’t attack you if you blow up that artifact”). Keep your promises — credibility matters across games.",
      "<strong>Precon Tip to Start:</strong> A recent preconstructed Commander deck is the best entry point. Upgrade tap-lands and off-theme cards first, adding better ramp and card draw."
    ],
    sec5Tag: "Chapter 5 · Play Better From Day 1",
    sec5Title: "Essential Tips & Common Beginner Mistakes",
    sec5Desc: "These habits separate beginners from experienced players — easy to remember and immediately impactful.",
    toolsHeading: "Useful Gear & Free Online Tools",
    toolsCols: [
      {
        title: "Tabletop Essentials",
        items: [
          "<strong>Card Sleeves:</strong> Essential protection (e.g., matte 100-count packs for Commander).",
          "<strong>Dice (D6 & D20):</strong> For +1/+1 counters, loyalty, and life totals (or use a life-counter app).",
          "<strong>Tokens:</strong> Dry-erase cards or official tokens for Treasures, Soldiers, or Zombies."
        ]
      },
      {
        title: "Learn Free (Digital)",
        items: [
          "<strong>Magic: The Gathering Arena:</strong> Free PC/mobile game with an excellent tutorial for rules & the Stack.",
          "<strong>SpellTable:</strong> Play paper Commander with friends online using a webcam."
        ]
      },
      {
        title: "Deckbuilding & Card Search",
        items: [
          "<strong>Scryfall:</strong> Best card search engine (includes official EN/DE text & rulings).",
          "<strong>EDHREC:</strong> Shows top synergies for any Commander.",
          "<strong>Moxfield / Archidekt:</strong> Free deckbuilders with mana curves & sample opening hands."
        ]
      }
    ],
    sec6Tag: "Chapter 6 · Knowledge Check",
    sec6Title: "Beginner Rules Quiz",
    sec6Desc: "Test your knowledge of keywords, timing, and Commander rules — with instant explanations.",
    quizResultTag: "Results",
    quizScoreTitle: (s, t, p) => `${s} out of ${t} correct (${p}%)`,
    quizVerdictPerf: "Flawless! You are ready for the tabletop!",
    quizVerdictGood: "Great job — you have the core rules down!",
    quizVerdictStart: "Good start! Review the Keywords & Turn Structure above and try again.",
    quizRestart: "Restart Quiz",
    quizProgress: (i, t) => `Question ${i} of ${t}`,
    quizPoints: "Score:",
    quizRight: "Correct!",
    quizWrong: "Not quite:",
    quizChoosePrompt: "Pick an answer",
    quizNext: "Next Question →",
    quizShowResult: "See Results",
    footerLeft: "<strong>MTG Compendium</strong> — Interactive Guide for Magic: The Gathering (English & German)",
    footerRight: "Fan-made educational guide. Magic: The Gathering is a trademark of Wizards of the Coast.",
    manaLabels: {
      land: "Basic Land",
      keywords: "Signature Keywords",
      strengths: "Strengths",
      weaknesses: "Weaknesses"
    }
  }
};

const MANA_COLORS = [
  {
    id: "W",
    symbol: "W",
    pipClass: "pip-w",
    accent: "#f4ecc9",
    name: { de: "Weiß", en: "White" },
    land: { de: "Ebene", en: "Plains" },
    philosophy: {
      de: "Ordnung, Schutz, Gemeinschaft und Gerechtigkeit. Weiß schützt das eigene Team und stellt faire Regeln für alle auf.",
      en: "Order, protection, community, and justice. White shields its allies and enforces fair rules on the battlefield."
    },
    strengths: {
      de: "Kleine Kreaturen-Armeen (Tokens), Lebenspunkte gewinnen, Verzauberungen & Artefakte entfernen, Massenvernichtung (Board Wipes), Schutz-Effekte.",
      en: "Go-wide creature armies (tokens), lifegain, removing artifacts & enchantments, board wipes, and protection effects."
    },
    weaknesses: {
      de: "Schwächer beim direkten Kartenziehen und bei schneller Mana-Beschleunigung (Ramp).",
      en: "Less explosive raw card draw and fewer ways to ramp mana quickly."
    },
    keywords: {
      de: "Fliegen (Flying), Wachsamkeit (Vigilance), Lebensverknüpfung (Lifelink), Erstschlag (First Strike), Schutz (Protection)",
      en: "Flying, Vigilance, Lifelink, First Strike, Protection"
    }
  },
  {
    id: "U",
    symbol: "U",
    pipClass: "pip-u",
    accent: "#2383d6",
    name: { de: "Blau", en: "Blue" },
    land: { de: "Insel", en: "Island" },
    philosophy: {
      de: "Wissen, List, Kontrolle und Perfektion. Blau will alles wissen und den Spielverlauf exakt steuern.",
      en: "Knowledge, cunning, control, and perfection. Blue seeks total information and manipulates the flow of the game."
    },
    strengths: {
      de: "Kartenziehen, Zaubersprüche neutralisieren (Counterspells), Kreaturen auf die Hand zurückschicken (Bounce), Fliegende Kreaturen.",
      en: "Card draw, counterspells, bouncing permanents back to hand, and evasive flying creatures."
    },
    weaknesses: {
      de: "Kann bereits liegende Kreaturen oder Verzauberungen schwer dauerhaft zerstören; kleinere Kreaturen im frühen Kampf.",
      en: "Struggles to permanently destroy threats already on the battlefield; weaker early combat stats."
    },
    keywords: {
      de: "Fliegen (Flying), Aufblitzen (Flash), Hellsicht (Scry), Abwehr (Ward), Fluchsicher (Hexproof)",
      en: "Flying, Flash, Scry, Ward, Hexproof"
    }
  },
  {
    id: "B",
    symbol: "B",
    pipClass: "pip-b",
    accent: "#9a70cc",
    name: { de: "Schwarz", en: "Black" },
    land: { de: "Sumpf", en: "Swamp" },
    philosophy: {
      de: "Macht um jeden Preis. Schwarz nutzt eigene Lebenspunkte, eigene Kreaturen und den Friedhof als Ressource.",
      en: "Power at any cost. Black treats its own life total, creatures, and graveyard as expendable resources."
    },
    strengths: {
      de: "Direkte Kreaturenzerstörung, Karten aus dem Friedhof zurückholen (Reanimation), Karten suchen (Tutoren), Handkarten abwerfen lassen.",
      en: "Direct creature destruction, reanimation from the graveyard, tutors (deck searching), and hand disruption."
    },
    weaknesses: {
      de: "Sehr schwerfällig gegen Artefakte und viele Verzauberungen; bezahlt oft eigene Lebenspunkte.",
      en: "Struggles to remove artifacts and many enchantments; frequently pays life for effects."
    },
    keywords: {
      de: "Todesberührung (Deathtouch), Bedrohlich (Menace), Lebensverknüpfung (Lifelink), Opfern (Sacrifice)",
      en: "Deathtouch, Menace, Lifelink, Sacrifice"
    }
  },
  {
    id: "R",
    symbol: "R",
    pipClass: "pip-r",
    accent: "#df493e",
    name: { de: "Rot", en: "Red" },
    land: { de: "Gebirge", en: "Mountain" },
    philosophy: {
      de: "Freiheit, Leidenschaft, Geschwindigkeit und Chaos. Rot schlägt sofort zu, bevor der Gegner sich aufbauen kann.",
      en: "Freedom, passion, speed, and impulse. Red strikes fast and hard before opponents can stabilize."
    },
    strengths: {
      de: "Direkter Schaden (Burn) auf Kreaturen oder Spieler, schnelle Kreaturen mit Eile, Artefakte zerstören, temporäres Mana & Impuls-Ziehen.",
      en: "Direct damage (burn) to creatures or players, fast Haste attackers, artifact destruction, and impulse draw."
    },
    weaknesses: {
      de: "Kaum Möglichkeiten gegen Verzauberungen; geht im langen Spiel oft die Luft (Handkarten) aus.",
      en: "Almost no answers to enchantments; can run out of cards in long, grindy games."
    },
    keywords: {
      de: "Eile (Haste), Erstschlag (First Strike), Trampelschaden (Trample), Bedrohlich (Menace), Aufstacheln (Goad)",
      en: "Haste, First Strike, Trample, Menace, Goad"
    }
  },
  {
    id: "G",
    symbol: "G",
    pipClass: "pip-g",
    accent: "#28a05e",
    name: { de: "Grün", en: "Green" },
    land: { de: "Wald", en: "Forest" },
    philosophy: {
      de: "Natur, Wachstum, Instinkt und Überlegenheit. Grün sammelt schnell viel Mana und spielt die größten Kreaturen.",
      en: "Nature, growth, instinct, and strength. Green ramps mana rapidly and dominates with massive creatures."
    },
    strengths: {
      de: "Mana-Beschleunigung (Ramp durch zusätzliche Länder), riesige Kreaturen, Artefakte & Verzauberungen zerstören, +1/+1-Marken.",
      en: "Land ramp, oversized creatures, destroying artifacts & enchantments, and +1/+1 counter synergies."
    },
    weaknesses: {
      de: "Wenig direkte Kreaturenzerstörung ohne eigene Kreaturen („Kämpfen“), wenig Schutz vor Fliegern außer Reichweite.",
      en: "Relies on its own creatures (“Fight”) to remove opposing creatures; weak to flyers without Reach."
    },
    keywords: {
      de: "Trampelschaden (Trample), Reichweite (Reach), Wachsamkeit (Vigilance), Fluchsicher (Hexproof)",
      en: "Trample, Reach, Vigilance, Hexproof"
    }
  }
];

const CARD_ANATOMY = {
  "name-mana": {
    de: {
      title: "Kartenname & Manakosten (Name & Mana Cost)",
      text: "Links steht der Name (im Commander darf jeder Nicht-Standardland-Name nur 1× vorkommen). Rechts stehen die Manakosten: Eine Zahl wie {3} bedeutet beliebiges Mana; Symbole wie {W}{W} verlangen exakt weißes Mana."
    },
    en: {
      title: "Card Name & Mana Cost",
      text: "Top left shows the card name (in Commander, only 1 copy of each non-basic card name is allowed). Top right shows the mana cost: {3} can be paid with any mana, while {W}{W} requires two white mana."
    }
  },
  art: {
    de: {
      title: "Illustration (Artwork)",
      text: "Zeigt die Welt und Atmosphäre der Karte. Für die Spielregeln hat das Bild selbst keine Bedeutung."
    },
    en: {
      title: "Artwork",
      text: "Illustrates the lore and atmosphere of the card. The art itself has no effect on gameplay rules."
    }
  },
  typeline: {
    de: {
      title: "Typzeile & Editionssymbol (Type Line & Set Symbol)",
      text: "Links stehen Kartentyp und Untertyp (z. B. Kreatur — Engel). Rechts zeigt das Symbol die Edition und über die Farbe die Seltenheit: Schwarz = Common, Silber = Uncommon, Gold = Rare, Orange = Mythic."
    },
    en: {
      title: "Type Line & Set Symbol",
      text: "Shows card type and subtype (e.g., Creature — Angel). On the right, the set icon’s color shows rarity: Black = Common, Silver = Uncommon, Gold = Rare, Orange-Red = Mythic Rare."
    }
  },
  textbox: {
    de: {
      title: "Textbox & Geschmackstext (Rules Text & Flavor Text)",
      text: "Oben stehen die spielrelevanten Schlüsselwörter und Fähigkeiten. Darunter folgt manchmal ein kursiver Story-Satz (Flavor Text), der keine Regelwirkung hat."
    },
    en: {
      title: "Rules Text & Flavor Text",
      text: "The top section contains rules, keywords, and abilities. Below the divider line, italicized flavor text adds story lore with zero impact on rules."
    }
  },
  pt: {
    de: {
      title: "Stärke / Widerstandskraft (Power / Toughness)",
      text: "Steht nur bei Kreaturen (und Fahrzeugen). Die linke Zahl (Stärke) bestimmt den Kampfschaden, die rechte Zahl (Widerstandskraft), wie viel Schaden sie in einem Zug aushält."
    },
    en: {
      title: "Power / Toughness",
      text: "Appears on creatures (and Vehicles). Power (left) is the combat damage it deals; Toughness (right) is how much damage in one turn it takes to destroy it."
    }
  }
};

const CARD_TYPES = [
  {
    de: "Land",
    en: "Land",
    timing: { de: "1 pro Zug (Hauptphase)", en: "1 per turn (Main Phase)" },
    desc: {
      de: "Die Grundlage deines Spiels. Länder kosten kein Mana, sondern werden für Mana getappt (um 90° gedreht). Pro eigenem Zug darfst du normalerweise 1 Land ausspielen.",
      en: "Your mana foundation. Lands cost no mana to play; instead, you tap them (turn 90°) for mana. Normally you may play 1 land per turn."
    }
  },
  {
    de: "Kreatur",
    en: "Creature",
    timing: { de: "Hauptphase (Stapel leer)", en: "Main Phase (empty stack)" },
    desc: {
      de: "Deine Kämpfer zum Angreifen und Blocken. Neu ausgespielte Kreaturen haben im ersten Zug Einsatzverzögerung (Summoning Sickness), außer sie haben Eile (Haste).",
      en: "Your fighters for attacking and blocking. Newly entered creatures have Summoning Sickness on their first turn unless they have Haste."
    }
  },
  {
    de: "Spontanzauber",
    en: "Instant",
    timing: { de: "Jederzeit (wenn Priorität)", en: "Anytime (with priority)" },
    desc: {
      de: "Extrem flexibel! Kann auch im Zug der Gegner oder mitten im Kampf als Reaktion auf dem Stapel gespielt werden. Landet danach im Friedhof.",
      en: "Maximum flexibility! Can be cast during opponents’ turns or mid-combat in response on the stack, then goes to the graveyard."
    }
  },
  {
    de: "Hexerei",
    en: "Sorcery",
    timing: { de: "Eigene Hauptphase", en: "Your Main Phase" },
    desc: {
      de: "Mächtige Einmal-Effekte, die du nur in deiner eigenen Hauptphase wirken kannst, während der Stapel leer ist. Danach ab in den Friedhof.",
      en: "One-shot spells you can only cast during your own Main Phase while the stack is empty. Goes to the graveyard afterward."
    }
  },
  {
    de: "Verzauberung",
    en: "Enchantment",
    timing: { de: "Eigene Hauptphase", en: "Your Main Phase" },
    desc: {
      de: "Bleibt dauerhaft auf dem Schlachtfeld und verändert Regeln oder stärkt Kreaturen. Untertyp „Aura“ wird direkt an ein Ziel angelegt.",
      en: "Stays on the battlefield permanently, altering game rules or buffing creatures. “Auras” attach directly to a chosen target."
    }
  },
  {
    de: "Artefakt",
    en: "Artifact",
    timing: { de: "Eigene Hauptphase", en: "Your Main Phase" },
    desc: {
      de: "Magische Gegenstände, meist farblos. Wichtig im Commander als Mana-Steine (z. B. Sol Ring) oder als Ausrüstung (Equipment) für Kreaturen.",
      en: "Magical objects, usually colorless. Crucial in Commander as mana rocks (like Sol Ring) or Equipment attached to creatures."
    }
  },
  {
    de: "Planeswalker",
    en: "Planeswalker",
    timing: { de: "Eigene Hauptphase", en: "Your Main Phase" },
    desc: {
      de: "Verbündete mit Loyalitätsmarken. Einmal pro eigenem Zug darfst du eine ihrer (+ / -) Loyalitätsfähigkeiten aktivieren. Gegner können sie direkt angreifen!",
      en: "Allies with loyalty counters. Once per turn on your Main Phase you may activate one (+/-) loyalty ability. Opponents can attack them directly!"
    }
  },
  {
    de: "Legendär (Übertyp)",
    en: "Legendary",
    timing: { de: "Legendenregel", en: "Legend Rule" },
    desc: {
      de: "Du darfst von einer legendären Karte mit demselben Namen immer nur 1 Exemplar gleichzeitig kontrollieren. Legendäre Kreaturen können im Commander dein Anführer sein.",
      en: "You can only control 1 permanent with a given legendary name at a time. Legendary creatures can lead your deck as your Commander."
    }
  }
];

const TURN_PHASES = [
  {
    num: { de: "Phase 1", en: "Phase 1" },
    de: "Beginnphase",
    en: "Beginning Phase",
    summary: {
      de: "Du machst deine Karten wieder einsatzbereit und ziehst deine Karte für den Zug.",
      en: "You refresh your tapped permanents and draw your card for the turn."
    },
    steps: [
      {
        name: { de: "1. Enttappen (Untap Step)", en: "1. Untap Step" },
        desc: {
          de: "Alle deine getappten Länder, Kreaturen und Artefakte werden wieder senkrecht gedreht (enttappt). In diesem Schritt darf niemand Zauber wirken.",
          en: "Turn all your tapped lands, creatures, and artifacts upright again. Nobody receives priority to cast spells here."
        }
      },
      {
        name: { de: "2. Versorgungssegment (Upkeep Step)", en: "2. Upkeep Step" },
        desc: {
          de: "Ausgelöste Fähigkeiten („Zu Beginn deines Versorgungssegments …“) gehen hier auf den Stapel. Danach darf auf Spontanzauber-Tempo reagiert werden.",
          en: "“At the beginning of your upkeep…” triggers go on the stack here, followed by a round of instant-speed priority."
        }
      },
      {
        name: { de: "3. Ziehsegment (Draw Step)", en: "3. Draw Step" },
        desc: {
          de: "Du ziehst 1 Karte von deiner Bibliothek (Ausnahme: Der allererste Spieler im 1-gegen-1 überspringt im 1. Zug das Ziehen; im 4-Spieler-Commander ziehen alle!).",
          en: "Draw 1 card from your library (exception: in 1v1, the starting player skips their turn-1 draw; in 4-player Commander, everyone draws!)."
        }
      }
    ],
    tipTitle: { de: "Wichtig für Einsteiger", en: "Beginner Reminder" },
    tipText: {
      de: "Reihenfolge merken: Erst Enttappen, dann Upkeep, dann Ziehen! So vergisst du keine „Upkeep“-Trigger, bevor du deine Karte ziehst.",
      en: "Remember the order: Untap → Upkeep → Draw! That way you won’t forget upkeep triggers before drawing."
    }
  },
  {
    num: { de: "Phase 2", en: "Phase 2" },
    de: "1. Hauptphase",
    en: "Precombat Main Phase",
    summary: {
      de: "Dein erstes Fenster für Länder, Kreaturen, Hexereien, Artefakte, Verzauberungen und Planeswalker.",
      en: "Your first window to play a land and cast creatures, sorceries, artifacts, enchantments, and planeswalkers."
    },
    steps: [
      {
        name: { de: "Länder & langsame Zauber spielen", en: "Play Lands & Sorcery-Speed Spells" },
        desc: {
          de: "Spiele hier dein Land für den Zug, wenn du das Mana sofort im Kampf brauchst, oder wirke Kreaturen mit Eile (Haste).",
          en: "Play your land here if you need the mana for combat, or cast creatures with Haste that want to attack right away."
        }
      },
      {
        name: { de: "Taktische Frage", en: "Tactical Choice" },
        desc: {
          de: "Alles, was nicht vor dem Kampf nötig ist (z. B. eine Kreatur ohne Eile), hebst du dir besser für die 2. Hauptphase auf!",
          en: "Anything not needed for combat (like a creature without Haste) is usually better held until your 2nd Main Phase!"
        }
      }
    ],
    tipTitle: { de: "Profi-Gewohnheit", en: "Pro Habit" },
    tipText: {
      de: "Halte dein Mana vor dem Angriff offen! Dann müssen deine Gegner beim Blocken fürchten, dass du einen Spontanzauber zur Verstärkung auf der Hand hast.",
      en: "Keep your mana open before combat! Opponents have to respect potential combat tricks or removal while blocking."
    }
  },
  {
    num: { de: "Phase 3", en: "Phase 3" },
    de: "Kampfphase",
    en: "Combat Phase",
    summary: {
      de: "Hier greifen deine Kreaturen gegnerische Spieler, Planeswalker oder Schlachten an.",
      en: "Your creatures attack opposing players, Planeswalkers, or Battles."
    },
    steps: [
      {
        name: { de: "1. Kampfbeginn (Beginning of Combat)", en: "1. Beginning of Combat" },
        desc: {
          de: "Letzte Chance für Gegner, deine Kreaturen zu tappen, bevor sie als Angreifer deklariert werden.",
          en: "Last chance for opponents to tap down your creatures before attackers are declared."
        }
      },
      {
        name: { de: "2. Angreifer deklarieren (Declare Attackers)", en: "2. Declare Attackers" },
        desc: {
          de: "Du wählst alle angreifenden Kreaturen gleichzeitig und tappst sie (außer bei Wachsamkeit/Vigilance). Du greifst direkt Spieler oder Planeswalker an — niemals direkt eine einzelne Kreatur!",
          en: "Choose all attackers at once and tap them (unless they have Vigilance). You attack players or planeswalkers — never individual creatures directly!"
        }
      },
      {
        name: { de: "3. Blocker deklarieren (Declare Blockers)", en: "3. Declare Blockers" },
        desc: {
          de: "Der verteidigende Spieler bestimmt, welche seiner ungetappten Kreaturen welche Angreifer abfangen. Mehrere Blocker gegen einen Angreifer sind erlaubt.",
          en: "The defending player assigns any of their untapped creatures to intercept attackers. Multiple blockers on one attacker are allowed."
        }
      },
      {
        name: { de: "4. Kampfschaden (Combat Damage)", en: "4. Combat Damage" },
        desc: {
          de: "Erst schlagen Kreaturen mit Erstschlag/Doppelschlag zu, danach in einem zweiten Schritt alle übrigen. Ungeblockte Angreifer fügen dem Spieler/Planeswalker Schaden zu.",
          en: "First Strike / Double Strike creatures deal damage first, then everyone else in a second step. Unblocked attackers hit the defending player or planeswalker."
        }
      }
    ],
    tipTitle: { de: "Häufiger Irrtum", en: "Common Myth" },
    tipText: {
      de: "In Magic greifst du NICHT gegnerische Kreaturen an. Du greifst den Spieler an, und der Verteidiger entscheidet, ob und wie er blockt!",
      en: "You do NOT attack opposing creatures in Magic. You attack the player, and the defender chooses whether and how to block!"
    }
  },
  {
    num: { de: "Phase 4", en: "Phase 4" },
    de: "2. Hauptphase",
    en: "Postcombat Main Phase",
    summary: {
      de: "Nach dem Kampf baust du dein Board mit deinem restlichen Mana weiter aus.",
      en: "Develop your board after combat using your remaining mana."
    },
    steps: [
      {
        name: { de: "Kreaturen & Hexereien ausspielen", en: "Cast Postcombat Threats" },
        desc: {
          de: "Spiele jetzt Kreaturen ohne Eile, Artefakte, Verzauberungen oder ein noch nicht gelegtes Land für diesen Zug aus.",
          en: "Cast creatures without Haste, artifacts, enchantments, or your land for the turn if you haven’t played one yet."
        }
      },
      {
        name: { de: "Sicherer bauen", en: "Play With Full Info" },
        desc: {
          de: "Da der Kampf vorbei ist, weißt du genau, wie viele Blocker und Lebenspunkte du noch brauchst.",
          en: "Since combat is over, you know exactly how many blockers and how much life you still need."
        }
      }
    ],
    tipTitle: { de: "Warum Phase 4 so stark ist", en: "Why Phase 4 Matters" },
    tipText: {
      de: "Wenn du erst nach dem Kampf deine teuren Karten spielst, kannst du im Kampf noch mit offenem Mana bluffen oder auf gegnerische Blocker reagieren.",
      en: "Waiting until after combat lets you bluff instant-speed spells and react to blocks before spending your mana."
    }
  },
  {
    num: { de: "Phase 5", en: "Phase 5" },
    de: "Endphase",
    en: "Ending Phase",
    summary: {
      de: "Der Zug klingt aus, temporäre Effekte enden und Schaden wird geheilt.",
      en: "The turn wraps up, temporary effects wear off, and damage clears."
    },
    steps: [
      {
        name: { de: "1. Endsegment (End Step)", en: "1. End Step" },
        desc: {
          de: "Fähigkeiten wie „Zu Beginn des Endsegments …“ lösen aus. Hier ist auch der beste Zeitpunkt, gegnerische Spontanzauber zu spielen, bevor dein Zug beginnt.",
          en: "“At the beginning of the end step…” abilities trigger. This is also the prime window to cast instants on an opponent’s turn right before yours starts."
        }
      },
      {
        name: { de: "2. Aufräumsegment (Cleanup Step)", en: "2. Cleanup Step" },
        desc: {
          de: "Hast du mehr als 7 Karten auf der Hand, wirfst du auf 7 ab. Sämtlicher Schaden auf Kreaturen wird geheilt und „bis zum Ende des Zuges“-Effekte enden.",
          en: "Discard down to 7 cards if you have more. All damage marked on creatures is removed and “until end of turn” effects end."
        }
      }
    ],
    tipTitle: { de: "Das Ende-des-Zuges-Fenster", en: "The End-Step Window" },
    tipText: {
      de: "Spontanzauber (z. B. Kartenziehen oder Entfernen einer Gefahr) spielt man idealerweise erst im Endsegment des Gegners direkt vor dem eigenen Zug!",
      en: "Ideally cast instant-speed card draw or removal during the end step of the opponent right before your turn!"
    }
  }
];

const KEYWORDS = [
  {
    de: "Fliegen",
    en: "Flying",
    category: { de: "Kampf & Ausweichen", en: "Combat & Evasion" },
    desc: {
      de: "Eine Kreatur mit Fliegen kann nur von anderen Kreaturen mit Fliegen oder Reichweite (Reach) geblockt werden.",
      en: "A creature with Flying can only be blocked by other creatures with Flying or Reach."
    },
    tip: {
      de: "Eines der wichtigsten Schlüsselwörter, um in Commander oder Limited verlässlich Schaden durchzubringen.",
      en: "One of the most reliable ways to push combat damage through stalled ground boards."
    }
  },
  {
    de: "Reichweite",
    en: "Reach",
    category: { de: "Kampf & Ausweichen", en: "Combat & Evasion" },
    desc: {
      de: "Diese Kreatur kann Kreaturen mit Fliegen blocken, obwohl sie selbst nicht fliegt.",
      en: "This creature can block creatures with Flying, even though it doesn’t fly itself."
    },
    tip: {
      de: "Achtung: Reichweite hilft nur beim Blocken! Beim Angreifen kann sie von normalen Bodenkreaturen geblockt werden.",
      en: "Note: Reach only works on defense! When attacking, it can still be blocked by ground creatures."
    }
  },
  {
    de: "Erstschlag",
    en: "First Strike",
    category: { de: "Kampf & Ausweichen", en: "Combat & Evasion" },
    desc: {
      de: "Fügt im Kampf ihren Schaden vor Kreaturen ohne Erstschlag zu. Stirbt der Gegner dadurch, teilt er keinen Kampfschaden mehr aus.",
      en: "Deals combat damage before creatures without First Strike. If the opposing creature dies, it deals no damage back."
    },
    tip: {
      de: "Hervorragend in der Verteidigung und in Kombination mit Todesberührung (Deathtouch).",
      en: "Excellent on defense and lethal when paired with Deathtouch."
    }
  },
  {
    de: "Doppelschlag",
    en: "Double Strike",
    category: { de: "Kampf & Ausweichen", en: "Combat & Evasion" },
    desc: {
      de: "Fügt Kampfschaden sowohl im Erstschlag-Segment als auch im normalen Kampfschadens-Segment zu — also zweimal!",
      en: "Deals both First Strike and regular combat damage — hitting twice in a single combat!"
    },
    tip: {
      de: "Verdoppelt Effekte wie „Immer wenn diese Kreatur einem Spieler Kampfschaden zufügt …“ und Kommandeur-Schaden.",
      en: "Triggers “Whenever this creature deals combat damage to a player…” abilities twice and doubles Commander damage."
    }
  },
  {
    de: "Todesberührung",
    en: "Deathtouch",
    category: { de: "Kampf & Ausweichen", en: "Combat & Evasion" },
    desc: {
      de: "Jede beliebige Menge Schaden (schon 1 Punkt!), die diese Kreatur einer anderen Kreatur zufügt, reicht aus, um sie zu zerstören.",
      en: "Any amount of damage (even 1!) this creature deals to another creature is enough to destroy it."
    },
    tip: {
      de: "Wirkt auch bei Nicht-Kampfschaden, wenn eine Karte z. B. „fügt 1 Schaden zu“ oder „kämpft“ sagt!",
      en: "Works with noncombat damage too (such as ping effects or Fight spells)!"
    }
  },
  {
    de: "Trampelschaden",
    en: "Trample",
    category: { de: "Kampf & Ausweichen", en: "Combat & Evasion" },
    desc: {
      de: "Wenn diese Kreatur mehr Kampfschaden austeilt, als nötig ist, um alle Blocker tödlich zu verletzen, geht der überschüssige Schaden auf den verteidigenden Spieler oder Planeswalker.",
      en: "If this creature assigns lethal damage to all its blockers, any excess combat damage carries over to the defending player or planeswalker."
    },
    tip: {
      de: "Wird der Blocker vor dem Schaden geopfert oder zerstört, geht der gesamte Trampelschaden durch!",
      en: "If the blocker is sacrificed or removed before damage, all of the Trample damage hits the player!"
    }
  },
  {
    de: "Lebensverknüpfung",
    en: "Lifelink",
    category: { de: "Kampf & Ausweichen", en: "Combat & Evasion" },
    desc: {
      de: "Schaden, den diese Kreatur verursacht (im Kampf oder durch Fähigkeiten), lässt dich gleichzeitig genauso viele Lebenspunkte dazugewinnen.",
      en: "Damage dealt by this source (in combat or via abilities) also causes you to gain that much life simultaneously."
    },
    tip: {
      de: "Wird gleichzeitig mit dem Schaden verrechnet und benutzt nicht den Stapel.",
      en: "Lifelink life gain happens simultaneously with damage and doesn’t use the stack."
    }
  },
  {
    de: "Wachsamkeit",
    en: "Vigilance",
    category: { de: "Kampf & Ausweichen", en: "Combat & Evasion" },
    desc: {
      de: "Greift an, ohne getappt zu werden. Dadurch bleibt die Kreatur im Zug der Gegner als Blocker (oder für Tap-Fähigkeiten) bereit.",
      en: "Attacking doesn’t cause this creature to tap, leaving it ready to block or use tap abilities afterward."
    },
    tip: {
      de: "Extrem wertvoll im 4-Spieler-Commander, weil nach deinem Angriff noch 3 Gegner am Zug sind!",
      en: "Huge in 4-player Commander since three opponents get a turn after you attack!"
    }
  },
  {
    de: "Eile",
    en: "Haste",
    category: { de: "Kampf & Ausweichen", en: "Combat & Evasion" },
    desc: {
      de: "Ignoriert Einsatzverzögerung: Die Kreatur kann im selben Zug angreifen und {T}-Fähigkeiten aktivieren, in dem sie ins Spiel kommt.",
      en: "Ignores Summoning Sickness: can attack and use {T} tap abilities the very turn it enters the battlefield."
    },
    tip: {
      de: "Macht Überraschungsangriffe nach Massenvernichtungen besonders gefährlich.",
      en: "Makes surprise attacks right after board wipes especially dangerous."
    }
  },
  {
    de: "Bedrohlich",
    en: "Menace",
    category: { de: "Kampf & Ausweichen", en: "Combat & Evasion" },
    desc: {
      de: "Kann nur von zwei oder mehr Kreaturen gleichzeitig geblockt werden. Ein einzelner Blocker reicht nicht aus.",
      en: "Can’t be blocked except by two or more creatures at once. A single blocker isn’t enough."
    },
    tip: {
      de: "Zwingt Gegner zu unvorteilhaften Doppelblocks oder lässt früh Schaden durch.",
      en: "Forces awkward double-blocks or sneaks early damage through."
    }
  },
  {
    de: "Verteidiger",
    en: "Defender",
    category: { de: "Kampf & Ausweichen", en: "Combat & Evasion" },
    desc: {
      de: "Eine Kreatur mit Verteidiger (oft Mauern/Walls) kann niemals angreifen, sondern nur blocken.",
      en: "A creature with Defender (often Walls) cannot attack — it can only block."
    },
    tip: {
      de: "Manche Kommandeure (z. B. Arcades) erlauben es Verteidigern trotzdem anzugreifen.",
      en: "Some Commanders (like Arcades) let Defenders attack anyway."
    }
  },
  {
    de: "Bravour",
    en: "Prowess",
    category: { de: "Kampf & Ausweichen", en: "Combat & Evasion" },
    desc: {
      de: "Immer wenn du einen Nicht-Kreatur-Zauberspruch wirkst (Spontanzauber, Hexerei, Artefakt, Verzauberung, Planeswalker), erhält diese Kreatur +1/+1 bis zum Ende des Zuges.",
      en: "Whenever you cast a noncreature spell (instant, sorcery, artifact, enchantment, planeswalker), this creature gets +1/+1 until end of turn."
    },
    tip: {
      de: "Löst beim Wirken aus — der Bonus greift also, bevor der Zauberspruch verrechnet wird.",
      en: "Triggers on cast, so the +1/+1 resolves before your spell does."
    }
  },
  {
    de: "Fluchsicher",
    en: "Hexproof",
    category: { de: "Schutz & Interaktion", en: "Protection & Interaction" },
    desc: {
      de: "Kann nicht das Ziel von Zaubersprüchen oder Fähigkeiten deiner Gegner sein. Du selbst darfst deine Kreatur weiterhin anzielen (z. B. mit Ausrüstung oder Auren).",
      en: "Can’t be the target of spells or abilities your opponents control. You can still target your own creature."
    },
    tip: {
      de: "Schützt NICHT vor Karten ohne das Wort „Ziel/Bestimmen“ (z. B. „Zerstöre alle Kreaturen“).",
      en: "Does NOT protect against non-targeting effects like “Destroy all creatures”."
    }
  },
  {
    de: "Abwehr X",
    en: "Ward X",
    category: { de: "Schutz & Interaktion", en: "Protection & Interaction" },
    desc: {
      de: "Immer wenn diese Karte das Ziel eines gegnerischen Zaubers oder einer Fähigkeit wird, wird dieser neutralisiert, es sei denn, der Gegner bezahlt die Abwehr-Kosten (z. B. {2} Mana oder Lebenspunkte).",
      en: "Whenever this permanent becomes the target of a spell or ability an opponent controls, counter it unless that player pays the Ward cost."
    },
    tip: {
      de: "Achtung: Im Gegensatz zu Fluchsicher ist Abwehr eine ausgelöste Fähigkeit. Ein Zauber mit „Kann nicht neutralisiert werden“ umgeht Abwehr!",
      en: "Unlike Hexproof, Ward is a triggered ability — spells that “can’t be countered” ignore Ward!"
    }
  },
  {
    de: "Schleier",
    en: "Shroud",
    category: { de: "Schutz & Interaktion", en: "Protection & Interaction" },
    desc: {
      de: "Älterer Vorläufer von Fluchsicher: Kann von NIEMANDEM angezielt werden — auch nicht von dir selbst!",
      en: "Older predecessor to Hexproof: can’t be targeted by ANY spells or abilities — not even your own!"
    },
    tip: {
      de: "Auf Klassikern wie „Lightning Greaves“ (Blitzschienen) sehr verbreitet: Zum Umrüsten erst die Schienen auf eine andere Kreatur legen.",
      en: "Common on classics like Lightning Greaves: move the Greaves onto another creature first if you want to target this one."
    }
  },
  {
    de: "Unzerstörbar",
    en: "Indestructible",
    category: { de: "Schutz & Interaktion", en: "Protection & Interaction" },
    desc: {
      de: "Kann nicht durch Schaden oder „Zerstöre“-Effekte (z. B. Zorn Gottes) zerstört werden.",
      en: "Damage and effects that say “destroy” (like Wrath of God) don’t destroy this permanent."
    },
    tip: {
      de: "Wie wird man es trotzdem los? Durch Ins-Exil-Schicken (Exile), Opfern (Sacrifice), Zurück-auf-die-Hand oder indem man die Widerstandskraft mit -X/-X auf 0 senkt!",
      en: "Still removable via Exile, Sacrifice, bounce to hand, or reducing toughness to 0 with -X/-X!"
    }
  },
  {
    de: "Schutz vor [X]",
    en: "Protection from [X]",
    category: { de: "Schutz & Interaktion", en: "Protection & Interaction" },
    desc: {
      de: "Eselsbrücke „D.E.B.T.“: Kein Schaden (Damage), keine Auren/Ausrüstung (Enchant/Equip), kein Blocken (Block) und kein Anzielen (Target) durch Quellen der Eigenschaft [X].",
      en: "Remember “D.E.B.T.”: Can’t be Damaged, Enchanted/Equipped, Blocked, or Targeted by anything with quality [X]."
    },
    tip: {
      de: "Auch hier gilt: Globale Effekte ohne Ziel und ohne Schaden (z. B. „Alle Kreaturen erhalten -2/-2“) wirken trotzdem!",
      en: "Non-targeting, non-damage board wipes (like “All creatures get -2/-2”) still affect it!"
    }
  },
  {
    de: "Aufblitzen",
    en: "Flash",
    category: { de: "Schutz & Interaktion", en: "Protection & Interaction" },
    desc: {
      de: "Du darfst diese Karte (z. B. Kreatur oder Verzauberung) jederzeit spielen, als wäre sie ein Spontanzauber.",
      en: "You may cast this spell any time you could cast an instant."
    },
    tip: {
      de: "Ermöglicht Überraschungsblocker im gegnerischen Angriff oder das Ausspielen am Ende des gegnerischen Zuges.",
      en: "Great for ambush blockers in combat or deploying threats right before your turn."
    }
  },
  {
    de: "Hellsicht X",
    en: "Scry X",
    category: { de: "Karten & Bibliothek", en: "Cards & Library" },
    desc: {
      de: "Schaue dir die obersten X Karten deiner Bibliothek an. Lege beliebig viele davon in beliebiger Reihenfolge unter deine Bibliothek und den Rest wieder oben drauf.",
      en: "Look at the top X cards of your library, put any number of them on the bottom in any order, and the rest on top."
    },
    tip: {
      de: "Hilft enorm gegen Mana-Flut (zu viele Länder) oder Mana-Not im frühen Spiel.",
      en: "Smooths out early draws to avoid mana flood or mana screw."
    }
  },
  {
    de: "Überwachen X",
    en: "Surveil X",
    category: { de: "Karten & Bibliothek", en: "Cards & Library" },
    desc: {
      de: "Wie Hellsicht, aber Karten, die du nicht oben behalten willst, legst du direkt in deinen Friedhof statt unter die Bibliothek.",
      en: "Like Scry, except unwanted cards go straight into your graveyard instead of the bottom of your library."
    },
    tip: {
      de: "Stark in Decks, die den Friedhof als zweite Hand nutzen (Rückblende, Reanimation).",
      en: "Powerful in graveyard decks running Flashback or Reanimation."
    }
  },
  {
    de: "Mühlen",
    en: "Mill",
    category: { de: "Karten & Bibliothek", en: "Cards & Library" },
    desc: {
      de: "Lege die obersten X Karten einer Bibliothek direkt auf den Friedhof. (Nicht zu verwechseln mit „Abwerfen“ aus der Hand!)",
      en: "Put the top X cards of a library directly into its graveyard. (Different from discarding from hand!)"
    },
    tip: {
      de: "Wer keine Karten mehr in der Bibliothek hat, verliert erst, sobald er eine Karte ziehen müsste.",
      en: "A player with an empty library only loses when forced to draw a card."
    }
  },
  {
    de: "Umwandlung",
    en: "Cycling",
    category: { de: "Karten & Bibliothek", en: "Cards & Library" },
    desc: {
      de: "Bezahle die Umwandlungskosten und wirf diese Karte aus deiner Hand ab, um sofort 1 neue Karte zu ziehen.",
      en: "Pay the Cycling cost and discard this card from your hand to immediately draw a new card."
    },
    tip: {
      de: "Die Fähigkeit zählt als aktivierte Fähigkeit (nicht als Zauber!) und kann auf Spontanzauber-Tempo genutzt werden.",
      en: "Counts as an activated ability (not a spell!) and can be activated at instant speed."
    }
  },
  {
    de: "Ins Exil schicken",
    en: "Exile",
    category: { de: "Schutz & Interaktion", en: "Protection & Interaction" },
    desc: {
      de: "Entfernt eine Karte aus dem Spiel in die Exil-Zone. Dort kann sie normalerweise nicht mehr über Friedhofs-Effekte zurückgeholt werden.",
      en: "Moves a card out of the game into the Exile zone, preventing normal graveyard recursion."
    },
    tip: {
      de: "Manche Karten „schicken bis Ende des Zuges ins Exil, und du darfst sie spielen“ (Impuls-Ziehen in Rot).",
      en: "Red cards often “exile the top card, and you may play it this turn” (impulse draw)."
    }
  },
  {
    de: "Opfern",
    en: "Sacrifice",
    category: { de: "Friedhof & Ressourcen", en: "Graveyard & Resources" },
    desc: {
      de: "Lege eine deiner bleibenden Karten vom Schlachtfeld auf den Friedhof. Du kannst niemals Karten von Gegnern opfern.",
      en: "Move a permanent you control from the battlefield to your graveyard. You can never sacrifice opponents’ permanents."
    },
    tip: {
      de: "Opfern ist keine Zerstörung — es umgeht Unzerstörbar!",
      en: "Sacrifice is not destruction — it bypasses Indestructible!"
    }
  },
  {
    de: "Rückblende",
    en: "Flashback",
    category: { de: "Friedhof & Ressourcen", en: "Graveyard & Resources" },
    desc: {
      de: "Du kannst diesen Spontanzauber oder diese Hexerei direkt aus deinem Friedhof zu den Rückblendekosten wirken. Danach geht die Karte ins Exil.",
      en: "You may cast this instant or sorcery from your graveyard for its Flashback cost, then exile it afterward."
    },
    tip: {
      de: "Verdoppelt den Nutzen einer Karte und schützt vor Abwerfen oder Mühlen.",
      en: "Gives you two casts out of one card and turns milling into card advantage."
    }
  },
  {
    de: "Kaskade",
    en: "Cascade",
    category: { de: "Zauber & Fähigkeiten", en: "Spells & Abilities" },
    desc: {
      de: "Beim Wirken dieses Zaubers deckst du Karten von oben ab, bis du eine Nicht-Land-Karte mit niedrigeren Manakosten findest — und darfst sie kostenlos wirken!",
      en: "When you cast this spell, exile cards from the top of your library until you hit a nonland card with lesser mana value, and cast it for free!"
    },
    tip: {
      de: "Löst bereits beim Wirken aus: Selbst wenn der erste Zauber neutralisiert wird, passiert die Kaskade trotzdem.",
      en: "Triggers on cast: even if the original spell is countered, the Cascade spell still resolves."
    }
  },
  {
    de: "Bonus",
    en: "Kicker",
    category: { de: "Zauber & Fähigkeiten", en: "Spells & Abilities" },
    desc: {
      de: "Beim Wirken darfst du freiwillig die zusätzlichen Bonuskosten bezahlen, um einen verstärkten oder zusätzlichen Effekt zu erhalten.",
      en: "Optional extra cost you may pay as you cast the spell to unlock an upgraded or additional effect."
    },
    tip: {
      de: "Macht Karten sowohl früh im Spiel (billig) als auch spät im Spiel (mit Bonus) flexibel.",
      en: "Makes cards flexible both early (cheap mode) and late (kicked mode)."
    }
  },
  {
    de: "Überlast",
    en: "Overload",
    category: { de: "Zauber & Fähigkeiten", en: "Spells & Abilities" },
    desc: {
      de: "Statt der normalen Kosten bezahlst du die Überlast-Kosten. Im Kartentext wird dann jedes Wort „deiner Wahl / ein Ziel“ durch „alle / jede“ ersetzt!",
      en: "Pay the Overload cost instead to replace every instance of “target” in the spell’s text with “each”!"
    },
    tip: {
      de: "Bekanntes Beispiel: Cyclonic Rift schickt überladen ALLE gegnerischen Nichtland-Karten zurück — und umgeht Fluchsicher, weil nichts mehr angezielt wird.",
      en: "Famous example: Overloaded Cyclonic Rift bounces ALL opponents’ nonland permanents and bypasses Hexproof because it no longer targets."
    }
  },
  {
    de: "Einberufen",
    en: "Convoke",
    category: { de: "Zauber & Fähigkeiten", en: "Spells & Abilities" },
    desc: {
      de: "Beim Wirken dieses Zaubers kannst du deine eigenen ungetappten Kreaturen tappen: Jede getappte Kreatur bezahlt {1} generisches Mana oder 1 Mana ihrer eigenen Farbe.",
      en: "Your creatures can help cast this spell: each untapped creature you tap pays for {1} or one mana of that creature’s color."
    },
    tip: {
      de: "Auch frisch ausgespielte Kreaturen mit Einsatzverzögerung dürfen für Einberufen getappt werden!",
      en: "Even creatures with Summoning Sickness can be tapped for Convoke!"
    }
  },
  {
    de: "Ausrüsten",
    en: "Equip",
    category: { de: "Artefakte & Tokens", en: "Artifacts & Tokens" },
    desc: {
      de: "Aktivierbare Fähigkeit von Ausrüstungs-Artefakten (nur in deiner Hauptphase bei leerem Stapel): Lege das Artefakt an eine deiner Kreaturen an.",
      en: "Activated ability on Equipment artifacts (sorcery speed only): attach the Equipment to a creature you control."
    },
    tip: {
      de: "Stirbt die Kreatur, bleibt die Ausrüstung auf dem Schlachtfeld liegen und kann neu ausgerüstet werden (anders als Auren!).",
      en: "Unlike Auras, if the equipped creature dies, the Equipment stays on the battlefield ready to re-equip!"
    }
  },
  {
    de: "Bemannen X",
    en: "Crew X",
    category: { de: "Artefakte & Tokens", en: "Artifacts & Tokens" },
    desc: {
      de: "Fähigkeit von Fahrzeugen (Vehicles): Tappe beliebige eigene Kreaturen mit Gesamtstärke ≥ X, damit das Fahrzeug bis zum Ende des Zuges selbst zur Kreatur wird.",
      en: "Vehicle ability: tap any number of your creatures with total power X or greater to turn the Vehicle into an artifact creature until end of turn."
    },
    tip: {
      de: "Funktioniert auch mit Kreaturen, die gerade erst ins Spiel gekommen sind (Einsatzverzögerung egal).",
      en: "Works even with creatures that entered this turn (Summoning Sickness doesn’t stop Crew)."
    }
  },
  {
    de: "Aufstacheln",
    en: "Goad",
    category: { de: "Commander-Spezial", en: "Commander Special" },
    desc: {
      de: "Bis zu deinem nächsten Zug muss die aufgestachelte Kreatur in jedem Kampf angreifen, wenn möglich — und zwar einen ANDEREN Spieler als dich (wenn möglich).",
      en: "Until your next turn, that creature attacks each combat if able and attacks a player other than you if able."
    },
    tip: {
      de: "Ein Geniestreich im 4-Spieler-Commander: Du zwingst die stärksten gegnerischen Kreaturen, sich gegenseitig zu bekämpfen!",
      en: "Brilliant in 4-player Commander: forces your opponents’ biggest threats to smash into each other!"
    }
  },
  {
    de: "Partner",
    en: "Partner",
    category: { de: "Commander-Spezial", en: "Commander Special" },
    desc: {
      de: "Du darfst zwei legendäre Kreaturen gleichzeitig als deine Kommandeure spielen, wenn beide Partner haben. Die Farbidentität kombiniert beide!",
      en: "You may have two Commanders if both have Partner. Your deck’s Color Identity combines both Commanders!"
    },
    tip: {
      de: "Dein Deck enthält dann 2 Kommandeure + 98 Karten (insgesamt immer noch exakt 100). Commander Tax und 21 Kommandeur-Schaden zählen pro Kommandeur getrennt.",
      en: "Your deck becomes 2 Commanders + 98 cards (still 100 total). Commander tax and 21 damage are tracked separately per Commander."
    }
  },
  {
    de: "Spielsteine",
    en: "Tokens",
    category: { de: "Artefakte & Tokens", en: "Artifacts & Tokens" },
    desc: {
      de: "Durch Zauber erzeugte Kreaturen oder Artefakte (z. B. 1/1 Soldaten oder Schatz-Tokens), die keine echte Karte aus deiner Bibliothek sind.",
      en: "Permanents created by spells or abilities (like 1/1 Soldiers or Treasure tokens) that aren’t physical cards from your deck."
    },
    tip: {
      de: "Verlässt ein Spielstein das Schlachtfeld (z. B. Friedhof oder Hand), hört er sofort auf zu existieren (löst aber „Stirbt“-Effekte vorher noch aus!).",
      en: "If a token leaves the battlefield, it ceases to exist — though it still triggers “dies” abilities first!"
    }
  },
  {
    de: "Einsatzverzögerung",
    en: "Summoning Sickness",
    category: { de: "Grundregel", en: "Core Rule" },
    desc: {
      de: "Eine Kreatur kann nicht angreifen und keine Fähigkeiten mit dem Tap-Symbol {T} aktivieren, solange du sie nicht seit Beginn deines letzten Zuges ununterbrochen kontrolliert hast.",
      en: "A creature can’t attack or activate {T} tap abilities unless you have controlled it continuously since the beginning of your most recent turn."
    },
    tip: {
      de: "Betrifft NUR Kreaturen (auch Artefakte/Länder, die zu Kreaturen gemacht wurden). Blocken dürfen frische Kreaturen aber sofort!",
      en: "Only applies to creatures (including animated lands/artifacts). Fresh creatures CAN still block right away!"
    }
  },
  {
    de: "Kämpfen",
    en: "Fight",
    category: { de: "Kampf & Ausweichen", en: "Combat & Evasion" },
    desc: {
      de: "Zwei Kreaturen fügen sich gegenseitig Schaden in Höhe ihrer jeweiligen Stärke zu — außerhalb der normalen Kampfphase.",
      en: "Two creatures each deal damage equal to their power to each other outside of combat."
    },
    tip: {
      de: "Da es kein Kampfschaden ist, wirken Erstschlag und Trampelschaden beim Kämpfen NICHT. Todesberührung und Lebensverknüpfung hingegen schon!",
      en: "Because it isn’t combat damage, First Strike and Trample don’t apply — but Deathtouch and Lifelink still do!"
    }
  },
  {
    "de": "Erdbändigen (Earthbend)",
    "en": "Earthbend",
    "category": {
      "de": "Collabs & Sonderkeywords",
      "en": "Collabs & Special Keywords"
    },
    "desc": {
      "de": "Wähle ein Land, das du kontrollierst. Es wird eine 0/0-Kreatur mit Eile, die weiterhin ein Land ist, und bekommt so viele +1/+1-Marker, wie die Erdbändigen-Zahl angibt. Stirbt oder wird das Land exiliert, kommt es getappt zu dir zurück (dann ohne Kreatur). (Avatar: The Last Airbender)",
      "en": "Choose a land you control. It becomes a 0/0 creature with haste that's still a land, then gets +1/+1 counters equal to the earthbend number. If it dies or is exiled, it returns to the battlefield tapped (no longer a creature). (Avatar: The Last Airbender)"
    },
    "tip": {
      "de": "Sicherer als normale Landkreaturen: Du verlierst das Land nicht dauerhaft, und dank Eile kann ein frisch gespieltes Land sofort angreifen.",
      "en": "Safer than ordinary manlands: you don't lose the land for good, and haste lets a freshly played land attack right away."
    }
  },
  {
    "de": "Feuerbändigen (Firebending)",
    "en": "Firebending",
    "category": {
      "de": "Collabs & Sonderkeywords",
      "en": "Collabs & Special Keywords"
    },
    "desc": {
      "de": "Immer mit einer Zahl. Greift diese Kreatur an, fügst du so viel rotes Mana hinzu. Das Mana bleibt bis zum Ende des Kampfes erhalten und verfällt danach. (Avatar: The Last Airbender)",
      "en": "Always includes a number. Whenever this creature attacks, add that much red mana. You keep it through combat and lose it as combat ends. (Avatar: The Last Airbender)"
    },
    "tip": {
      "de": "Du kannst das Mana im ganzen Kampf ausgeben, auch für Spontanzauber nach dem Blocken. In deiner zweiten Hauptphase ist es weg.",
      "en": "You can spend it anywhere in combat, even on instants after blockers. It's gone by your second main phase."
    }
  },
  {
    "de": "Luftbändigen (Airbend)",
    "en": "Airbend",
    "category": {
      "de": "Collabs & Sonderkeywords",
      "en": "Collabs & Special Keywords"
    },
    "desc": {
      "de": "Schlüsselwortaktion: Exiliere einen Permanent oder Zauber. Solange die Karte im Exil bleibt, darf ihr Besitzer sie für {2} statt ihrer Manakosten wirken. (Avatar: The Last Airbender)",
      "en": "Keyword action: exile a permanent or spell. While it stays exiled, its owner may cast it for {2} rather than its mana cost. (Avatar: The Last Airbender)"
    },
    "tip": {
      "de": "Marker verschwinden im Exil, Länder lassen sich nicht wirken. Bei Karten mit X musst du X = 0 wählen.",
      "en": "Tokens cease to exist in exile and lands can't be cast. For cards with X in the cost, X must be 0."
    }
  },
  {
    "de": "Wasserbändigen (Waterbend)",
    "en": "Waterbend",
    "category": {
      "de": "Collabs & Sonderkeywords",
      "en": "Collabs & Special Keywords"
    },
    "desc": {
      "de": "Ein Kostenbestandteil mit Manabetrag. Für jedes {1} darfst du stattdessen einen ungetappten Artefakt oder eine ungetappte Kreatur tappen, die du kontrollierst, auch eine, die erst in diesem Zug unter deine Kontrolle kam. (Avatar: The Last Airbender)",
      "en": "A cost with an amount of mana. For each {1} you may tap an untapped artifact or creature you control instead, even one that came under your control this turn. (Avatar: The Last Airbender)"
    },
    "tip": {
      "de": "Ein Permanent, der sich für denselben Effekt selbst tappen muss, kann nicht gleichzeitig die Waterbend-Kosten mitbezahlen.",
      "en": "A permanent that must tap itself for the same ability can't also help pay its own waterbend cost."
    }
  },
  {
    "de": "Doctor's companion",
    "en": "Doctor's companion",
    "category": {
      "de": "Collabs & Sonderkeywords",
      "en": "Collabs & Special Keywords"
    },
    "desc": {
      "de": "Eine Partner-Variante aus Doctor Who: Dein Commander-Deck darf einen Doctor und einen Doctor's companion als zwei Commander haben. (Doctor Who)",
      "en": "A Partner variant from Doctor Who: your Commander deck may have a Doctor and a Doctor's companion as its two commanders. (Doctor Who)"
    },
    "tip": {
      "de": "Nur im Commander-Format relevant.",
      "en": "Only relevant in Commander."
    }
  },
  {
    "de": "Freerunning",
    "en": "Freerunning",
    "category": {
      "de": "Collabs & Sonderkeywords",
      "en": "Collabs & Special Keywords"
    },
    "desc": {
      "de": "Alternative Kosten: Du darfst den Zauber für seine Freerunning-Kosten wirken, wenn in diesem Zug ein Assassine oder dein Commander Kampfschaden an einen Spieler zugefügt hat. (Assassin's Creed)",
      "en": "Alternative cost: you may cast this spell for its freerunning cost if an Assassin or your commander dealt combat damage to a player this turn. (Assassin's Creed)"
    },
    "tip": {
      "de": "Belohnt aggressives Spiel: Erst angreifen, dann günstig nachlegen.",
      "en": "Rewards aggression: attack first, then cast it cheaply."
    }
  },
  {
    "de": "Job select",
    "en": "Job select",
    "category": {
      "de": "Collabs & Sonderkeywords",
      "en": "Collabs & Special Keywords"
    },
    "desc": {
      "de": "Wenn diese Ausrüstung ins Spiel kommt, erschaffe einen 1/1 farblosen Held-Kreaturenmarker und lege sie an ihn an. (Final Fantasy)",
      "en": "When this Equipment enters, create a 1/1 colorless Hero creature token, then attach this to it. (Final Fantasy)"
    },
    "tip": {
      "de": "Die Ausrüstung bringt ihren Träger gleich mit, sie ist sofort einsatzbereit.",
      "en": "The Equipment brings its own bearer, so it's ready to use right away."
    }
  },
  {
    "de": "Web-slinging",
    "en": "Web-slinging",
    "category": {
      "de": "Collabs & Sonderkeywords",
      "en": "Collabs & Special Keywords"
    },
    "desc": {
      "de": "Alternative Kosten: Du darfst den Zauber für seine Web-slinging-Kosten wirken und zusätzlich eine getappte Kreatur, die du kontrollierst, auf die Hand ihres Besitzers zurückgeben. (Marvel's Spider-Man)",
      "en": "Alternative cost: you may cast this spell for its web-slinging cost and return a tapped creature you control to its owner's hand. (Marvel's Spider-Man)"
    },
    "tip": {
      "de": "Gut mit Kreaturen, die beim Ins-Spiel-Kommen etwas auslösen, denn du kannst sie wiederverwenden.",
      "en": "Works well with enter-the-battlefield creatures, since you can reuse them."
    }
  },
  {
    "de": "Mayhem",
    "en": "Mayhem",
    "category": {
      "de": "Collabs & Sonderkeywords",
      "en": "Collabs & Special Keywords"
    },
    "desc": {
      "de": "Du darfst diese Karte aus dem Friedhof für ihre Mayhem-Kosten wirken, wenn du sie in diesem Zug abgeworfen hast. Die üblichen Timing-Regeln gelten. (Marvel's Spider-Man)",
      "en": "You may cast this card from your graveyard for its mayhem cost if you discarded it this turn. Timing rules still apply. (Marvel's Spider-Man)"
    },
    "tip": {
      "de": "Abwerfen wird zum Vorteil: Plane Effekte ein, die dich Karten abwerfen lassen.",
      "en": "Discarding becomes an upside: pair it with effects that make you discard."
    }
  },
  {
    "de": "More Than Meets the Eye",
    "en": "More Than Meets the Eye",
    "category": {
      "de": "Collabs & Sonderkeywords",
      "en": "Collabs & Special Keywords"
    },
    "desc": {
      "de": "Du darfst diese doppelseitige Karte für die angegebenen Kosten gewandelt (mit der Rückseite nach oben) wirken. (Transformers)",
      "en": "You may cast this double-faced card converted (back face up) for the listed cost. (Transformers)"
    },
    "tip": {
      "de": "So kommt die zweite Seite direkt ins Spiel, ohne den Umweg über die Vorderseite.",
      "en": "Puts the second face onto the battlefield directly, skipping the front face."
    }
  }
];

const COMMANDER_CATEGORIES = [
  {
    key: "lands",
    label: { de: "Länder (Lands)", en: "Lands" },
    min: 28,
    max: 44,
    hint: {
      de: "Empfohlen: 36–38 Länder. Lieber ein Land zu viel als rundenlang nichts spielen zu können!",
      en: "Recommended: 36–38 lands. Better one land too many than missing land drops for turns!"
    }
  },
  {
    key: "ramp",
    label: { de: "Mana-Beschleunigung (Ramp)", en: "Mana Ramp" },
    min: 0,
    max: 20,
    hint: {
      de: "Empfohlen: 10–12 (Sol Ring, Signets, Talismans, grüne Land-Sucher wie Rampant Growth).",
      en: "Recommended: 10–12 (Sol Ring, Arcane Signet, Talismans, green land ramp like Rampant Growth)."
    }
  },
  {
    key: "draw",
    label: { de: "Kartenziehen (Card Draw)", en: "Card Draw" },
    min: 0,
    max: 20,
    hint: {
      de: "Empfohlen: 10–12 Karten, die dir langfristig neue Handkarten liefern.",
      en: "Recommended: 10–12 cards that keep your hand refilled over a long game."
    }
  },
  {
    key: "removal",
    label: { de: "Einzel-Entfernung (Targeted Removal)", en: "Single-Target Removal" },
    min: 0,
    max: 18,
    hint: {
      de: "Empfohlen: 8–10 (auch Antworten auf Verzauberungen & Artefakte, möglichst Spontanzauber).",
      en: "Recommended: 8–10 (include artifact/enchantment answers, ideally at instant speed)."
    }
  },
  {
    key: "wipes",
    label: { de: "Massenvernichtung (Board Wipes)", en: "Board Wipes" },
    min: 0,
    max: 10,
    hint: {
      de: "Empfohlen: 2–4, um den Tisch zurückzusetzen, wenn ein Gegner zu weit vorn liegt.",
      en: "Recommended: 2–4 to reset the table when one opponent pulls far ahead."
    }
  },
  {
    key: "synergy",
    label: { de: "Kernstrategie & Synergie", en: "Core Synergy & Win Cons" },
    min: 10,
    max: 45,
    hint: {
      de: "Das Herz deines Decks: Kreaturen, Verzauberungen, Kombos & Win Conditions rund um deinen Kommandeur.",
      en: "The heart of your deck: payoffs, enablers, and finishers built around your Commander."
    }
  }
];

const COMMANDER_PRESETS = {
  balanced: {
    label: { de: "Allrounder (Empfohlen)", en: "All-Rounder (Recommended)" },
    counts: { lands: 37, ramp: 11, draw: 10, removal: 9, wipes: 3, synergy: 29 }
  },
  aggro: {
    label: { de: "Aggro / Kampffokus", en: "Aggro / Combat" },
    counts: { lands: 35, ramp: 10, draw: 10, removal: 8, wipes: 2, synergy: 34 }
  },
  spellslinger: {
    label: { de: "Zauber / Kontrolle", en: "Spellslinger / Control" },
    counts: { lands: 36, ramp: 11, draw: 12, removal: 11, wipes: 4, synergy: 25 }
  },
  ramp: {
    label: { de: "Big Mana / Ramp", en: "Big Mana / Ramp" },
    counts: { lands: 38, ramp: 14, draw: 11, removal: 8, wipes: 3, synergy: 25 }
  }
};

const BEGINNER_TIPS = [
  {
    num: { de: "Tipp 01", en: "Tip 01" },
    title: { de: "Spiele Zauber in der 2. Hauptphase", en: "Cast Threats in Main Phase 2" },
    text: {
      de: "Greife zuerst an und spiele neue Kreaturen (ohne Eile) erst danach in Phase 4 aus. So müssen deine Gegner beim Blocken fürchten, dass dein offenes Mana einen Kampftrick oder Schutzzauber bedeutet.",
      en: "Attack first, then deploy new creatures (without Haste) afterward in Phase 4. Leaving mana up during combat forces opponents to fear combat tricks."
    }
  },
  {
    num: { de: "Tipp 02", en: "Tip 02" },
    title: { de: "Spontanzauber so spät wie möglich spielen", en: "Hold Instants Until the Last Moment" },
    text: {
      de: "Du hast einen Spontanzauber zum Kartenziehen oder Zerstören auf der Hand? Warte damit bis zum Endsegment des Gegners vor deinem Zug — dann hast du alle Informationen und volles Mana in deinem Zug.",
      en: "Wait until the end step of the opponent right before your turn to cast instant draw or removal — you gain maximum information and untap immediately afterward."
    }
  },
  {
    num: { de: "Tipp 03", en: "Tip 03" },
    title: { de: "Lebenspunkte sind eine Ressource, kein Highscore", en: "Life Is a Resource, Not a Score" },
    text: {
      de: "Ob du mit 40 oder mit 1 Lebenspunkt gewinnst, ist egal! Scheue dich nicht, Lebenspunkte für starke Effekte zu bezahlen (z. B. Shock-Länder, schwarze Kartenzieher) oder frühe kleine Angriffe durchzulassen, um Blocker zu schonen.",
      en: "Winning at 1 life counts the exact same as winning at 40! Don’t be afraid to pay life for card draw or untapped lands, or take small hits to preserve blockers."
    }
  },
  {
    num: { de: "Tipp 04", en: "Tip 04" },
    title: { de: "Achte auf eine gesunde Mana-Kurve", en: "Watch Your Mana Curve" },
    text: {
      de: "Packe nicht nur teure 6- und 7-Mana-Karten ins Deck! Wenn du in den Zügen 1 bis 3 nichts tun kannst, hängst du im ganzen Spiel hinterher. Die meisten Karten sollten 2 bis 4 Mana kosten.",
      en: "Don’t overload on 6- and 7-mana bombs! If you have nothing to cast on turns 1–3, you fall far behind. Keep the bulk of your spells at 2–4 mana."
    }
  },
  {
    num: { de: "Tipp 05", en: "Tip 05" },
    title: { de: "Zerstören stoppt keine Fähigkeit auf dem Stapel", en: "Destroying a Source Doesn’t Stop Its Ability" },
    text: {
      de: "Ein Klassiker: Wenn ein Gegner die Fähigkeit einer Kreatur aktiviert (oder ein „Kommt ins Spiel“-Effekt auslöst) und du die Kreatur daraufhin zerstörst, wird die Fähigkeit auf dem Stapel trotzdem noch ausgeführt!",
      en: "Classic trap: destroying a creature after its ability is activated or triggered does NOT remove that ability from the stack — it will still resolve!"
    }
  },
  {
    num: { de: "Tipp 06", en: "Tip 06" },
    title: { de: "Mana-Fähigkeiten vs. richtige Länder", en: "Mana Dorks Are Not Lands" },
    text: {
      de: "Ein Elfen-Llanowar gibt {G}, ist aber KEIN Wald-Land. Wenn eine Karte sagt „Durchsuche deine Bibliothek nach einem Wald“, darfst du nur ein Land mit dem Untertyp Wald nehmen — keine Artefakte oder Mana-Kreaturen.",
      en: "Llanowar Elves taps for {G}, but it is NOT a Forest land. Effects that search for a Forest only find cards with the Forest land subtype."
    }
  },
  {
    num: { de: "Tipp 07", en: "Tip 07" },
    title: { de: "Immer zweimal genau lesen (RTFC)", en: "Read Cards Literally" },
    text: {
      de: "Magic ist extrem wörtlich. Achte genau auf den Unterschied zwischen „Schaden zufügen“ vs. „Lebenspunkte verlieren“, „Bestimme ein Ziel“ vs. „Jeder/Alle“ sowie „Wenn“ vs. „Als“.",
      en: "Magic rules are very literal. Notice key wording differences: “damage” vs. “lose life”, “target” vs. “each/all”, and “when” vs. “as”."
    }
  },
  {
    num: { de: "Tipp 08", en: "Tip 08" },
    title: { de: "Lerne zuerst mit einem fertigen Starter-Deck", en: "Start With a Precon or MTG Arena" },
    text: {
      de: "Bevor du hunderte Euro für Einzelkarten ausgibst: Starte mit einem Commander-Precon oder dem kostenlosen Tutorial in MTG Arena. So merkst du schnell, welche Farben und Spielstile dir wirklich Spaß machen.",
      en: "Before buying lots of singles, try a preconstructed Commander deck or the free MTG Arena tutorial to discover which colors and playstyles you enjoy most."
    }
  }
];

const QUIZ_QUESTIONS = [
  {
    question: {
      de: "Eine gegnerische Kreatur mit Fliegen (Flying) greift dich an. Welche deiner Kreaturen darf sie blocken?",
      en: "An opponent’s creature with Flying attacks you. Which of your creatures can block it?"
    },
    options: {
      de: [
        "Jede Kreatur mit einer höheren Widerstandskraft",
        "Nur Kreaturen mit Fliegen (Flying) oder Reichweite (Reach)",
        "Nur Kreaturen mit Wachsamkeit (Vigilance)",
        "Keine — Fliegende Kreaturen sind komplett unblockbar"
      ],
      en: [
        "Any creature with higher toughness",
        "Only creatures with Flying or Reach",
        "Only creatures with Vigilance",
        "None — Flying creatures are completely unblockable"
      ]
    },
    correct: 1,
    explanation: {
      de: "Fliegende Kreaturen können ausschließlich von Kreaturen mit Fliegen oder Reichweite (Reach) geblockt werden.",
      en: "Flying creatures can only be blocked by creatures with Flying or Reach."
    }
  },
  {
    question: {
      de: "Deine 3/3 Kreatur mit Trampelschaden (Trample) UND Todesberührung (Deathtouch) wird von einer 5/5 Kreatur geblockt. Wie viel Schaden geht auf den Spieler durch?",
      en: "Your 3/3 creature with Trample AND Deathtouch is blocked by a 5/5 creature. How much damage tramples over to the defending player?"
    },
    options: {
      de: [
        "0 Schaden, weil 5 Widerstandskraft größer als 3 Stärke ist",
        "1 Schaden",
        "2 Schaden",
        "3 Schaden"
      ],
      en: [
        "0 damage, because 5 toughness is bigger than 3 power",
        "1 damage",
        "2 damage",
        "3 damage"
      ]
    },
    correct: 2,
    explanation: {
      de: "Dank Todesberührung reicht bereits 1 Schadenspunkt als tödlicher Schaden für den Blocker. Die übrigen 2 Schadenspunkte trampeln auf den verteidigenden Spieler durch!",
      en: "With Deathtouch, 1 damage is considered lethal to the blocker. The remaining 2 damage tramples over to the player!"
    }
  },
  {
    question: {
      de: "Wann ist meistens der beste Zeitpunkt, eine Kreatur ohne Eile (Haste) auszuspielen?",
      en: "When is usually the best time to cast a creature without Haste?"
    },
    options: {
      de: [
        "Direkt im Versorgungssegment (Upkeep)",
        "In der ersten Hauptphase vor dem Angriff",
        "In der zweiten Hauptphase nach dem Kampf",
        "Im Endsegment des Gegners"
      ],
      en: [
        "During your Upkeep step",
        "During your Precombat Main Phase",
        "During your Postcombat Main Phase",
        "During an opponent’s End Step"
      ]
    },
    correct: 2,
    explanation: {
      de: "Da eine Kreatur ohne Eile sowieso nicht sofort angreifen kann, lässt du durch das Warten bis zur 2. Hauptphase dein Mana während des Kampfes offen.",
      en: "Since it can’t attack this turn anyway, waiting until Main Phase 2 keeps your mana open during combat."
    }
  },
  {
    question: {
      de: "Dein Kommandeur ist eine rein weiße Kreatur, hat aber in der Textbox die Fähigkeit „{R}: +1/+0“. Darfst du rote Gebirge und rote Karten in dein Commander-Deck nehmen?",
      en: "Your Commander is a mono-white creature, but its rules text has “{R}: +1/+0”. Can you put red Mountains and red cards in your Commander deck?"
    },
    options: {
      de: [
        "Ja, weil die Farbidentität Weiß-Rot ist",
        "Nein, es zählen nur die Manakosten oben rechts",
        "Nur Artefakte sind erlaubt",
        "Ja, aber nur maximal 10 rote Karten"
      ],
      en: [
        "Yes, because its Color Identity is White-Red",
        "No, only the mana cost in the top right counts",
        "Only colorless artifacts are allowed",
        "Yes, up to 10 red cards"
      ]
    },
    correct: 0,
    explanation: {
      de: "Für die Farbidentität im Commander zählen ALLE Manasymbole sowohl in den Manakosten als auch im Regeltext der Karte (außer im kursiven Erinnerungstext).",
      en: "Color Identity counts ALL colored mana symbols in both the mana cost and the rules text (excluding italicized reminder text)."
    }
  },
  {
    question: {
      de: "Dein Gegner wirkt einen „Zorn Gottes“ („Zerstöre alle Kreaturen“). Welche deiner Kreaturen überlebt?",
      en: "An opponent casts Wrath of God (“Destroy all creatures”). Which of your creatures survives?"
    },
    options: {
      de: [
        "Eine Kreatur mit Fluchsicher (Hexproof)",
        "Eine Kreatur mit Abwehr 3 (Ward 3)",
        "Eine Kreatur mit Schutz vor Weiß",
        "Eine Kreatur mit Unzerstörbar (Indestructible)"
      ],
      en: [
        "A creature with Hexproof",
        "A creature with Ward 3",
        "A creature with Protection from White",
        "A creature with Indestructible"
      ]
    },
    correct: 3,
    explanation: {
      de: "„Zerstöre alle Kreaturen“ wählt keine Ziele und verursacht keinen Schaden — daher helfen Fluchsicher, Abwehr und Schutz nicht. Nur Unzerstörbar schützt vor Zerstörung!",
      en: "“Destroy all creatures” neither targets nor deals damage, so Hexproof, Ward, and Protection won’t save it — only Indestructible prevents destruction!"
    }
  },
  {
    question: {
      de: "Du hast deinen Kommandeur schon zweimal aus der Kommandozone gewirkt. Wie hoch ist die zusätzliche Commander Tax beim dritten Wirken?",
      en: "You have already cast your Commander twice from the Command Zone. How much extra Commander Tax do you pay on the third cast?"
    },
    options: {
      de: [
        "+2 generisches Mana",
        "+4 generisches Mana",
        "+6 generisches Mana",
        "Keine Zusatzkosten, solange er nicht ins Exil ging"
      ],
      en: [
        "+2 generic mana",
        "+4 generic mana",
        "+6 generic mana",
        "No extra cost unless it was exiled"
      ]
    },
    correct: 1,
    explanation: {
      de: "Die Commander Tax beträgt +2 generisches Mana pro vorherigem Wirken aus der Kommandozone. Beim 1. Mal +0, beim 2. Mal +2, beim 3. Mal +4!",
      en: "Commander Tax adds {2} per previous cast from the Command Zone: +0 on 1st cast, +2 on 2nd cast, and +4 on 3rd cast!"
    }
  }
];
