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
    heroBadge: "Für neue Planeswalker & Commander-Fans",
    heroTitle: "Alles, was du für <span class=\"text-ember\">Magic: The Gathering</span> wissen musst",
    heroLead: "Von den 5 Farben des Manas über die exakten Zugphasen bis hin zu einem <strong>vollständigen Lexikon aller Schlüsselwörter (Deutsch &amp; Englisch)</strong> und einem praxisnahen <strong>Commander-Deckbau-Guide</strong>.",
    heroCtaKeywords: "Schlüsselwörter durchsuchen",
    heroCtaCommander: "Commander-Guide",
    heroCtaBasics: "Spielregeln lernen",
    statKeywords: "Begriffe (DE & EN)",
    statColorsNum: "5 Farben",
    statColorsLabel: "WUBRG-System erklärt",
    statDeckNum: "100 Karten",
    statDeckLabel: "Commander-Planer",
    heroPanelKicker: "Arkaner Index · Schnellsuche",
    heroPanelTitle: "Was bedeutet …?",
    heroSearchPlaceholder: "z. B. Flugfähigkeit, Trample, Haste, Abwehr …",
    searchBtn: "Suchen",
    goldenRuleTitle: "Die goldene Magic-Regel",
    goldenRuleText: '<strong>Kartentext schlägt Grundregeln:</strong> Wenn auf einer Karte etwas steht, das den allgemeinen Spielregeln widerspricht (z. B. „Du hast kein maximales Handkartenlimit“), gilt immer die Karte.',
    sec1Tag: "Kapitel 1 · Das Fundament",
    sec1Title: "Grundlagen, Farben & Kartentypen",
    sec1Desc: 'In Magic schlüpfst du in die Rolle eines <em>Planeswalkers</em> (Weltenwanderers). Du nutzt Länder, um magische Energie (<strong>Mana</strong>) zu erzeugen, und wirkst damit Kreaturen und Zaubersprüche, um die Lebenspunkte deiner Gegner auf <strong>0</strong> zu bringen.',
    goal1Title: "Startleben & Sieg",
    goal1Text: 'Im normalen 1-gegen-1 (z. B. Standard) startest du mit <strong>20 Lebenspunkten</strong> und mindestens <strong>60 Karten</strong>. Im beliebten Mehrspieler-Format <strong>Commander</strong> sind es <strong>40 Lebenspunkte</strong> und exakt <strong>100 Karten</strong>.',
    goal2Title: "Starthand & Mulligan",
    goal2Text: "Zu Beginn zieht jeder <strong>7 Karten</strong>. Hast du zu wenige oder zu viele Länder (ideal sind meist 2–4), kannst du einen <strong>Mulligan</strong> nehmen: Hand zurückmischen, 7 neue Karten ziehen und für jeden genommenen Mulligan 1 Karte unter die Bibliothek legen (London Mulligan). In Mehrspielerpartien wie Commander ist dein <strong>erster Mulligan gratis</strong> — dafür legst du dann keine Karte unter die Bibliothek.",
    goal3Title: "Wie verliert man?",
    goal3Text: 'Du verlierst, wenn deine Lebenspunkte auf <strong>0 oder weniger</strong> fallen, du eine Karte aus einer <strong>leeren Bibliothek</strong> ziehen musst, du <strong>10 Giftmarken (Poison Counters)</strong> hast oder im Commander <strong>21 Kampfschaden</strong> durch denselben Kommandeur erhältst.',
    colorsTitle: "Die 5 Farben von Magic (WUBRG)",
    colorsDesc: "Klicke auf eine Farbe im Manarad oder in der Leiste, um ihre Philosophie, Stärken, Schwächen und typische Mechaniken zu entdecken.",
    wheelCaption: "Jede Farbe hat <strong>zwei Verbündete</strong> (die Nachbarn im Fünfeck) und <strong>zwei Feinde</strong> (die nicht benachbarten Farben). Die gestrichelten Linien verbinden die Feinde.",
    anatomyHeading: "Aufbau einer Magic-Karte",
    anatomySub: "Klicke oder tippe auf einen Bereich der Karte (oder wähle ihn mit der Tastatur), um jeden Teil zu verstehen.",
    mockCardName: "Sonnenwächter <small>(Sunwarden)</small>",
    mockCardType: "Kreatur — Engel",
    mockCardRules: "<strong>Flugfähigkeit</strong> <em>(Flying)</em>, <strong>Wachsamkeit</strong> <em>(Vigilance)</em>",
    mockCardFlavor: "„Sie schläft nie. Das Dunkel weiß es.“",
    cardTypesHeading: "Die Kartentypen (Card Types)",
    cardTypesSub: "Alle wichtigen Kartentypen mit deutscher & englischer Bezeichnung und Timing-Regel.",
    zonesTitle: "Die Spielzonen (Zones)",
    zonesItems: [
      { title: "Bibliothek (Library)", desc: "Dein verdeckter Nachziehstapel. Du darfst ihn nicht einfach durchschauen." },
      { title: "Hand (Hand)", desc: "Deine Karten auf der Hand. Am Ende deines Zuges gilt normalerweise ein Maximum von <strong>7 Karten</strong>." },
      { title: "Im Spiel / Schlachtfeld (Battlefield)", desc: "Hier liegen bleibende Karten (<em>Permanents</em>): Länder, Kreaturen, Artefakte, Verzauberungen, Planeswalker. Offiziell heißt die Zone „Im Spiel“, umgangssprachlich „Schlachtfeld“." },
      { title: "Friedhof (Graveyard)", desc: "Dein offener Ablagestapel für benutzte Spontanzauber/Hexereien und zerstörte Kreaturen." },
      { title: "Exil (Exile)", desc: "Aus dem normalen Spielverlauf herausgenommene Karten. Nur besondere Effekte holen sie zurück — Friedhofs-Effekte erreichen sie nicht." },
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
    sec3Desc: "Durchsuche die wichtigsten <strong>Schlüsselwörter, Schlüsselwortaktionen und Regelbegriffe</strong> mit deutschem Namen, englischem Original, Regelklärung und Praxisbeispielen.",
    keywordSearchPlaceholder: "Suche (z. B. Flugfähigkeit, Flying, Abwehr, Ward, Mill, Trampel …)",
    allCategory: "Alle",
    resultsCount: (shown, total) => `${shown} von ${total} Begriffen`,
    emptyKeywordsTitle: "Keine passenden Schlüsselwörter gefunden.",
    emptyKeywordsSub: "Versuche einen anderen deutschen oder englischen Begriff (z. B. „Flying“, „Flugfähigkeit“, „Ward“, „Trample“).",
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
    sec4Desc: "Commander ist ein soziales <strong>Mehrspieler-Format</strong> (meist zu viert, jeder gegen jeden) mit Fokus auf Kreativität, Synergien und epische Runden. Hier sind die Sonderregeln, typischen Fallen und der bewährte Deckbau-Leitfaden.",
    edhRule1Title: "100 Karten & Singleton",
    edhRule1Text: 'Dein Deck hat exakt <strong>100 Karten</strong> (1 Kommandeur + 99 andere). Jede Karte darf nur <strong>1×</strong> enthalten sein — einzige Ausnahme sind Standardländer (Ebene, Insel, Sumpf, Gebirge, Wald) und Karten, die es explizit erlauben.',
    edhRule2Title: "21 Kommandeur-Schaden",
    edhRule2Text: 'Zusätzlich zu den <strong>40 Lebenspunkten</strong> gilt: Erhält ein Spieler <strong>21 Kampfschaden</strong> von ein und demselben Kommandeur (auch über mehrere Züge hinweg), verliert er sofort! Lebensgewinn schützt davor nicht.',
    edhRule3Title: "Kommandeursteuer (+2)",
    edhRule3Text: 'Jedes Mal, wenn du deinen Kommandeur aus der Kommandozone wirkst, kostet er zusätzlich <strong>{2} generisches Mana</strong> für jedes vorherige Wirken aus der Kommandozone (2, 4, 6 …). Stirbt er oder geht ins Exil, darfst du ihn zurück in die Kommandozone legen.',
    edhRule4Title: "Farbidentität (Color Identity)",
    edhRule4Text: 'Im Deck dürfen nur Karten sein, deren Farben in der <strong>Farbidentität</strong> deines Kommandeurs liegen. Dabei zählen nicht nur die Manakosten oben rechts, sondern <strong>alle Manasymbole im Regeltext</strong>!',
    identityTag: "Wichtige Anfänger-Falle",
    identityTitle: "Farbidentität ≠ Kartenfarbe!",
    identityText1: 'Ein Beispiel: Eine weiße Kreatur kostet nur weißes Mana, hat aber die Fähigkeit <em>„{R}: Diese Kreatur erhält +1/+0“</em>. Ihre <strong>Farbe</strong> ist Weiß, aber ihre <strong>Farbidentität</strong> ist Weiß-Rot! Sie darf also nur in Decks gespielt werden, deren Kommandeur sowohl Weiß als auch Rot hat.',
    identityText2: "<strong>Ausnahme Erinnerungstext (Reminder Text):</strong> Kursive Regelerklärungen in Klammern zählen <em>nicht</em> zur Farbidentität (bekanntestes Beispiel: <em>Abnötigen / Extort</em> mit dem Hybrid-Symbol {W/B} in der Erklärung).",
    identityChips: [
      { ok: true, html: "✓ <strong>Standardländer:</strong> Nur solche passend zur Identität" },
      { ok: true, html: "✓ <strong>Farblose Artefakte (Sol Ring):</strong> Passen in jedes Deck" },
      { ok: false, html: "✕ <strong>Hybridsymbole ({U/G}):</strong> Brauchen BEIDE Farben im Kommandeur" },
      { ok: true, html: "✓ <strong>Erinnerungstext (Extort):</strong> Zählt nicht zur Farbidentität" }
    ],
    plannerTitle: "Interaktiver Commander-Deckbau-Planer (100 Karten)",
    plannerDesc: 'Das größte Anfänger-Problem ist zu wenig <strong>Mana-Beschleunigung (Ramp)</strong>, zu wenig <strong>Kartenziehen</strong> oder zu wenig <strong>Länder</strong>. Passe die Regler an oder lade ein Preset, um ein stabiles Deck-Skelett zu planen.',
    deckPerfect: (c) => `Perfekt! ${c} Kommandeur${c > 1 ? "e" : ""} + ${100 - c} Karten = 100 Karten.`,
    deckMissing: (n) => `Es fehlen noch ${n} Karten bis 100 (inkl. Kommandeur).`,
    deckOver: (n) => `Achtung: ${n} Karten zu viel! Maximal 100 erlaubt.`,
    fbLandsLow: "Zu wenige Länder (< 33): hohes Risiko für Mana-Not in den ersten Zügen.",
    fbLandsHigh: "Sehr viele Länder (> 40): sinnvoll meist nur in speziellen Decks (z. B. mit Landung/Landfall).",
    fbLandsOk: "Länderzahl im gesunden Bereich (35–40; die meisten Decks spielen 36–38).",
    fbRampLow: "Wenig Ramp (< 8): du könntest im Spieltempo hinterherhängen.",
    fbRampOk: "Solide Mana-Beschleunigung (Ramp).",
    fbDrawLow: "Wenig Kartenziehen (< 8): im späten Spiel droht eine leere Hand.",
    fbDrawOk: "Genug Nachschub durch Kartenziehen.",
    fbRemovalLow: "Wenig Interaktion (< 8 Removal + Wipes): gefährliche Karten der Gegner bleiben oft liegen.",
    fbRemovalOk: "Gute Balance aus Einzel-Entfernung und Massenvernichtung.",
    staplesTitle: "Bekannte Budget- & Pflicht-Karten (Beispiele)",
    staplesItems: [
      "<strong>Ramp:</strong> Sol Ring, Arcane Signet, Wayfarer’s Bauble, Rampant Growth, Signets / Talismans",
      "<strong>Länder:</strong> Command Tower, Exotic Orchard, Path of Ancestry, Evolving Wilds",
      "<strong>Removal:</strong> Swords to Plowshares, Beast Within, Generous Gift, Chaos Warp, Counterspell",
      "<strong>Board Wipes:</strong> Blasphemous Act, Wrath of God, Austere Command, Farewell (Game Changer)"
    ],
    rule0Title: "Regel 0 (Rule Zero), Power-Level & Brackets",
    rule0Intro: 'Weil Commander kein strenges Turnierformat ist, gibt es die wichtigste soziale Regel: <strong>Sprecht vor dem Spiel 2 Minuten über eure Decks!</strong>',
    rule0Items: [
      "<strong>Bracket 1 – Exhibition:</strong> Thematische Decks, bei denen das Konzept im Vordergrund steht und Gewinnen Nebensache ist. Hier ist es sogar okay, die Kartenlegalität zu dehnen (z. B. mit Un-Karten) — wenn alle am Tisch zustimmen.",
      "<strong>Bracket 2 – Core:</strong> Solide Standard-Decks für die meisten Runden: keine Game Changers, keine Landzerstörung und keine absichtlichen Zwei-Karten-Kombos.",
      "<strong>Bracket 3 – Upgraded:</strong> Aufgewertete Decks mit klarer Strategie und besserer Manabasis. Bis zu 3 <em>Game Changers</em> sind erlaubt — Karten, die ein Spiel überdurchschnittlich stark prägen.",
      "<strong>Bracket 4 – Optimized &amp; Bracket 5 – cEDH:</strong> Maximale Stärke ohne Einschränkungen bzw. kompetitives Metagame. Nur spielen, wenn alle am Tisch genau das wollen!",
      "<strong>Wichtig:</strong> Brackets sind ein Gesprächsstarter, kein Gesetz — und laut Wizards noch in der Beta (Stand Februar 2026). Precons sind seit der letzten Anpassung nicht mehr automatisch Bracket 2. Aktuelle Details: <a href=\"https://magic.wizards.com/en/news/announcements/commander-brackets-beta-update-february-9-2026\" target=\"_blank\" rel=\"noopener noreferrer\">Wizards of the Coast zu den Commander-Brackets</a>.",
      "<strong>Themen für Regel 0:</strong> Spielt jemand Endlos-Kombos, viele Extra-Züge, Landzerstörung (MLD) oder „Stax“ (Verbotskarten)? Vorher klären verhindert Frust."
    ],
    politicsTitle: "Multiplayer-Taktik & Tischpolitik",
    politicsItems: [
      "<strong>Bedrohungsanalyse (Threat Assessment):</strong> Entferne nicht reflexartig die erste Kreatur, die dich angreift. Schau, wer die meisten Karten zieht, das meiste Mana hat oder kurz vor einem Kombo-Sieg steht.",
      "<strong>Nicht zu früh der „Archenemy“ werden:</strong> Wer in Zug 3 alle überrennt, zieht das Removal aller drei Gegner auf sich. Manchmal ist es klüger, einen Trumpf auf der Hand zu halten.",
      "<strong>Deals am Tisch:</strong> Politik gehört zu Commander („Ich greife dich nicht an, wenn du dieses Artefakt zerstörst“). Halte dein Wort — sonst glaubt dir in zukünftigen Runden niemand mehr.",
      "<strong>Precon-Tipp zum Start:</strong> Ein aktuelles Commander-Precon von Wizards ist ein guter Einstieg. Tausche zuerst langsame, immer getappt kommende Länder und Karten, die nicht zum Thema passen, gegen mehr Ramp & Kartenziehen."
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
    footerLeft: "<strong>MTG Kompendium</strong> — Interaktiver Leitfaden für Magic: The Gathering (Deutsch & Englisch)",
    footerRight: "Fan-Projekt für Lern- und Spielzwecke. Magic: The Gathering ist eine Marke von Wizards of the Coast. Namen und Regeln orientieren sich an den deutschen Ausführlichen Regeln (Stand 6. Nov. 2026); im Streitfall gilt das offizielle Regelwerk.",
    mockCardNote: "Beispielkarte zur Erklärung — keine echte Karte.",
    sec3Note: "Vollständig nach den Comprehensive Rules vom 6. November 2026: alle 195 Schlüsselwortfähigkeiten, 71 Schlüsselwortaktionen und 66 Fähigkeitswörter, dazu Varianten (z. B. Megamorph), vordefinierte Spielsteine, Marken, Bezeichnungen wie Monarch und Anekdotenelemente wie „Meister-Ruf“ – mit offiziellen deutschen Namen aus den Ausführlichen Regeln. Die wichtigsten Begriffe haben Praxis-Tipps; alle übrigen findest du über die Suche oder „Alle anzeigen“. Umgangssprachliches wie „Fliegen“ oder „Schleier“ wird ebenfalls gefunden.",
    kwAlias: "Auch bekannt als:",
    kwTypeKeyword: "Schlüsselwortfähigkeit",
    kwTypeAction: "Schlüsselwortaktion",
    kwTypeTerm: "Regelbegriff",
    kwTypeAbilityWord: "Fähigkeitswort",
    partnerToggle: "Partner-Kommandeure (2 Kommandeure + 98 Karten)",
    fbLandsTight: "Knapp (33–34 Länder): nur mit viel Ramp und niedriger Manakurve sinnvoll.",
    fbRampMid: "Ramp knapp (8–9): gängig sind 10–12.",
    fbDrawMid: "Kartenziehen knapp (8–9): gängig sind 10–12.",
    fbRemovalMid: "Interaktion knapp (8–9): gängig sind 10–14 inklusive 2–4 Massenvernichtungen.",
    ariaMainNav: "Hauptnavigation",
    ariaNavToggle: "Menü öffnen",
    ariaLang: "Sprache wählen / Language",
    ariaHeroSearch: "Schlüsselwort schnell suchen",
    ariaQuickTags: "Beliebte Suchen",
    ariaFilters: "Kategorien filtern",
    ariaManaTabs: "Magic-Farben auswählen",
    ariaKeywordSearch: "Schlüsselwörter durchsuchen",
    ariaAnatomy: "Aufbau der Beispielkarte",
    titleClear: "Suche löschen",
    skipLink: "Zum Inhalt springen",
    noscriptNote: "Diese Seite benötigt JavaScript, um Lexikon, Planer und Kartenregister anzuzeigen.",
    navStart: "Start",
    navCards: "Karten",
    showcaseTitle: "Aus dem Archiv",
    cardsTitle: "Kartenregister",
    cardsDesc: "Echte Magic-Karten live aus der Scryfall-Datenbank. Klicke eine Karte für die Großansicht.",
    loadMore: "Mehr Karten laden",
    cardSearchPlaceholder: "Kartenname, z. B. Lightning Bolt",
    ariaCardSearch: "Karte suchen",
    ariaCardColors: "Nach Farben filtern",
    ariaCardKeywords: "Nach Schlüsselwort filtern",
    ariaPrev: "Zurück",
    ariaNext: "Weiter",
    cardsSearching: "Das Archiv wird durchsucht …",
    cardsRetry: "Ändere die Suche und versuche es erneut.",
    cardsNone: "Keine Karten gefunden.",
    showcaseOffline: "Der Schaukasten benötigt eine Internetverbindung.",
    modalClose: "Schließen",
    scryfallCredit: "Kartendaten und Bilder von Scryfall. Magic-Karten © Wizards of the Coast.",
    kwShowAll: (n) => `Alle ${n} Begriffe anzeigen`,
    kwShowCore: "Nur Grundwissen anzeigen",
    kwRule: "Regel",
    motionPause: "Animationen anhalten",
    motionPlay: "Animationen fortsetzen",
    kwShowCards: "Karten mit diesem Begriff",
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
    heroBadge: "For New Planeswalkers & Commander Players",
    heroTitle: "Everything You Need to Know for <span class=\"text-ember\">Magic: The Gathering</span>",
    heroLead: "From the 5 colors of mana and exact turn phases to a <strong>complete bilingual glossary of every keyword (English &amp; German)</strong> and a hands-on <strong>Commander deckbuilding guide</strong>.",
    heroCtaKeywords: "Browse Keywords",
    heroCtaCommander: "Commander Guide",
    heroCtaBasics: "Learn the Rules",
    statKeywords: "Terms (EN & DE)",
    statColorsNum: "5 Colors",
    statColorsLabel: "WUBRG Color Pie",
    statDeckNum: "100 Cards",
    statDeckLabel: "Commander Planner",
    heroPanelKicker: "Arcane Index · Quick Lookup",
    heroPanelTitle: "What does … mean?",
    heroSearchPlaceholder: "e.g. Flying, Flugfähigkeit, Trample, Ward, Haste …",
    searchBtn: "Search",
    goldenRuleTitle: "The Golden Rule of Magic",
    goldenRuleText: '<strong>Card text overrides game rules:</strong> Whenever a card directly contradicts the general rules (e.g., “You have no maximum hand size”), the card always wins.',
    sec1Tag: "Chapter 1 · The Foundation",
    sec1Title: "Basics, Colors & Card Types",
    sec1Desc: 'In Magic, you play as a <em>Planeswalker</em>. You tap lands to generate magical energy (<strong>Mana</strong>) and cast creatures and spells to reduce your opponents’ life totals to <strong>0</strong>.',
    goal1Title: "Starting Life & Winning",
    goal1Text: 'In standard 1v1 formats, you start with <strong>20 life</strong> and at least <strong>60 cards</strong>. In the popular multiplayer <strong>Commander</strong> format, you start with <strong>40 life</strong> and exactly <strong>100 cards</strong>.',
    goal2Title: "Opening Hand & Mulligan",
    goal2Text: "Each player draws <strong>7 cards</strong> to start. If you have too few or too many lands (2–4 is usually ideal), you can take a <strong>Mulligan</strong>: shuffle back, draw 7, and put 1 card on the bottom of your library for each mulligan taken (London Mulligan). In multiplayer games like Commander your <strong>first mulligan is free</strong> — you put no card on the bottom for it.",
    goal3Title: "How Do You Lose?",
    goal3Text: 'You lose if your life drops to <strong>0 or less</strong>, you must draw from an <strong>empty library</strong>, you get <strong>10 Poison Counters</strong>, or in Commander you take <strong>21 combat damage</strong> from a single Commander.',
    colorsTitle: "The 5 Colors of Magic (WUBRG)",
    colorsDesc: "Click any color on the mana wheel or bar to explore its philosophy, strengths, weaknesses, and signature mechanics.",
    wheelCaption: "Each color has <strong>two allies</strong> (its neighbors in the pentagon) and <strong>two enemies</strong> (the non-adjacent colors). The dashed lines connect the enemies.",
    anatomyHeading: "Anatomy of a Magic Card",
    anatomySub: "Click, tap or use the keyboard on any zone of the card to learn what each part means.",
    mockCardName: "Sunwarden <small>(Sonnenwächter)</small>",
    mockCardType: "Creature — Angel",
    mockCardRules: "<strong>Flying</strong> <em>(Flugfähigkeit)</em>, <strong>Vigilance</strong> <em>(Wachsamkeit)</em>",
    mockCardFlavor: "“She never sleeps. The dark knows it.”",
    cardTypesHeading: "Card Types",
    cardTypesSub: "All core card types with English & German names and casting timing rules.",
    zonesTitle: "Game Zones",
    zonesItems: [
      { title: "Library (Bibliothek)", desc: "Your face-down draw deck. You cannot look through it unless an effect tells you to." },
      { title: "Hand (Hand)", desc: "Cards you are holding. At the end of your turn, the normal maximum hand size is <strong>7 cards</strong>." },
      { title: "Battlefield (Im Spiel / Schlachtfeld)", desc: "Where <em>permanents</em> live: lands, creatures, artifacts, enchantments, planeswalkers. The official German zone name is “Im Spiel”; players also say “Schlachtfeld”." },
      { title: "Graveyard (Friedhof)", desc: "Your face-up discard pile for used instants/sorceries and destroyed creatures." },
      { title: "Exile (Exil)", desc: "Cards taken out of the normal flow of the game. Only specific effects bring them back — graveyard effects can’t reach them." },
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
    sec3Desc: "Search the most important <strong>keyword abilities, keyword actions and rules terms</strong> with English original, German name, rules explanation and practical tips.",
    keywordSearchPlaceholder: "Search (e.g. Flying, Flugfähigkeit, Ward, Abwehr, Trample, Mill …)",
    allCategory: "All",
    resultsCount: (shown, total) => `${shown} of ${total} keywords`,
    emptyKeywordsTitle: "No matching keywords found.",
    emptyKeywordsSub: "Try another English or German term (e.g. “Flying”, “Flugfähigkeit”, “Ward”, “Trample”).",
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
    sec4Desc: "Commander is a social <strong>multiplayer format</strong> (usually four players, free-for-all) focused on creativity, synergy, and epic games. Here are the format rules, common pitfalls, and a proven deckbuilding template.",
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
    deckPerfect: (c) => `Perfect! ${c} Commander${c > 1 ? "s" : ""} + ${100 - c} cards = 100 cards.`,
    deckMissing: (n) => `${n} more cards needed to reach 100 (including your Commander).`,
    deckOver: (n) => `Warning: ${n} cards too many! Maximum is 100.`,
    fbLandsLow: "Too few lands (< 33): high risk of getting mana-screwed early.",
    fbLandsHigh: "Very high land count (> 40): usually only worthwhile in specialized decks (e.g. Landfall).",
    fbLandsOk: "Land count is in the healthy range (35–40; most decks play 36–38).",
    fbRampLow: "Low ramp (< 8): you may fall behind the table on mana.",
    fbRampOk: "Solid mana acceleration (Ramp).",
    fbDrawLow: "Low card draw (< 8): risk of running out of gas in the late game.",
    fbDrawOk: "Healthy card draw engine.",
    fbRemovalLow: "Low interaction (< 8 removal + wipes): opponents’ threats may stick unchecked.",
    fbRemovalOk: "Well-balanced single-target removal and board wipes.",
    staplesTitle: "Popular Budget & Format Staples (Examples)",
    staplesItems: [
      "<strong>Ramp:</strong> Sol Ring, Arcane Signet, Wayfarer’s Bauble, Rampant Growth, Signets / Talismans",
      "<strong>Lands:</strong> Command Tower, Exotic Orchard, Path of Ancestry, Evolving Wilds",
      "<strong>Removal:</strong> Swords to Plowshares, Beast Within, Generous Gift, Chaos Warp, Counterspell",
      "<strong>Board Wipes:</strong> Blasphemous Act, Wrath of God, Austere Command, Farewell (Game Changer)"
    ],
    rule0Title: "Rule Zero, Power Level & Brackets",
    rule0Intro: 'Because Commander is a casual social format, follow the most important rule: <strong>Take 2 minutes before the game to talk about your decks!</strong>',
    rule0Items: [
      "<strong>Bracket 1 – Exhibition:</strong> Themed decks where the concept comes first and winning is secondary. Stretching card legality (e.g. with Un-cards) can be fine here — if everyone at the table agrees.",
      "<strong>Bracket 2 – Core:</strong> Solid default decks for most pods: no Game Changers, no mass land denial, and no intentional two-card infinite combos.",
      "<strong>Bracket 3 – Upgraded:</strong> Souped-up decks with a clear plan and a better mana base. Up to 3 <em>Game Changers</em> are allowed — cards that shape a game far above average.",
      "<strong>Bracket 4 – Optimized &amp; Bracket 5 – cEDH:</strong> Maximum power with no restrictions, or the competitive metagame. Only play it when everyone at the table wants exactly that!",
      "<strong>Important:</strong> Brackets are a conversation starter, not a law — and still in beta according to Wizards (as of February 2026). Precons are no longer automatically Bracket 2 since the last update. Current details: <a href=\"https://magic.wizards.com/en/news/announcements/commander-brackets-beta-update-february-9-2026\" target=\"_blank\" rel=\"noopener noreferrer\">Wizards of the Coast on Commander Brackets</a>.",
      "<strong>Rule 0 Topics:</strong> Does anyone run infinite combos, extra turns, mass land destruction (MLD), or heavy stax? Aligning upfront keeps games fun."
    ],
    politicsTitle: "Multiplayer Tactics & Table Politics",
    politicsItems: [
      "<strong>Threat Assessment:</strong> Don’t reflexively remove the first creature that attacks you. Watch who is drawing the most cards, ramping hardest, or assembling a combo.",
      "<strong>Don’t Become the Archenemy Too Early:</strong> Running away with the board on turn 3 invites 3 players’ removal onto you. Sometimes holding back a threat is smarter.",
      "<strong>Table Deals:</strong> Politics are part of Commander (“I won’t attack you if you blow up that artifact”). Keep your promises — credibility matters across games.",
      "<strong>Precon Tip to Start:</strong> A recent Wizards Commander precon is a good entry point. Upgrade slow tap-lands and off-theme cards first, adding better ramp and card draw."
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
    footerLeft: "<strong>MTG Compendium</strong> — Interactive Guide for Magic: The Gathering (English & German)",
    footerRight: "Fan project for learning and play. Magic: The Gathering is a trademark of Wizards of the Coast. Names and rules follow the German Comprehensive Rules (as of Nov 6, 2026); the official rules prevail in any dispute.",
    mockCardNote: "Illustrative example card — not a real card.",
    sec3Note: "Complete according to the Comprehensive Rules of November 6, 2026: all 195 keyword abilities, 71 keyword actions and 66 ability words, plus variants (e.g. megamorph), predefined tokens, counters, designations like the monarch and flavor words like “Grand Summon” — with official German names from the German rules. The most important terms come with practical tips; find all others via search or “Show all”. Colloquial German terms like “Fliegen” or “Schleier” work too.",
    kwAlias: "Also called:",
    kwTypeKeyword: "Keyword ability",
    kwTypeAction: "Keyword action",
    kwTypeTerm: "Rules term",
    kwTypeAbilityWord: "Ability word",
    partnerToggle: "Partner Commanders (2 Commanders + 98 cards)",
    fbLandsTight: "Tight (33–34 lands): only sensible with lots of ramp and a low curve.",
    fbRampMid: "Ramp is tight (8–9): 10–12 is the common recommendation.",
    fbDrawMid: "Card draw is tight (8–9): 10–12 is the common recommendation.",
    fbRemovalMid: "Interaction is tight (8–9): 10–14 including 2–4 board wipes is common.",
    ariaMainNav: "Main navigation",
    ariaNavToggle: "Open menu",
    ariaLang: "Sprache wählen / Language",
    ariaHeroSearch: "Quick keyword search",
    ariaQuickTags: "Popular searches",
    ariaFilters: "Filter categories",
    ariaManaTabs: "Choose a Magic color",
    ariaKeywordSearch: "Search keywords",
    ariaAnatomy: "Anatomy of the example card",
    titleClear: "Clear search",
    skipLink: "Skip to content",
    noscriptNote: "This page needs JavaScript to show the glossary, planner and card register.",
    navStart: "Home",
    navCards: "Cards",
    showcaseTitle: "From the Archive",
    cardsTitle: "Card Register",
    cardsDesc: "Real Magic cards, live from the Scryfall database. Click a card for the large view.",
    loadMore: "Load more cards",
    cardSearchPlaceholder: "Card name, e.g. Lightning Bolt",
    ariaCardSearch: "Search for a card",
    ariaCardColors: "Filter by color",
    ariaCardKeywords: "Filter by keyword",
    ariaPrev: "Previous",
    ariaNext: "Next",
    cardsSearching: "Searching the archive …",
    cardsRetry: "Change your search and try again.",
    cardsNone: "No cards found.",
    showcaseOffline: "The showcase needs an internet connection.",
    modalClose: "Close",
    scryfallCredit: "Card data and images from Scryfall. Magic cards © Wizards of the Coast.",
    kwShowAll: (n) => `Show all ${n} terms`,
    kwShowCore: "Show core terms only",
    kwRule: "Rule",
    motionPause: "Pause animations",
    motionPlay: "Resume animations",
    kwShowCards: "Cards with this term",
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
    "id": "W",
    "symbol": "W",
    "pipClass": "pip-w",
    "accent": "#f4ecc9",
    "name": {
      "de": "Weiß",
      "en": "White"
    },
    "land": {
      "de": "Ebene",
      "en": "Plains"
    },
    "philosophy": {
      "de": "Ordnung, Schutz, Gemeinschaft und Gerechtigkeit. Weiß schützt das eigene Team und stellt faire Regeln für alle auf.",
      "en": "Order, protection, community, and justice. White shields its allies and enforces fair rules on the battlefield."
    },
    "strengths": {
      "de": "Kleine Kreaturen-Armeen (Tokens), Lebenspunkte gewinnen, Verzauberungen & Artefakte entfernen, Massenvernichtung (Board Wipes), Schutz-Effekte.",
      "en": "Go-wide creature armies (tokens), lifegain, removing artifacts & enchantments, board wipes, and protection effects."
    },
    "weaknesses": {
      "de": "Schwächer beim direkten Kartenziehen und bei schneller Mana-Beschleunigung (Ramp).",
      "en": "Less explosive raw card draw and fewer ways to ramp mana quickly."
    },
    "keywords": {
      "de": "Flugfähigkeit (Flying), Wachsamkeit (Vigilance), Lebensverknüpfung (Lifelink), Erstschlag (First Strike), Schutz (Protection)",
      "en": "Flying, Vigilance, Lifelink, First Strike, Protection"
    }
  },
  {
    "id": "U",
    "symbol": "U",
    "pipClass": "pip-u",
    "accent": "#2383d6",
    "name": {
      "de": "Blau",
      "en": "Blue"
    },
    "land": {
      "de": "Insel",
      "en": "Island"
    },
    "philosophy": {
      "de": "Wissen, List, Kontrolle und Perfektion. Blau will alles wissen und den Spielverlauf exakt steuern.",
      "en": "Knowledge, cunning, control, and perfection. Blue seeks total information and manipulates the flow of the game."
    },
    "strengths": {
      "de": "Kartenziehen, Zaubersprüche neutralisieren (Counterspells), Kreaturen auf die Hand zurückschicken (Bounce), Fliegende Kreaturen.",
      "en": "Card draw, counterspells, bouncing permanents back to hand, and evasive flying creatures."
    },
    "weaknesses": {
      "de": "Kann bereits liegende Kreaturen oder Verzauberungen schwer dauerhaft zerstören; kleinere Kreaturen im frühen Kampf.",
      "en": "Struggles to permanently destroy threats already on the battlefield; weaker early combat stats."
    },
    "keywords": {
      "de": "Flugfähigkeit (Flying), Aufblitzen (Flash), Hellsicht (Scry), Abwehr (Ward), Fluchsicher (Hexproof)",
      "en": "Flying, Flash, Scry, Ward, Hexproof"
    }
  },
  {
    "id": "B",
    "symbol": "B",
    "pipClass": "pip-b",
    "accent": "#9a70cc",
    "name": {
      "de": "Schwarz",
      "en": "Black"
    },
    "land": {
      "de": "Sumpf",
      "en": "Swamp"
    },
    "philosophy": {
      "de": "Macht um jeden Preis. Schwarz nutzt eigene Lebenspunkte, eigene Kreaturen und den Friedhof als Ressource.",
      "en": "Power at any cost. Black treats its own life total, creatures, and graveyard as expendable resources."
    },
    "strengths": {
      "de": "Direkte Kreaturenzerstörung, Karten aus dem Friedhof zurückholen (Reanimation), Karten suchen (Tutoren), Handkarten abwerfen lassen.",
      "en": "Direct creature destruction, reanimation from the graveyard, tutors (deck searching), and hand disruption."
    },
    "weaknesses": {
      "de": "Sehr schwerfällig gegen Artefakte und viele Verzauberungen; bezahlt oft eigene Lebenspunkte.",
      "en": "Struggles to remove artifacts and many enchantments; frequently pays life for effects."
    },
    "keywords": {
      "de": "Todesberührung (Deathtouch), Bedrohlich (Menace), Lebensverknüpfung (Lifelink), Opfern (Sacrifice)",
      "en": "Deathtouch, Menace, Lifelink, Sacrifice"
    }
  },
  {
    "id": "R",
    "symbol": "R",
    "pipClass": "pip-r",
    "accent": "#df493e",
    "name": {
      "de": "Rot",
      "en": "Red"
    },
    "land": {
      "de": "Gebirge",
      "en": "Mountain"
    },
    "philosophy": {
      "de": "Freiheit, Leidenschaft, Geschwindigkeit und Impuls. Rot schlägt sofort zu, bevor der Gegner sich aufbauen kann.",
      "en": "Freedom, passion, speed, and impulse. Red strikes fast and hard before opponents can stabilize."
    },
    "strengths": {
      "de": "Direkter Schaden (Burn) auf Kreaturen oder Spieler, schnelle Kreaturen mit Eile, Artefakte zerstören, temporäres Mana & Impuls-Ziehen.",
      "en": "Direct damage (burn) to creatures or players, fast Haste attackers, artifact destruction, and impulse draw."
    },
    "weaknesses": {
      "de": "Kaum Möglichkeiten gegen Verzauberungen; geht im langen Spiel oft die Luft (Handkarten) aus.",
      "en": "Almost no answers to enchantments; can run out of cards in long, grindy games."
    },
    "keywords": {
      "de": "Eile (Haste), Erstschlag (First Strike), Trampelschaden (Trample), Bedrohlich (Menace), Anstacheln (Goad)",
      "en": "Haste, First Strike, Trample, Menace, Goad"
    }
  },
  {
    "id": "G",
    "symbol": "G",
    "pipClass": "pip-g",
    "accent": "#28a05e",
    "name": {
      "de": "Grün",
      "en": "Green"
    },
    "land": {
      "de": "Wald",
      "en": "Forest"
    },
    "philosophy": {
      "de": "Natur, Wachstum, Instinkt und Stärke. Grün sammelt schnell viel Mana und spielt die größten Kreaturen.",
      "en": "Nature, growth, instinct, and strength. Green ramps mana rapidly and dominates with massive creatures."
    },
    "strengths": {
      "de": "Mana-Beschleunigung (Ramp durch zusätzliche Länder), riesige Kreaturen, Artefakte & Verzauberungen zerstören, +1/+1-Marken.",
      "en": "Land ramp, oversized creatures, destroying artifacts & enchantments, and +1/+1 counter synergies."
    },
    "weaknesses": {
      "de": "Wenig direkte Kreaturenzerstörung ohne eigene Kreaturen („Kämpfen“), wenig Schutz vor Fliegern außer Reichweite.",
      "en": "Relies on its own creatures (“Fight”) to remove opposing creatures; weak to flyers without Reach."
    },
    "keywords": {
      "de": "Trampelschaden (Trample), Reichweite (Reach), Wachsamkeit (Vigilance), Fluchsicher (Hexproof)",
      "en": "Trample, Reach, Vigilance, Hexproof"
    }
  }
];

const CARD_ANATOMY = {
  "name-mana": {
    "de": {
      "title": "Kartenname & Manakosten (Name & Mana Cost)",
      "text": "Links steht der Name (im Commander darf jeder Nicht-Standardland-Name nur 1× vorkommen). Rechts stehen die Manakosten: Eine Zahl wie {3} bedeutet beliebiges Mana; Symbole wie {W}{W} verlangen exakt weißes Mana."
    },
    "en": {
      "title": "Card Name & Mana Cost",
      "text": "Top left shows the card name (in Commander, only 1 copy of each non-basic card name is allowed). Top right shows the mana cost: {3} can be paid with any mana, while {W}{W} requires two white mana."
    }
  },
  "art": {
    "de": {
      "title": "Illustration (Artwork)",
      "text": "Zeigt die Welt und Atmosphäre der Karte. Für die Spielregeln hat das Bild selbst keine Bedeutung."
    },
    "en": {
      "title": "Artwork",
      "text": "Illustrates the lore and atmosphere of the card. The art itself has no effect on gameplay rules."
    }
  },
  "typeline": {
    "de": {
      "title": "Typzeile & Editionssymbol (Type Line & Set Symbol)",
      "text": "Links stehen Kartentyp und Untertyp (z. B. Kreatur — Engel). Rechts zeigt das Symbol die Edition und über die Farbe die Seltenheit: Schwarz = Common, Silber = Uncommon, Gold = Rare, Orange = Mythic."
    },
    "en": {
      "title": "Type Line & Set Symbol",
      "text": "Shows card type and subtype (e.g., Creature — Angel). On the right, the set icon’s color shows rarity: Black = Common, Silver = Uncommon, Gold = Rare, Orange-Red = Mythic Rare."
    }
  },
  "textbox": {
    "de": {
      "title": "Textbox & Geschmackstext (Rules Text & Flavor Text)",
      "text": "Oben stehen die spielrelevanten Schlüsselwörter und Fähigkeiten. Darunter folgt manchmal ein kursiver Story-Satz (Flavor Text), der keine Regelwirkung hat."
    },
    "en": {
      "title": "Rules Text & Flavor Text",
      "text": "The top section contains rules, keywords, and abilities. Below the divider line, italicized flavor text adds story lore with zero impact on rules."
    }
  },
  "pt": {
    "de": {
      "title": "Stärke / Widerstandskraft (Power / Toughness)",
      "text": "Steht nur bei Kreaturen (und Fahrzeugen). Die linke Zahl (Stärke) bestimmt den Kampfschaden, die rechte Zahl (Widerstandskraft), wie viel Schaden sie in einem Zug aushält."
    },
    "en": {
      "title": "Power / Toughness",
      "text": "Appears on creatures (and Vehicles). Power (left) is the combat damage it deals; Toughness (right) is how much damage in one turn it takes to destroy it."
    }
  }
};

const CARD_TYPES = [
  {
    "de": "Land",
    "en": "Land",
    "timing": {
      "de": "1 pro Zug (Hauptphase)",
      "en": "1 per turn (Main Phase)"
    },
    "desc": {
      "de": "Die Grundlage deines Spiels. Länder kosten kein Mana, sondern werden für Mana getappt (um 90° gedreht). Pro eigenem Zug darfst du normalerweise 1 Land ausspielen.",
      "en": "Your mana foundation. Lands cost no mana to play; instead, you tap them (turn 90°) for mana. Normally you may play 1 land per turn."
    }
  },
  {
    "de": "Kreatur",
    "en": "Creature",
    "timing": {
      "de": "Hauptphase (Stapel leer)",
      "en": "Main Phase (empty stack)"
    },
    "desc": {
      "de": "Deine Kämpfer zum Angreifen und Blocken. Neu ausgespielte Kreaturen haben im ersten Zug Einsatzverzögerung (Summoning Sickness), außer sie haben Eile (Haste).",
      "en": "Your fighters for attacking and blocking. Newly entered creatures have Summoning Sickness on their first turn unless they have Haste."
    }
  },
  {
    "de": "Spontanzauber",
    "en": "Instant",
    "timing": {
      "de": "Jederzeit (wenn Priorität)",
      "en": "Anytime (with priority)"
    },
    "desc": {
      "de": "Extrem flexibel! Kann auch im Zug der Gegner oder mitten im Kampf als Reaktion auf dem Stapel gespielt werden. Landet danach im Friedhof.",
      "en": "Maximum flexibility! Can be cast during opponents’ turns or mid-combat in response on the stack, then goes to the graveyard."
    }
  },
  {
    "de": "Hexerei",
    "en": "Sorcery",
    "timing": {
      "de": "Eigene Hauptphase",
      "en": "Your Main Phase"
    },
    "desc": {
      "de": "Mächtige Einmal-Effekte, die du nur in deiner eigenen Hauptphase wirken kannst, während der Stapel leer ist. Danach ab in den Friedhof.",
      "en": "One-shot spells you can only cast during your own Main Phase while the stack is empty. Goes to the graveyard afterward."
    }
  },
  {
    "de": "Verzauberung",
    "en": "Enchantment",
    "timing": {
      "de": "Eigene Hauptphase",
      "en": "Your Main Phase"
    },
    "desc": {
      "de": "Bleibt dauerhaft auf dem Schlachtfeld und verändert Regeln oder stärkt Kreaturen. Untertyp „Aura“ wird direkt an ein Ziel angelegt.",
      "en": "Stays on the battlefield permanently, altering game rules or buffing creatures. “Auras” attach directly to a chosen target."
    }
  },
  {
    "de": "Artefakt",
    "en": "Artifact",
    "timing": {
      "de": "Eigene Hauptphase",
      "en": "Your Main Phase"
    },
    "desc": {
      "de": "Magische Gegenstände, meist farblos. Wichtig im Commander als Mana-Steine (z. B. Sol Ring) oder als Ausrüstung (Equipment) für Kreaturen.",
      "en": "Magical objects, usually colorless. Crucial in Commander as mana rocks (like Sol Ring) or Equipment attached to creatures."
    }
  },
  {
    "de": "Planeswalker",
    "en": "Planeswalker",
    "timing": {
      "de": "Eigene Hauptphase",
      "en": "Your Main Phase"
    },
    "desc": {
      "de": "Verbündete mit Loyalitätsmarken. Einmal pro eigenem Zug darfst du eine ihrer (+ / -) Loyalitätsfähigkeiten aktivieren. Gegner können sie direkt angreifen!",
      "en": "Allies with loyalty counters. Once per turn on your Main Phase you may activate one (+/-) loyalty ability. Opponents can attack them directly!"
    }
  },
  {
    "de": "Schlacht",
    "en": "Battle",
    "timing": {
      "de": "Eigene Hauptphase",
      "en": "Your Main Phase"
    },
    "desc": {
      "de": "Schlachten haben Abwehrmarken und können wie Planeswalker angegriffen werden. Wird eine Schlacht besiegt, passiert etwas — Details stehen auf der Karte.",
      "en": "Battles have defense counters and can be attacked like planeswalkers. When a battle is defeated something happens — details are on the card."
    }
  },
  {
    "de": "Legendär (Übertyp)",
    "en": "Legendary",
    "timing": {
      "de": "Legendenregel",
      "en": "Legend Rule"
    },
    "desc": {
      "de": "Du darfst von einer legendären Karte mit demselben Namen immer nur 1 Exemplar gleichzeitig kontrollieren. Legendäre Kreaturen können im Commander dein Anführer sein.",
      "en": "You can only control 1 permanent with a given legendary name at a time. Legendary creatures can lead your deck as your Commander."
    }
  }
];

const TURN_PHASES = [
  {
    "num": {
      "de": "Phase 1",
      "en": "Phase 1"
    },
    "de": "Startphase",
    "en": "Beginning Phase",
    "summary": {
      "de": "Du machst deine Karten wieder einsatzbereit und ziehst deine Karte für den Zug. Die Phase besteht aus drei Segmenten.",
      "en": "You refresh your tapped permanents and draw your card for the turn. The phase has three steps."
    },
    "steps": [
      {
        "name": {
          "de": "1. Enttappsegment (Untap Step)",
          "en": "1. Untap Step"
        },
        "desc": {
          "de": "Alle deine getappten bleibenden Karten werden wieder senkrecht gedreht (enttappt). In diesem Segment erhält niemand Priorität — es kann also kein Zauber gewirkt werden.",
          "en": "Turn all your tapped permanents upright again. Nobody receives priority here, so no spells can be cast."
        }
      },
      {
        "name": {
          "de": "2. Versorgungssegment (Upkeep Step)",
          "en": "2. Upkeep Step"
        },
        "desc": {
          "de": "Ausgelöste Fähigkeiten („Zu Beginn deines Versorgungssegments …“) gehen auf den Stapel. Danach erhalten die Spieler Priorität und dürfen Spontanzauber wirken.",
          "en": "“At the beginning of your upkeep…” triggers go on the stack, followed by a round of priority for instant-speed plays."
        }
      },
      {
        "name": {
          "de": "3. Ziehsegment (Draw Step)",
          "en": "3. Draw Step"
        },
        "desc": {
          "de": "Du ziehst 1 Karte. In einer Partie mit zwei Spielern überspringt der Startspieler dieses Segment in seinem 1. Zug; in Mehrspielerpartien wie Commander zieht jeder auch im 1. Zug (Regel 103.8).",
          "en": "Draw 1 card. In a two-player game the starting player skips this step on their first turn; in multiplayer games like Commander everyone draws on their first turn (rule 103.8)."
        }
      }
    ],
    "tipTitle": {
      "de": "Wichtig für Einsteiger",
      "en": "Beginner Reminder"
    },
    "tipText": {
      "de": "Reihenfolge merken: Enttappen → Versorgung → Ziehen. Versorgungs-Auslöser passieren also, bevor du deine Karte ziehst.",
      "en": "Remember the order: Untap → Upkeep → Draw. Upkeep triggers therefore happen before you draw."
    }
  },
  {
    "num": {
      "de": "Phase 2",
      "en": "Phase 2"
    },
    "de": "1. Hauptphase",
    "en": "Precombat Main Phase",
    "summary": {
      "de": "Offiziell „Vor-dem-Kampf-Hauptphase“: dein erstes Fenster für Länder, Kreaturen, Hexereien, Artefakte, Verzauberungen und Planeswalker.",
      "en": "Your first window to play a land and cast creatures, sorceries, artifacts, enchantments, and planeswalkers."
    },
    "steps": [
      {
        "name": {
          "de": "Länder & langsame Zauber",
          "en": "Lands & Sorcery-Speed Plays"
        },
        "desc": {
          "de": "Du darfst 1 Land spielen (normalerweise) und Kreaturen, Hexereien, Artefakte, Verzauberungen und Planeswalker wirken — aber nur in deiner Hauptphase und nur bei leerem Stapel. Spontanzauber gehen immer.",
          "en": "You may play 1 land (normally) and cast creatures, sorceries, artifacts, enchantments and planeswalkers — but only in your main phase with an empty stack. Instants can always be cast."
        }
      },
      {
        "name": {
          "de": "Faustregel (keine Regel!)",
          "en": "Rule of thumb (not a rule!)"
        },
        "desc": {
          "de": "Was du vor dem Kampf nicht brauchst, kannst du oft in die 2. Hauptphase schieben, damit du im Kampf dein Mana nicht verrätst. Ramp, Anführer-Effekte und alles, was den Angriff stärkt, spielst du dagegen meist vorher.",
          "en": "What you don’t need before combat can often wait for your second main phase so you don’t reveal your mana. Ramp, lords and anything that improves your attack usually goes first."
        }
      }
    ],
    "tipTitle": {
      "de": "Profi-Gewohnheit (Faustregel)",
      "en": "Pro Habit (rule of thumb)"
    },
    "tipText": {
      "de": "Offenes Mana vor dem Angriff lässt Gegner einen Trick fürchten. Das ist Taktik, kein Muss: Gute Spieler entscheiden jede Runde neu.",
      "en": "Open mana before combat makes opponents respect a trick. That’s tactics, not a requirement: good players decide anew every turn."
    }
  },
  {
    "num": {
      "de": "Phase 3",
      "en": "Phase 3"
    },
    "de": "Kampfphase",
    "en": "Combat Phase",
    "summary": {
      "de": "Hier greifen deine Kreaturen gegnerische Spieler, Planeswalker oder Schlachten an. Fünf Segmente — Blocker- und Schadenssegment entfallen, wenn niemand angreift.",
      "en": "Your creatures attack opposing players, planeswalkers or battles. Five steps — the declare-blockers and damage steps are skipped if nothing attacks."
    },
    "steps": [
      {
        "name": {
          "de": "1. Beginn-des-Kampfes-Segment",
          "en": "1. Beginning of Combat"
        },
        "desc": {
          "de": "Letzte Gelegenheit, vor der Angriffsansage etwas zu tun — etwa eine Kreatur zu tappen oder Effekte „zu Beginn des Kampfes“ zu nutzen.",
          "en": "Last chance to act before attackers are declared — e.g. tap down a creature or use “at the beginning of combat” effects."
        }
      },
      {
        "name": {
          "de": "2. Angreifer-deklarieren-Segment",
          "en": "2. Declare Attackers"
        },
        "desc": {
          "de": "Du bestimmst alle Angreifer gleichzeitig und tappst sie (außer sie haben Wachsamkeit). Jeder Angreifer greift einen Spieler, Planeswalker oder eine Schlacht an — niemals direkt eine Kreatur. Im Commander darfst du auf verschiedene Gegner verteilen.",
          "en": "Choose all attackers at once and tap them (unless they have Vigilance). Each attacker attacks a player, planeswalker or battle — never a creature directly. In Commander you may split attackers among different opponents."
        }
      },
      {
        "name": {
          "de": "3. Blocker-deklarieren-Segment",
          "en": "3. Declare Blockers"
        },
        "desc": {
          "de": "Der verteidigende Spieler bestimmt, welche seiner ungetappten Kreaturen welche Angreifer blocken. Mehrere Blocker gegen einen Angreifer sind erlaubt.",
          "en": "The defending player assigns untapped creatures to block attackers. Multiple blockers on one attacker are allowed."
        }
      },
      {
        "name": {
          "de": "4. Kampfschadensegment",
          "en": "4. Combat Damage"
        },
        "desc": {
          "de": "Ist eine Kreatur mit Erstschlag oder Doppelschlag beteiligt, gibt es zwei Schadenssegmente: erst teilen Kreaturen mit Erstschlag/Doppelschlag Schaden aus, danach alle ohne Erstschlag sowie die mit Doppelschlag. Sonst wird der Schaden in einem Segment gleichzeitig verteilt.",
          "en": "If a First Strike or Double Strike creature is involved there are two damage steps: first the First Strike/Double Strike creatures deal damage, then all creatures without First Strike plus the Double Strikers. Otherwise damage is dealt simultaneously in one step."
        }
      },
      {
        "name": {
          "de": "5. Ende-des-Kampfes-Segment",
          "en": "5. End of Combat"
        },
        "desc": {
          "de": "Letztes Fenster der Kampfphase: Effekte „am Ende des Kampfes“ lösen aus, danach werden alle Kreaturen aus dem Kampf entfernt.",
          "en": "Last window of the combat phase: “at end of combat” effects trigger, then all creatures are removed from combat."
        }
      }
    ],
    "tipTitle": {
      "de": "Häufiger Irrtum",
      "en": "Common Myth"
    },
    "tipText": {
      "de": "In Magic greifst du NICHT gegnerische Kreaturen an. Du greifst den Spieler (oder Planeswalker/Schlacht) an, und der Verteidiger entscheidet, ob und wie er blockt!",
      "en": "In Magic you do NOT attack opposing creatures. You attack the player (or planeswalker/battle), and the defender chooses whether and how to block!"
    }
  },
  {
    "num": {
      "de": "Phase 4",
      "en": "Phase 4"
    },
    "de": "2. Hauptphase",
    "en": "Postcombat Main Phase",
    "summary": {
      "de": "Offiziell „Nach-dem-Kampf-Hauptphase“: Nach dem Kampf baust du dein Spiel mit dem restlichen Mana weiter aus.",
      "en": "Develop your board after combat using your remaining mana."
    },
    "steps": [
      {
        "name": {
          "de": "Aufbauen",
          "en": "Develop your board"
        },
        "desc": {
          "de": "Spiele jetzt Kreaturen ohne Eile, Artefakte, Verzauberungen oder das Land für diesen Zug, falls du noch keins gespielt hast.",
          "en": "Cast creatures without Haste, artifacts, enchantments, or your land for the turn if you haven’t played one yet."
        }
      },
      {
        "name": {
          "de": "Mit mehr Informationen planen",
          "en": "Plan with more information"
        },
        "desc": {
          "de": "Nach dem Kampf weißt du, welche Blocker gefallen sind und wie viele Lebenspunkte dir noch fehlen — das hilft bei der Entscheidung, was du jetzt ausspielst.",
          "en": "After combat you know which blockers died and how much life you still need — that helps decide what to cast now."
        }
      }
    ],
    "tipTitle": {
      "de": "Warum Phase 4 nützlich ist",
      "en": "Why Phase 4 Matters"
    },
    "tipText": {
      "de": "Wer teure Karten erst nach dem Kampf spielt, kann im Kampf mit offenem Mana bluffen und auf Blocks reagieren. Nicht jede Karte profitiert davon — Ramp zum Beispiel meist nicht.",
      "en": "Waiting until after combat lets you bluff instant-speed plays and react to blocks. Not every card benefits — ramp, for example, usually doesn’t."
    }
  },
  {
    "num": {
      "de": "Phase 5",
      "en": "Phase 5"
    },
    "de": "Endphase",
    "en": "Ending Phase",
    "summary": {
      "de": "Der Zug klingt aus: temporäre Effekte enden, Schaden wird entfernt und du wirfst auf die maximale Handkartenzahl ab.",
      "en": "The turn wraps up: temporary effects wear off, damage clears and you discard down to your maximum hand size."
    },
    "steps": [
      {
        "name": {
          "de": "1. Endsegment (End Step)",
          "en": "1. End Step"
        },
        "desc": {
          "de": "Fähigkeiten wie „Zu Beginn des Endsegments …“ lösen aus. Das Endsegment eines Gegners ist ein beliebter Moment, um eigene Spontanzauber zu wirken, bevor dein Zug beginnt.",
          "en": "“At the beginning of the end step…” abilities trigger. An opponent’s end step is a popular moment to cast your own instants right before your turn starts."
        }
      },
      {
        "name": {
          "de": "2. Aufräumsegment (Cleanup Step)",
          "en": "2. Cleanup Step"
        },
        "desc": {
          "de": "Hast du mehr Karten auf der Hand als deine maximale Handkartenzahl (normalerweise 7), wirfst du ab. Danach wird sämtlicher Schaden entfernt und „bis zum Ende des Zuges“-Effekte enden. Normalerweise erhält hier niemand Priorität.",
          "en": "Discard down to your maximum hand size (normally 7). Then all damage is removed and “until end of turn” effects end. Normally nobody receives priority here."
        }
      }
    ],
    "tipTitle": {
      "de": "Das Endsegment-Fenster (Faustregel)",
      "en": "The End-Step Window (rule of thumb)"
    },
    "tipText": {
      "de": "Kartenzieher und flexible Spontanzauber wirkst du oft im Endsegment des Gegners vor deinem Zug. Schutzzauber und Removal gegen eine akute Gefahr wirkst du dagegen sofort, wenn es nötig ist.",
      "en": "Instant-speed card draw and flexible instants are often cast in the end step of the opponent before your turn. Protection and removal against an immediate threat should be used right when needed."
    }
  }
];

const COMMANDER_CATEGORIES = [
  {
    "key": "lands",
    "label": {
      "de": "Länder (Lands)",
      "en": "Lands"
    },
    "min": 28,
    "max": 44,
    "hint": {
      "de": "Empfohlen: 36–38 Länder (bei sehr viel Ramp auch 35). Lieber ein Land zu viel als rundenlang nichts spielen zu können!",
      "en": "Recommended: 36–38 lands (35 with a lot of ramp). Better one land too many than missing land drops for turns!"
    }
  },
  {
    "key": "ramp",
    "label": {
      "de": "Mana-Beschleunigung (Ramp)",
      "en": "Mana Ramp"
    },
    "min": 0,
    "max": 20,
    "hint": {
      "de": "Empfohlen: 10–12 (Sol Ring, Signets, Talismans, grüne Land-Sucher wie Rampant Growth).",
      "en": "Recommended: 10–12 (Sol Ring, Arcane Signet, Talismans, green land ramp like Rampant Growth)."
    }
  },
  {
    "key": "draw",
    "label": {
      "de": "Kartenziehen (Card Draw)",
      "en": "Card Draw"
    },
    "min": 0,
    "max": 20,
    "hint": {
      "de": "Empfohlen: 10–12 Karten, die dir langfristig neue Handkarten liefern.",
      "en": "Recommended: 10–12 cards that keep your hand refilled over a long game."
    }
  },
  {
    "key": "removal",
    "label": {
      "de": "Einzel-Entfernung (Targeted Removal)",
      "en": "Single-Target Removal"
    },
    "min": 0,
    "max": 18,
    "hint": {
      "de": "Empfohlen: 8–10 (auch Antworten auf Verzauberungen & Artefakte, möglichst Spontanzauber). Zusammen mit den Wipes ergibt das 10–14.",
      "en": "Recommended: 8–10 (include artifact/enchantment answers, ideally at instant speed). With the wipes that makes 10–14."
    }
  },
  {
    "key": "wipes",
    "label": {
      "de": "Massenvernichtung (Board Wipes)",
      "en": "Board Wipes"
    },
    "min": 0,
    "max": 10,
    "hint": {
      "de": "Empfohlen: 2–4, um den Tisch zurückzusetzen, wenn ein Gegner zu weit vorn liegt.",
      "en": "Recommended: 2–4 to reset the table when one opponent pulls far ahead."
    }
  },
  {
    "key": "synergy",
    "label": {
      "de": "Kernstrategie & Synergie",
      "en": "Core Synergy & Win Cons"
    },
    "min": 10,
    "max": 45,
    "hint": {
      "de": "Das Herz deines Decks: Kreaturen, Verzauberungen, Kombos & Win Conditions rund um deinen Kommandeur.",
      "en": "The heart of your deck: payoffs, enablers, and finishers built around your Commander."
    }
  }
];

const COMMANDER_PRESETS = {
  "balanced": {
    "label": {
      "de": "Allrounder (Empfohlen)",
      "en": "All-Rounder (Recommended)"
    },
    "counts": {
      "lands": 37,
      "ramp": 11,
      "draw": 10,
      "removal": 9,
      "wipes": 3,
      "synergy": 29
    }
  },
  "aggro": {
    "label": {
      "de": "Aggro / Kampffokus",
      "en": "Aggro / Combat"
    },
    "counts": {
      "lands": 35,
      "ramp": 10,
      "draw": 10,
      "removal": 8,
      "wipes": 2,
      "synergy": 34
    }
  },
  "spellslinger": {
    "label": {
      "de": "Zauber / Kontrolle",
      "en": "Spellslinger / Control"
    },
    "counts": {
      "lands": 36,
      "ramp": 11,
      "draw": 12,
      "removal": 11,
      "wipes": 4,
      "synergy": 25
    }
  },
  "ramp": {
    "label": {
      "de": "Big Mana / Ramp",
      "en": "Big Mana / Ramp"
    },
    "counts": {
      "lands": 38,
      "ramp": 14,
      "draw": 11,
      "removal": 8,
      "wipes": 3,
      "synergy": 25
    }
  }
};

const BEGINNER_TIPS = [
  {
    "num": {
      "de": "Tipp 01",
      "en": "Tip 01"
    },
    "title": {
      "de": "Faustregel: Neue Kreaturen oft erst nach dem Kampf spielen",
      "en": "Rule of Thumb: Cast New Creatures After Combat"
    },
    "text": {
      "de": "Greife zuerst an und spiele Kreaturen ohne Eile danach in Phase 4. So musst du dein Mana im Kampf nicht verraten, und Gegner müssen Tricks fürchten. Ausnahme: Ramp, Anführer-Effekte und alles, was deinen Angriff verbessert, kommt besser davor.",
      "en": "Attack first, then deploy creatures without Haste afterward in Phase 4. You don’t reveal your mana during combat and opponents must respect tricks. Exception: ramp, lords and anything that improves your attack is better cast first."
    }
  },
  {
    "num": {
      "de": "Tipp 02",
      "en": "Tip 02"
    },
    "title": {
      "de": "Faustregel: Flexible Spontanzauber oft erst im Endsegment",
      "en": "Rule of Thumb: Flexible Instants Often Wait for the End Step"
    },
    "text": {
      "de": "Kartenzieher und flexible Spontanzauber wirkst du häufig im Endsegment des Gegners vor deinem Zug — dann hast du die meiste Information und enttappst direkt danach. Schutzzauber und Removal gegen eine akute Gefahr wirkst du dagegen, wenn es nötig ist, nicht erst später.",
      "en": "Cast instant-speed card draw and flexible instants in the end step of the opponent right before your turn — you have the most information and untap right afterward. Protection and removal against an acute threat should be used when needed, not later."
    }
  },
  {
    "num": {
      "de": "Tipp 03",
      "en": "Tip 03"
    },
    "title": {
      "de": "Lebenspunkte sind eine Ressource, kein Highscore",
      "en": "Life Is a Resource, Not a Score"
    },
    "text": {
      "de": "Ob du mit 40 oder mit 1 Lebenspunkt gewinnst, ist egal! Scheue dich nicht, Lebenspunkte für starke Effekte zu bezahlen (z. B. Shock-Länder, schwarze Kartenzieher) oder frühe kleine Angriffe durchzulassen, um Blocker zu schonen.",
      "en": "Winning at 1 life counts the exact same as winning at 40! Don’t be afraid to pay life for card draw or untapped lands, or take small hits to preserve blockers."
    }
  },
  {
    "num": {
      "de": "Tipp 04",
      "en": "Tip 04"
    },
    "title": {
      "de": "Achte auf eine gesunde Mana-Kurve",
      "en": "Watch Your Mana Curve"
    },
    "text": {
      "de": "Packe nicht nur teure 6- und 7-Mana-Karten ins Deck! Wenn du in den Zügen 1 bis 3 nichts tun kannst, hängst du im ganzen Spiel hinterher. Die meisten Karten sollten 2 bis 4 Mana kosten.",
      "en": "Don’t overload on 6- and 7-mana bombs! If you have nothing to cast on turns 1–3, you fall far behind. Keep the bulk of your spells at 2–4 mana."
    }
  },
  {
    "num": {
      "de": "Tipp 05",
      "en": "Tip 05"
    },
    "title": {
      "de": "Zerstören stoppt keine Fähigkeit auf dem Stapel",
      "en": "Destroying a Source Doesn’t Stop Its Ability"
    },
    "text": {
      "de": "Ein Klassiker: Wenn ein Gegner die Fähigkeit einer Kreatur aktiviert (oder ein „Kommt ins Spiel“-Effekt auslöst) und du die Kreatur daraufhin zerstörst, wird die Fähigkeit auf dem Stapel trotzdem noch ausgeführt!",
      "en": "Classic trap: destroying a creature after its ability is activated or triggered does NOT remove that ability from the stack — it will still resolve!"
    }
  },
  {
    "num": {
      "de": "Tipp 06",
      "en": "Tip 06"
    },
    "title": {
      "de": "Mana-Kreaturen sind keine Länder",
      "en": "Mana Dorks Are Not Lands"
    },
    "text": {
      "de": "Llanowar-Elfen geben {G}, sind aber KEIN Wald-Land. Wenn eine Karte sagt „Durchsuche deine Bibliothek nach einem Wald“, darfst du nur ein Land mit dem Untertyp Wald nehmen — keine Artefakte oder Mana-Kreaturen.",
      "en": "Llanowar Elves taps for {G}, but it is NOT a Forest land. Effects that search for a Forest only find cards with the Forest land subtype."
    }
  },
  {
    "num": {
      "de": "Tipp 07",
      "en": "Tip 07"
    },
    "title": {
      "de": "Immer zweimal genau lesen (RTFC)",
      "en": "Read Cards Literally"
    },
    "text": {
      "de": "Magic ist extrem wörtlich. Achte genau auf den Unterschied zwischen „Schaden zufügen“ vs. „Lebenspunkte verlieren“, „Bestimme ein Ziel“ vs. „Jeder/Alle“ sowie „Wenn“ vs. „Als“.",
      "en": "Magic rules are very literal. Notice key wording differences: “damage” vs. “lose life”, “target” vs. “each/all”, and “when” vs. “as”."
    }
  },
  {
    "num": {
      "de": "Tipp 08",
      "en": "Tip 08"
    },
    "title": {
      "de": "Lerne zuerst mit einem fertigen Starter-Deck",
      "en": "Start With a Precon or MTG Arena"
    },
    "text": {
      "de": "Bevor du hunderte Euro für Einzelkarten ausgibst: Starte mit einem Commander-Precon oder dem kostenlosen Tutorial in MTG Arena. So merkst du schnell, welche Farben und Spielstile dir wirklich Spaß machen.",
      "en": "Before buying lots of singles, try a preconstructed Commander deck or the free MTG Arena tutorial to discover which colors and playstyles you enjoy most."
    }
  }
];
