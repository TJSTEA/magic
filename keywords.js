/* keywords.js — MTG Kompendium.
   Vollständig nach den Comprehensive Rules vom 6. Nov. 2026: 195 Schlüsselwortfähigkeiten (702), 71 Schlüsselwortaktionen (701),
   66 Fähigkeitswörter (207.2c).
   Dazu: Varianten (z. B. Megamorph), vordefinierte Spielsteine (111.10), Bezeichnungen/Marken/Kartenarten (1xx/7xx),
   Anekdotenelemente (207.2d, z. B. Meister-Ruf) und „Verdorben“ (Fähigkeitswort, fehlt in 207.2c → inCR: false).
   scry: eigene Scryfall-Suche für „Karten mit diesem Begriff“ (null = keine). Deutsche Namen nach den Ausführlichen Regeln (Regelnummer-Zuordnung).
   core: true = Grundwissen mit Praxis-Tipp; core: false = Register-Eintrag (eigene Kurzerklärung, ohne Tipp). */
const KEYWORD_CATEGORIES = {
  "combat": {
    "de": "Kampf & Ausweichen",
    "en": "Combat & Evasion"
  },
  "protect": {
    "de": "Schutz & Widerstand",
    "en": "Protection & Resilience"
  },
  "cards": {
    "de": "Karten & Bibliothek",
    "en": "Cards & Library"
  },
  "graveyard": {
    "de": "Friedhof & Zonen",
    "en": "Graveyard & Zones"
  },
  "spells": {
    "de": "Zauber & Kosten",
    "en": "Spells & Costs"
  },
  "tokens": {
    "de": "Artefakte & Spielsteine",
    "en": "Artifacts & Tokens"
  },
  "counters": {
    "de": "Marken & Gift",
    "en": "Counters & Poison"
  },
  "commander": {
    "de": "Commander & Mehrspieler",
    "en": "Commander & Multiplayer"
  },
  "basics": {
    "de": "Grundregeln",
    "en": "Core Rules"
  },
  "collab": {
    "de": "Collabs & Sonderkeywords",
    "en": "Collabs & Special Keywords"
  },
  "reg-abilities": {
    "de": "Weitere Schlüsselwortfähigkeiten",
    "en": "More keyword abilities"
  },
  "reg-actions": {
    "de": "Weitere Schlüsselwortaktionen",
    "en": "More keyword actions"
  },
  "reg-abilitywords": {
    "de": "Fähigkeitswörter",
    "en": "Ability words"
  },
  "reg-flavor": {
    "de": "Anekdotenelemente (Flavor-Wörter)",
    "en": "Flavor words"
  },
  "reg-tokens": {
    "de": "Vordefinierte Spielsteine",
    "en": "Predefined tokens"
  },
  "reg-designations": {
    "de": "Bezeichnungen, Marken & Kartenarten",
    "en": "Designations, counters & card frames"
  }
};
const KEYWORD_CATEGORY_ORDER = [
  "combat",
  "protect",
  "cards",
  "graveyard",
  "spells",
  "tokens",
  "counters",
  "commander",
  "basics",
  "collab",
  "reg-abilities",
  "reg-actions",
  "reg-abilitywords",
  "reg-flavor",
  "reg-tokens",
  "reg-designations"
];
const KEYWORDS = [
  {
    "de": "Flugfähigkeit",
    "en": "Flying",
    "alias": [
      "Fliegen",
      "Fliegend"
    ],
    "type": "keyword",
    "cat": "combat",
    "desc": {
      "de": "Eine Kreatur mit Flugfähigkeit kann nur von anderen Kreaturen mit Flugfähigkeit oder Reichweite (Reach) geblockt werden.",
      "en": "A creature with Flying can only be blocked by other creatures with Flying or Reach."
    },
    "tip": {
      "de": "Eines der wichtigsten Schlüsselwörter, um in Commander oder Limited verlässlich Schaden durchzubringen.",
      "en": "One of the most reliable ways to push combat damage through stalled ground boards."
    },
    "rule": "702.9",
    "core": true
  },
  {
    "de": "Reichweite",
    "en": "Reach",
    "alias": [],
    "type": "keyword",
    "cat": "combat",
    "desc": {
      "de": "Diese Kreatur kann Kreaturen mit Flugfähigkeit blocken, obwohl sie selbst nicht fliegt.",
      "en": "This creature can block creatures with Flying, even though it doesn’t fly itself."
    },
    "tip": {
      "de": "Achtung: Reichweite hilft nur beim Blocken! Beim Angreifen kann sie von normalen Bodenkreaturen geblockt werden.",
      "en": "Note: Reach only works on defense! When attacking, it can still be blocked by ground creatures."
    },
    "rule": "702.17",
    "core": true
  },
  {
    "de": "Erstschlag",
    "en": "First Strike",
    "alias": [],
    "type": "keyword",
    "cat": "combat",
    "desc": {
      "de": "Fügt im Kampf ihren Schaden vor Kreaturen ohne Erstschlag zu. Stirbt der Gegner dadurch, teilt er keinen Kampfschaden mehr aus.",
      "en": "Deals combat damage before creatures without First Strike. If the opposing creature dies, it deals no damage back."
    },
    "tip": {
      "de": "Hervorragend in der Verteidigung und in Kombination mit Todesberührung (Deathtouch).",
      "en": "Excellent on defense and lethal when paired with Deathtouch."
    },
    "rule": "702.7",
    "core": true
  },
  {
    "de": "Doppelschlag",
    "en": "Double Strike",
    "alias": [],
    "type": "keyword",
    "cat": "combat",
    "desc": {
      "de": "Fügt Kampfschaden sowohl im Erstschlag-Segment als auch im normalen Kampfschadens-Segment zu — also zweimal!",
      "en": "Deals both First Strike and regular combat damage — hitting twice in a single combat!"
    },
    "tip": {
      "de": "Verdoppelt Effekte wie „Immer wenn diese Kreatur einem Spieler Kampfschaden zufügt …“ und Kommandeur-Schaden.",
      "en": "Triggers “Whenever this creature deals combat damage to a player…” abilities twice and doubles Commander damage."
    },
    "rule": "702.4",
    "core": true
  },
  {
    "de": "Todesberührung",
    "en": "Deathtouch",
    "alias": [],
    "type": "keyword",
    "cat": "combat",
    "desc": {
      "de": "Jede beliebige Menge Schaden (schon 1 Punkt!), die diese Kreatur einer anderen Kreatur zufügt, reicht aus, um sie zu zerstören.",
      "en": "Any amount of damage (even 1!) this creature deals to another creature is enough to destroy it."
    },
    "tip": {
      "de": "Wirkt auch bei Nicht-Kampfschaden, wenn eine Karte z. B. „fügt 1 Schaden zu“ oder „kämpft“ sagt!",
      "en": "Works with noncombat damage too (such as ping effects or Fight spells)!"
    },
    "rule": "702.2",
    "core": true
  },
  {
    "de": "Trampelschaden",
    "en": "Trample",
    "alias": [],
    "type": "keyword",
    "cat": "combat",
    "desc": {
      "de": "Wenn diese Kreatur mehr Kampfschaden austeilt, als nötig ist, um alle Blocker tödlich zu verletzen, geht der überschüssige Schaden auf den verteidigenden Spieler oder Planeswalker.",
      "en": "If this creature assigns lethal damage to all its blockers, any excess combat damage carries over to the defending player or planeswalker."
    },
    "tip": {
      "de": "Wird der Blocker vor dem Schaden geopfert oder zerstört, geht der gesamte Trampelschaden durch!",
      "en": "If the blocker is sacrificed or removed before damage, all of the Trample damage hits the player!"
    },
    "rule": "702.19",
    "core": true
  },
  {
    "de": "Lebensverknüpfung",
    "en": "Lifelink",
    "alias": [],
    "type": "keyword",
    "cat": "combat",
    "desc": {
      "de": "Schaden, den diese Kreatur verursacht (im Kampf oder durch Fähigkeiten), lässt dich gleichzeitig genauso viele Lebenspunkte dazugewinnen.",
      "en": "Damage dealt by this source (in combat or via abilities) also causes you to gain that much life simultaneously."
    },
    "tip": {
      "de": "Wird gleichzeitig mit dem Schaden verrechnet und benutzt nicht den Stapel.",
      "en": "Lifelink life gain happens simultaneously with damage and doesn’t use the stack."
    },
    "rule": "702.15",
    "core": true
  },
  {
    "de": "Wachsamkeit",
    "en": "Vigilance",
    "alias": [],
    "type": "keyword",
    "cat": "combat",
    "desc": {
      "de": "Greift an, ohne getappt zu werden. Dadurch bleibt die Kreatur im Zug der Gegner als Blocker (oder für Tap-Fähigkeiten) bereit.",
      "en": "Attacking doesn’t cause this creature to tap, leaving it ready to block or use tap abilities afterward."
    },
    "tip": {
      "de": "Extrem wertvoll im 4-Spieler-Commander, weil nach deinem Angriff noch 3 Gegner am Zug sind!",
      "en": "Huge in 4-player Commander since three opponents get a turn after you attack!"
    },
    "rule": "702.20",
    "core": true
  },
  {
    "de": "Eile",
    "en": "Haste",
    "alias": [],
    "type": "keyword",
    "cat": "combat",
    "desc": {
      "de": "Ignoriert Einsatzverzögerung: Die Kreatur kann im selben Zug angreifen und {T}-Fähigkeiten aktivieren, in dem sie ins Spiel kommt.",
      "en": "Ignores Summoning Sickness: can attack and use {T} tap abilities the very turn it enters the battlefield."
    },
    "tip": {
      "de": "Macht Überraschungsangriffe nach Massenvernichtungen besonders gefährlich.",
      "en": "Makes surprise attacks right after board wipes especially dangerous."
    },
    "rule": "702.10",
    "core": true
  },
  {
    "de": "Bedrohlich",
    "en": "Menace",
    "alias": [],
    "type": "keyword",
    "cat": "combat",
    "desc": {
      "de": "Kann nur von zwei oder mehr Kreaturen gleichzeitig geblockt werden. Ein einzelner Blocker reicht nicht aus.",
      "en": "Can’t be blocked except by two or more creatures at once. A single blocker isn’t enough."
    },
    "tip": {
      "de": "Zwingt Gegner zu unvorteilhaften Doppelblocks oder lässt früh Schaden durch.",
      "en": "Forces awkward double-blocks or sneaks early damage through."
    },
    "rule": "702.111",
    "core": true
  },
  {
    "de": "Verteidiger",
    "en": "Defender",
    "alias": [],
    "type": "keyword",
    "cat": "combat",
    "desc": {
      "de": "Eine Kreatur mit Verteidiger (oft Mauern/Walls) kann niemals angreifen, sondern nur blocken.",
      "en": "A creature with Defender (often Walls) cannot attack — it can only block."
    },
    "tip": {
      "de": "Manche Kommandeure (z. B. Arcades) erlauben es Verteidigern trotzdem anzugreifen.",
      "en": "Some Commanders (like Arcades) let Defenders attack anyway."
    },
    "rule": "702.3",
    "core": true
  },
  {
    "de": "Bravour",
    "en": "Prowess",
    "alias": [],
    "type": "keyword",
    "cat": "combat",
    "desc": {
      "de": "Immer wenn du einen Nicht-Kreatur-Zauberspruch wirkst (Spontanzauber, Hexerei, Artefakt, Verzauberung, Planeswalker), erhält diese Kreatur +1/+1 bis zum Ende des Zuges.",
      "en": "Whenever you cast a noncreature spell (instant, sorcery, artifact, enchantment, planeswalker), this creature gets +1/+1 until end of turn."
    },
    "tip": {
      "de": "Löst beim Wirken aus — der Bonus greift also, bevor der Zauberspruch verrechnet wird.",
      "en": "Triggers on cast, so the +1/+1 resolves before your spell does."
    },
    "rule": "702.108",
    "core": true
  },
  {
    "de": "Kämpfen",
    "en": "Fight",
    "alias": [],
    "type": "action",
    "cat": "combat",
    "desc": {
      "de": "Zwei Kreaturen fügen sich gegenseitig Schaden in Höhe ihrer jeweiligen Stärke zu — außerhalb der normalen Kampfphase.",
      "en": "Two creatures each deal damage equal to their power to each other outside of combat."
    },
    "tip": {
      "de": "Da es kein Kampfschaden ist, wirken Erstschlag und Trampelschaden beim Kämpfen NICHT. Todesberührung und Lebensverknüpfung hingegen schon!",
      "en": "Because it isn’t combat damage, First Strike and Trample don’t apply — but Deathtouch and Lifelink still do!"
    },
    "rule": "701.14",
    "core": true
  },
  {
    "de": "Vernichter N",
    "en": "Annihilator N",
    "alias": [
      "Annihilator"
    ],
    "type": "keyword",
    "cat": "combat",
    "desc": {
      "de": "Immer wenn diese Kreatur angreift, opfert der verteidigende Spieler N bleibende Karten.",
      "en": "Whenever this creature attacks, the defending player sacrifices N permanents."
    },
    "tip": {
      "de": "Im Commander besonders mächtig, weil jeder angegriffene Gegner einzeln opfern muss.",
      "en": "Especially strong in Commander, since each attacked opponent has to sacrifice individually."
    },
    "rule": "702.86",
    "core": true
  },
  {
    "de": "Fluchsicher",
    "en": "Hexproof",
    "alias": [],
    "type": "keyword",
    "cat": "protect",
    "desc": {
      "de": "Kann nicht das Ziel von Zaubersprüchen oder Fähigkeiten deiner Gegner sein. Du selbst darfst deine Kreatur weiterhin anzielen (z. B. mit Ausrüstung oder Auren).",
      "en": "Can’t be the target of spells or abilities your opponents control. You can still target your own creature."
    },
    "tip": {
      "de": "Schützt NICHT vor Effekten, die nichts anzielen (z. B. „Zerstöre alle Kreaturen“).",
      "en": "Does NOT protect against non-targeting effects like “Destroy all creatures”."
    },
    "rule": "702.11",
    "core": true
  },
  {
    "de": "Abwehr X",
    "en": "Ward X",
    "alias": [],
    "type": "keyword",
    "cat": "protect",
    "desc": {
      "de": "Immer wenn diese Karte das Ziel eines gegnerischen Zaubers oder einer Fähigkeit wird, wird dieser neutralisiert, es sei denn, der Gegner bezahlt die Abwehr-Kosten (z. B. {2} Mana oder Lebenspunkte).",
      "en": "Whenever this permanent becomes the target of a spell or ability an opponent controls, counter it unless that player pays the Ward cost."
    },
    "tip": {
      "de": "Achtung: Im Gegensatz zu Fluchsicher ist Abwehr eine ausgelöste Fähigkeit. Ein Zauber mit „Kann nicht neutralisiert werden“ umgeht Abwehr!",
      "en": "Unlike Hexproof, Ward is a triggered ability — spells that “can’t be countered” ignore Ward!"
    },
    "rule": "702.21",
    "core": true
  },
  {
    "de": "Verhüllt",
    "en": "Shroud",
    "alias": [
      "Schleier"
    ],
    "type": "keyword",
    "cat": "protect",
    "desc": {
      "de": "Der ältere, strengere Verwandte von Fluchsicher: Eine Kreatur mit Verhüllt kann von NIEMANDEM angezielt werden — auch nicht von dir selbst!",
      "en": "The older, stricter cousin of Hexproof: a permanent with Shroud can’t be the target of ANY spells or abilities — not even your own!"
    },
    "tip": {
      "de": "Z. B. verleiht Lightning Greaves Verhüllt. Willst du die Kreatur selbst anzielen (etwa mit Ausrüstung), lege die Greaves vorher auf eine andere Kreatur.",
      "en": "Lightning Greaves, for example, grants Shroud. If you want to target the creature yourself (e.g. with Equipment), move the Greaves onto another creature first."
    },
    "rule": "702.18",
    "core": true
  },
  {
    "de": "Unzerstörbar",
    "en": "Indestructible",
    "alias": [
      "Unzerstörbarkeit"
    ],
    "type": "keyword",
    "cat": "protect",
    "desc": {
      "de": "Kann nicht durch Schaden oder „Zerstöre“-Effekte (z. B. Zorn Gottes) zerstört werden.",
      "en": "Damage and effects that say “destroy” (like Wrath of God) don’t destroy this permanent."
    },
    "tip": {
      "de": "Wie wird man es trotzdem los? Durch Ins-Exil-Schicken (Exile), Opfern (Sacrifice), Zurück-auf-die-Hand oder indem man die Widerstandskraft mit -X/-X auf 0 senkt!",
      "en": "Still removable via Exile, Sacrifice, bounce to hand, or reducing toughness to 0 with -X/-X!"
    },
    "rule": "702.12",
    "core": true
  },
  {
    "de": "Schutz vor [X]",
    "en": "Protection from [X]",
    "alias": [],
    "type": "keyword",
    "cat": "protect",
    "desc": {
      "de": "Eselsbrücke „D.E.B.T.“: Kein Schaden (Damage), keine Auren/Ausrüstung (Enchant/Equip), kein Blocken (Block) und kein Anzielen (Target) durch Quellen der Eigenschaft [X].",
      "en": "Remember “D.E.B.T.”: Can’t be Damaged, Enchanted/Equipped, Blocked, or Targeted by anything with quality [X]."
    },
    "tip": {
      "de": "Auch hier gilt: Globale Effekte ohne Ziel und ohne Schaden (z. B. „Alle Kreaturen erhalten -2/-2“) wirken trotzdem!",
      "en": "Non-targeting, non-damage board wipes (like “All creatures get -2/-2”) still affect it!"
    },
    "rule": "702.16",
    "core": true
  },
  {
    "de": "Regenerieren",
    "en": "Regenerate",
    "alias": [
      "Regenerate",
      "Regeneration"
    ],
    "type": "action",
    "cat": "protect",
    "desc": {
      "de": "Ein Regenerationsschild ersetzt die nächste Zerstörung: Stattdessen wird die Kreatur getappt, ihr gesamter Schaden entfernt und sie aus dem Kampf genommen.",
      "en": "A regeneration shield replaces the next destruction: instead, the creature is tapped, all damage is removed from it and it is removed from combat."
    },
    "tip": {
      "de": "Hilft nicht gegen Opfern, Exil oder -X/-X — und Zorn Gottes (Wrath of God) verbietet Regeneration ausdrücklich.",
      "en": "Doesn’t help against sacrifice, exile or -X/-X — and Wrath of God explicitly forbids regeneration."
    },
    "rule": "701.19",
    "core": true
  },
  {
    "de": "Hellsicht X",
    "en": "Scry X",
    "alias": [],
    "type": "action",
    "cat": "cards",
    "desc": {
      "de": "Schaue dir die obersten X Karten deiner Bibliothek an. Lege beliebig viele davon in beliebiger Reihenfolge unter deine Bibliothek und den Rest wieder oben drauf.",
      "en": "Look at the top X cards of your library, put any number of them on the bottom in any order, and the rest on top."
    },
    "tip": {
      "de": "Hilft enorm gegen Mana-Flut (zu viele Länder) oder Mana-Not im frühen Spiel.",
      "en": "Smooths out early draws to avoid mana flood or mana screw."
    },
    "rule": "701.22",
    "core": true
  },
  {
    "de": "Überwachen X",
    "en": "Surveil X",
    "alias": [],
    "type": "action",
    "cat": "cards",
    "desc": {
      "de": "Wie Hellsicht, aber Karten, die du nicht oben behalten willst, legst du direkt in deinen Friedhof statt unter die Bibliothek.",
      "en": "Like Scry, except unwanted cards go straight into your graveyard instead of the bottom of your library."
    },
    "tip": {
      "de": "Stark in Decks, die den Friedhof als zweite Hand nutzen (Rückblende, Reanimation).",
      "en": "Powerful in graveyard decks running Flashback or Reanimation."
    },
    "rule": "701.25",
    "core": true
  },
  {
    "de": "Millen",
    "en": "Mill",
    "alias": [
      "Mühlen"
    ],
    "type": "action",
    "cat": "cards",
    "desc": {
      "de": "Lege die obersten X Karten einer Bibliothek direkt auf den Friedhof. (Nicht zu verwechseln mit „Abwerfen“ aus der Hand!)",
      "en": "Put the top X cards of a library directly into its graveyard. (Different from discarding from hand!)"
    },
    "tip": {
      "de": "Wer keine Karten mehr in der Bibliothek hat, verliert erst, sobald er eine Karte ziehen müsste.",
      "en": "A player with an empty library only loses when forced to draw a card."
    },
    "rule": "701.17",
    "core": true
  },
  {
    "de": "Umwandlung",
    "en": "Cycling",
    "alias": [],
    "type": "keyword",
    "cat": "cards",
    "desc": {
      "de": "Bezahle die Umwandlungskosten und wirf diese Karte aus deiner Hand ab, um sofort 1 neue Karte zu ziehen.",
      "en": "Pay the Cycling cost and discard this card from your hand to immediately draw a new card."
    },
    "tip": {
      "de": "Die Fähigkeit zählt als aktivierte Fähigkeit (nicht als Zauber!) und kann auf Spontanzauber-Tempo genutzt werden.",
      "en": "Counts as an activated ability (not a spell!) and can be activated at instant speed."
    },
    "rule": "702.29",
    "core": true
  },
  {
    "de": "Erkunden",
    "en": "Explore",
    "alias": [
      "Explore"
    ],
    "type": "action",
    "cat": "cards",
    "desc": {
      "de": "Decke die oberste Karte deiner Bibliothek auf. Ist es ein Land, nimm es auf die Hand. Sonst erhält die Kreatur eine +1/+1-Marke und du darfst die Karte auf den Friedhof legen.",
      "en": "Reveal the top card of your library. If it’s a land, put it into your hand. Otherwise, put a +1/+1 counter on the creature and you may put the card into your graveyard."
    },
    "tip": {
      "de": "Gleicht Land-Drops aus und macht die Kreatur gleichzeitig größer.",
      "en": "Smooths your land drops while making the creature bigger."
    },
    "rule": "701.44",
    "core": true
  },
  {
    "de": "Ins Exil schicken",
    "en": "Exile",
    "alias": [],
    "type": "action",
    "cat": "graveyard",
    "desc": {
      "de": "Verschiebt eine Karte in die Exil-Zone. Von dort kommt sie nur durch besondere Effekte zurück; normale Friedhofs-Effekte erreichen sie nicht.",
      "en": "Moves a card to the Exile zone. Only specific effects bring it back; normal graveyard effects can’t reach it."
    },
    "tip": {
      "de": "Manche Karten „schicken bis Ende des Zuges ins Exil, und du darfst sie spielen“ (Impuls-Ziehen in Rot).",
      "en": "Red cards often “exile the top card, and you may play it this turn” (impulse draw)."
    },
    "rule": "701.13",
    "core": true
  },
  {
    "de": "Opfern",
    "en": "Sacrifice",
    "alias": [],
    "type": "action",
    "cat": "graveyard",
    "desc": {
      "de": "Lege eine deiner bleibenden Karten vom Schlachtfeld auf den Friedhof. Du kannst niemals Karten von Gegnern opfern.",
      "en": "Move a permanent you control from the battlefield to your graveyard. You can never sacrifice opponents’ permanents."
    },
    "tip": {
      "de": "Opfern ist keine Zerstörung — es umgeht Unzerstörbar!",
      "en": "Sacrifice is not destruction — it bypasses Indestructible!"
    },
    "rule": "701.21",
    "core": true
  },
  {
    "de": "Rückblende",
    "en": "Flashback",
    "alias": [],
    "type": "keyword",
    "cat": "graveyard",
    "desc": {
      "de": "Du kannst diesen Spontanzauber oder diese Hexerei direkt aus deinem Friedhof zu den Rückblendekosten wirken. Danach geht die Karte ins Exil.",
      "en": "You may cast this instant or sorcery from your graveyard for its Flashback cost, then exile it afterward."
    },
    "tip": {
      "de": "Verdoppelt den Nutzen einer Karte und schützt vor Abwerfen oder Millen.",
      "en": "Gives you two casts out of one card and turns milling into card advantage."
    },
    "rule": "702.34",
    "core": true
  },
  {
    "de": "Beharrlichkeit",
    "en": "Persist",
    "alias": [
      "Persist"
    ],
    "type": "keyword",
    "cat": "graveyard",
    "desc": {
      "de": "Stirbt diese Kreatur und hatte sie keine -1/-1-Marke, kehrt sie mit einer -1/-1-Marke ins Spiel zurück.",
      "en": "When this creature dies, if it had no -1/-1 counter on it, return it to the battlefield with a -1/-1 counter."
    },
    "tip": {
      "de": "+1/+1- und -1/-1-Marken heben sich gegenseitig auf — so kann die Kreatur mehrmals zurückkommen.",
      "en": "+1/+1 and -1/-1 counters cancel each other out — that lets the creature come back multiple times."
    },
    "rule": "702.79",
    "core": true
  },
  {
    "de": "Unverwüstlich",
    "en": "Undying",
    "alias": [
      "Undying"
    ],
    "type": "keyword",
    "cat": "graveyard",
    "desc": {
      "de": "Stirbt diese Kreatur und hatte sie keine +1/+1-Marke, kehrt sie mit einer +1/+1-Marke ins Spiel zurück.",
      "en": "When this creature dies, if it had no +1/+1 counter on it, return it to the battlefield with a +1/+1 counter."
    },
    "tip": {
      "de": "Hat die Kreatur schon eine +1/+1-Marke, kommt sie nicht zurück — und mit Opfer-Effekten ist sie ein klassischer Kombo-Baustein.",
      "en": "If the creature already has a +1/+1 counter it won’t return — and with sacrifice outlets it’s a classic combo piece."
    },
    "rule": "702.93",
    "core": true
  },
  {
    "de": "Befreiung",
    "en": "Escape",
    "alias": [
      "Escape"
    ],
    "type": "keyword",
    "cat": "graveyard",
    "desc": {
      "de": "Du darfst diese Karte aus dem Friedhof wirken, wenn du die Befreiungskosten bezahlst — dazu gehört meist, andere Karten aus deinem Friedhof ins Exil zu schicken.",
      "en": "You may cast this card from your graveyard by paying its Escape cost — usually including exiling other cards from your graveyard."
    },
    "tip": {
      "de": "Der Friedhof ist hier Ressource und Kosten zugleich: Leere ihn nicht versehentlich vorher.",
      "en": "Your graveyard is both resource and cost here — don’t run it dry by accident."
    },
    "rule": "702.138",
    "core": true
  },
  {
    "de": "Aufblitzen",
    "en": "Flash",
    "alias": [],
    "type": "keyword",
    "cat": "spells",
    "desc": {
      "de": "Du darfst diese Karte (z. B. Kreatur oder Verzauberung) jederzeit spielen, als wäre sie ein Spontanzauber.",
      "en": "You may cast this spell any time you could cast an instant."
    },
    "tip": {
      "de": "Ermöglicht Überraschungsblocker im gegnerischen Angriff oder das Ausspielen am Ende des gegnerischen Zuges.",
      "en": "Great for ambush blockers in combat or deploying threats right before your turn."
    },
    "rule": "702.8",
    "core": true
  },
  {
    "de": "Kaskade",
    "en": "Cascade",
    "alias": [],
    "type": "keyword",
    "cat": "spells",
    "desc": {
      "de": "Beim Wirken dieses Zaubers deckst du Karten von oben ab, bis du eine Nicht-Land-Karte mit niedrigeren Manakosten findest — und darfst sie kostenlos wirken. Die übrigen Karten kommen in zufälliger Reihenfolge unter die Bibliothek.",
      "en": "When you cast this spell, exile cards from the top of your library until you hit a nonland card with lesser mana value and cast it for free. The rest go to the bottom of your library in a random order."
    },
    "tip": {
      "de": "Löst bereits beim Wirken aus: Selbst wenn der erste Zauber neutralisiert wird, passiert die Kaskade trotzdem.",
      "en": "Triggers on cast: even if the original spell is countered, you still get to cast the cascaded spell."
    },
    "rule": "702.85",
    "core": true
  },
  {
    "de": "Bonus",
    "en": "Kicker",
    "alias": [],
    "type": "keyword",
    "cat": "spells",
    "desc": {
      "de": "Beim Wirken darfst du freiwillig die zusätzlichen Bonuskosten bezahlen, um einen verstärkten oder zusätzlichen Effekt zu erhalten.",
      "en": "Optional extra cost you may pay as you cast the spell to unlock an upgraded or additional effect."
    },
    "tip": {
      "de": "Macht Karten sowohl früh im Spiel (billig) als auch spät im Spiel (mit Bonus) flexibel.",
      "en": "Makes cards flexible both early (cheap mode) and late (kicked mode)."
    },
    "rule": "702.33",
    "core": true
  },
  {
    "de": "Überlast",
    "en": "Overload",
    "alias": [],
    "type": "keyword",
    "cat": "spells",
    "desc": {
      "de": "Statt der normalen Kosten bezahlst du die Überlast-Kosten. Im Kartentext wird dann jedes Wort „deiner Wahl / ein Ziel“ durch „alle / jede“ ersetzt!",
      "en": "Pay the Overload cost instead to replace every instance of “target” in the spell’s text with “each”!"
    },
    "tip": {
      "de": "Bekanntes Beispiel: Cyclonic Rift (ein Game Changer) schickt überladen ALLE gegnerischen Nichtland-Karten zurück — und umgeht Fluchsicher, weil nichts mehr angezielt wird.",
      "en": "Famous example: Overloaded Cyclonic Rift (a Game Changer) bounces ALL opponents’ nonland permanents and bypasses Hexproof because it no longer targets."
    },
    "rule": "702.96",
    "core": true
  },
  {
    "de": "Einberufen",
    "en": "Convoke",
    "alias": [],
    "type": "keyword",
    "cat": "spells",
    "desc": {
      "de": "Beim Wirken dieses Zaubers kannst du deine eigenen ungetappten Kreaturen tappen: Jede getappte Kreatur bezahlt {1} generisches Mana oder 1 Mana ihrer eigenen Farbe.",
      "en": "Your creatures can help cast this spell: each untapped creature you tap pays for {1} or one mana of that creature’s color."
    },
    "tip": {
      "de": "Auch frisch ausgespielte Kreaturen mit Einsatzverzögerung dürfen für Einberufen getappt werden!",
      "en": "Even creatures with Summoning Sickness can be tapped for Convoke!"
    },
    "rule": "702.51",
    "core": true
  },
  {
    "de": "Sturm",
    "en": "Storm",
    "alias": [
      "Storm"
    ],
    "type": "keyword",
    "cat": "spells",
    "desc": {
      "de": "Wenn du diesen Zauberspruch wirkst, kopiere ihn für jeden anderen Zauberspruch, den du in diesem Zug zuvor gewirkt hast.",
      "en": "When you cast this spell, copy it for each other spell you’ve cast earlier this turn."
    },
    "tip": {
      "de": "Löst schon beim Wirken aus (wie Kaskade) — Neutralisieren des Originals stoppt die Kopien nicht.",
      "en": "Triggers on cast (like Cascade) — countering the original doesn’t stop the copies."
    },
    "rule": "702.40",
    "core": true
  },
  {
    "de": "Herbeirufen",
    "en": "Evoke",
    "alias": [
      "Evoke"
    ],
    "type": "keyword",
    "cat": "spells",
    "desc": {
      "de": "Du darfst den Zauberspruch für seine Herbeirufen-Kosten (meist günstiger) wirken. Die Kreatur wird beim Ins-Spiel-Kommen geopfert.",
      "en": "You may cast this spell for its Evoke cost (usually cheaper). The creature is sacrificed when it enters the battlefield."
    },
    "tip": {
      "de": "Ihre „Kommt ins Spiel“-Effekte lösen trotzdem aus — ein günstiger Einmal-Effekt.",
      "en": "Its “enters the battlefield” effects still trigger — a cheap one-shot effect."
    },
    "rule": "702.74",
    "core": true
  },
  {
    "de": "Wühlen",
    "en": "Delve",
    "alias": [
      "Delve"
    ],
    "type": "keyword",
    "cat": "spells",
    "desc": {
      "de": "Beim Wirken darfst du beliebig viele Karten aus deinem Friedhof ins Exil schicken; jede bezahlt {1} der generischen Kosten.",
      "en": "As you cast this spell, you may exile any number of cards from your graveyard; each pays for {1} of the generic cost."
    },
    "tip": {
      "de": "Frisst deinen Friedhof — schlecht kombinierbar mit Rückblende oder Befreiung.",
      "en": "Eats your graveyard — conflicts with Flashback or Escape plans."
    },
    "rule": "702.66",
    "core": true
  },
  {
    "de": "Abnötigen",
    "en": "Extort",
    "alias": [
      "Extort"
    ],
    "type": "keyword",
    "cat": "spells",
    "desc": {
      "de": "Immer wenn du einen Zauberspruch wirkst, darfst du {W/B} bezahlen. Tust du das, verliert jeder Gegner 1 Lebenspunkt und du gewinnst so viel Leben, wie dadurch verloren wurde.",
      "en": "Whenever you cast a spell, you may pay {W/B}. If you do, each opponent loses 1 life and you gain life equal to the total life lost this way."
    },
    "tip": {
      "de": "Das Hybrid-Symbol im Erinnerungstext zählt NICHT zur Farbidentität.",
      "en": "The hybrid symbol in the reminder text does NOT count toward color identity."
    },
    "rule": "702.101",
    "core": true
  },
  {
    "de": "Ausrüsten",
    "en": "Equip",
    "alias": [],
    "type": "keyword",
    "cat": "tokens",
    "desc": {
      "de": "Aktivierbare Fähigkeit von Ausrüstungs-Artefakten (nur in deiner Hauptphase bei leerem Stapel): Lege das Artefakt an eine deiner Kreaturen an.",
      "en": "Activated ability on Equipment artifacts (sorcery speed only): attach the Equipment to a creature you control."
    },
    "tip": {
      "de": "Stirbt die Kreatur, bleibt die Ausrüstung auf dem Schlachtfeld liegen und kann neu ausgerüstet werden (anders als Auren!).",
      "en": "Unlike Auras, if the equipped creature dies, the Equipment stays on the battlefield ready to re-equip!"
    },
    "rule": "702.6",
    "core": true
  },
  {
    "de": "Bemannen X",
    "en": "Crew X",
    "alias": [],
    "type": "keyword",
    "cat": "tokens",
    "desc": {
      "de": "Fähigkeit von Fahrzeugen (Vehicles): Tappe beliebige eigene Kreaturen mit Gesamtstärke ≥ X, damit das Fahrzeug bis zum Ende des Zuges selbst zur Kreatur wird.",
      "en": "Vehicle ability: tap any number of your creatures with total power X or greater to turn the Vehicle into an artifact creature until end of turn."
    },
    "tip": {
      "de": "Funktioniert auch mit Kreaturen, die gerade erst ins Spiel gekommen sind (Einsatzverzögerung egal).",
      "en": "Works even with creatures that entered this turn (Summoning Sickness doesn’t stop Crew)."
    },
    "rule": "702.122",
    "core": true
  },
  {
    "de": "Spielsteine",
    "en": "Tokens",
    "alias": [],
    "type": "term",
    "cat": "tokens",
    "desc": {
      "de": "Durch Zauber erzeugte Kreaturen oder Artefakte (z. B. 1/1 Soldaten oder Schatz-Tokens), die keine echte Karte aus deiner Bibliothek sind.",
      "en": "Permanents created by spells or abilities (like 1/1 Soldiers or Treasure tokens) that aren’t physical cards from your deck."
    },
    "tip": {
      "de": "Verlässt ein Spielstein das Spiel (z. B. durch Tod oder Rückkehr auf die Hand), hört er auf zu existieren — „Stirbt“-Fähigkeiten lösen vorher aber noch aus!",
      "en": "If a token leaves the battlefield (dies, bounced…), it ceases to exist — though “dies” abilities still trigger first!"
    },
    "core": true
  },
  {
    "de": "Nachforschungen anstellen",
    "en": "Investigate",
    "alias": [
      "Investigate",
      "Hinweis"
    ],
    "type": "action",
    "cat": "tokens",
    "desc": {
      "de": "Erschaffe einen Hinweis-Spielstein (Artefakt): „{2}, opfere dieses Artefakt: Ziehe eine Karte.“",
      "en": "Create a Clue token (an artifact): “{2}, sacrifice this artifact: Draw a card.”"
    },
    "tip": {
      "de": "Hinweise sind Artefakte — ideal für Artefakt-Synergien und als langsamer, aber sicherer Kartenzieher.",
      "en": "Clues are artifacts — great for artifact synergies and a slow but reliable card-draw engine."
    },
    "rule": "701.16",
    "core": true
  },
  {
    "de": "Schatz-Spielstein",
    "en": "Treasure",
    "alias": [
      "Treasure",
      "Schatz"
    ],
    "type": "term",
    "cat": "tokens",
    "desc": {
      "de": "Ein Artefakt-Spielstein mit „{T}, opfere dieses Artefakt: Füge ein Mana beliebiger Farbe hinzu.“",
      "en": "An artifact token with “{T}, sacrifice this artifact: Add one mana of any color.”"
    },
    "tip": {
      "de": "Einmalige Ramp, die zugleich Farbprobleme löst.",
      "en": "One-shot ramp that also fixes colors."
    },
    "core": true
  },
  {
    "de": "Wucherung",
    "en": "Proliferate",
    "alias": [],
    "type": "action",
    "cat": "counters",
    "desc": {
      "de": "Wähle beliebig viele bleibende Karten und/oder Spieler, die eine Marke haben, und gib jedem eine weitere Marke jeder Art, die dort schon liegt.",
      "en": "Choose any number of permanents and/or players with a counter, then give each another counter of each kind already there."
    },
    "tip": {
      "de": "Du entscheidest, wer wuchert — auch ungünstige Marken (z. B. Giftmarken bei Gegnern) kannst du vermehren, eigene -1/-1-Marken lässt du aus.",
      "en": "You choose who proliferates — you can grow bad counters (e.g. poison counters on opponents) and skip your own -1/-1 counters."
    },
    "rule": "701.34",
    "core": true
  },
  {
    "de": "Infizieren",
    "en": "Infect",
    "alias": [
      "Infect"
    ],
    "type": "keyword",
    "cat": "counters",
    "desc": {
      "de": "Schaden an Kreaturen wird als -1/-1-Marken verteilt, Schaden an Spielern als Giftmarken. Wer 10 Giftmarken hat, verliert.",
      "en": "Damage dealt to creatures is dealt as -1/-1 counters, damage dealt to players as poison counters. A player with 10 poison counters loses."
    },
    "tip": {
      "de": "Infizieren-Schaden kostet keine Lebenspunkte — dafür sind Giftmarken dauerhaft.",
      "en": "Infect damage doesn’t reduce life totals — but poison counters are permanent."
    },
    "rule": "702.90",
    "core": true
  },
  {
    "de": "Toxisch X",
    "en": "Toxic X",
    "alias": [
      "Toxic"
    ],
    "type": "keyword",
    "cat": "counters",
    "desc": {
      "de": "Fügt diese Kreatur einem Spieler Kampfschaden zu, erhält er zusätzlich X Giftmarken.",
      "en": "Whenever this creature deals combat damage to a player, that player also gets X poison counters."
    },
    "tip": {
      "de": "Anders als Infizieren verursacht Toxisch normalen Schaden UND Giftmarken.",
      "en": "Unlike Infect, Toxic deals normal damage AND adds poison counters."
    },
    "rule": "702.164",
    "core": true
  },
  {
    "de": "Anstacheln",
    "en": "Goad",
    "alias": [
      "Aufstacheln"
    ],
    "type": "action",
    "cat": "commander",
    "desc": {
      "de": "Bis zu deinem nächsten Zug muss die angestachelte Kreatur in jedem Kampf angreifen, wenn möglich — und zwar einen ANDEREN Spieler als dich, wenn möglich.",
      "en": "Until your next turn, the goaded creature attacks each combat if able and attacks a player other than you if able."
    },
    "tip": {
      "de": "Ein Geniestreich im 4-Spieler-Commander: Du zwingst die stärksten gegnerischen Kreaturen, sich gegenseitig zu bekämpfen!",
      "en": "Brilliant in 4-player Commander: forces your opponents’ biggest threats to smash into each other!"
    },
    "rule": "701.15",
    "core": true
  },
  {
    "de": "Partner",
    "en": "Partner",
    "alias": [],
    "type": "keyword",
    "cat": "commander",
    "desc": {
      "de": "Du darfst zwei legendäre Kreaturen gleichzeitig als deine Kommandeure spielen, wenn beide Partner haben. Die Farbidentität kombiniert beide!",
      "en": "You may have two Commanders if both have Partner. Your deck’s Color Identity combines both Commanders!"
    },
    "tip": {
      "de": "Dein Deck enthält dann 2 Kommandeure + 98 Karten (insgesamt immer noch exakt 100). Kommandeursteuer und 21 Kommandeur-Schaden zählen pro Kommandeur getrennt. Es gibt Varianten wie „Partner mit [Name]“.",
      "en": "Your deck becomes 2 Commanders + 98 cards (still 100 total). Commander tax and 21 damage are tracked separately per Commander. Variants like “Partner with [name]” exist."
    },
    "rule": "702.124",
    "core": true
  },
  {
    "de": "Einsatzverzögerung",
    "en": "Summoning Sickness",
    "alias": [],
    "type": "term",
    "cat": "basics",
    "desc": {
      "de": "Eine Kreatur kann nicht angreifen und keine Fähigkeiten mit dem Tap-Symbol {T} aktivieren, solange du sie nicht seit Beginn deines letzten Zuges ununterbrochen kontrolliert hast.",
      "en": "A creature can’t attack or activate {T} tap abilities unless you have controlled it continuously since the beginning of your most recent turn."
    },
    "tip": {
      "de": "Betrifft NUR Kreaturen (auch Artefakte/Länder, die zu Kreaturen gemacht wurden). Blocken dürfen frische Kreaturen aber sofort!",
      "en": "Only applies to creatures (including animated lands/artifacts). Fresh creatures CAN still block right away!"
    },
    "core": true
  },
  {
    "de": "Landung",
    "en": "Landfall",
    "alias": [
      "Landfall"
    ],
    "type": "abilityword",
    "cat": "basics",
    "desc": {
      "de": "Fähigkeitswort für Effekte, die auslösen, wenn ein Land unter deiner Kontrolle ins Spiel kommt. Das Wort selbst hat keine Regelwirkung — es markiert nur eine Familie von Auslösern.",
      "en": "Ability word for abilities that trigger when a land enters the battlefield under your control. The word itself has no rules meaning — it just labels a family of triggers."
    },
    "tip": {
      "de": "Perfekt mit Ramp, der zusätzliche Länder ins Spiel bringt, und mit Karten, die mehr Land-Drops erlauben.",
      "en": "Great with ramp that puts extra lands onto the battlefield and with cards that allow additional land drops."
    },
    "rule": "207.2c",
    "core": true
  },
  {
    "de": "Erdbändigen",
    "en": "Earthbend",
    "alias": [],
    "type": "action",
    "cat": "collab",
    "desc": {
      "de": "Wähle ein Land, das du kontrollierst. Es wird eine 0/0-Kreatur mit Eile, die weiterhin ein Land ist, und bekommt so viele +1/+1-Marken, wie die Erdbändigen-Zahl angibt. Stirbt oder wird das Land exiliert, kommt es getappt zu dir zurück (dann ohne Kreatur). (Avatar: The Last Airbender)",
      "en": "Choose a land you control. It becomes a 0/0 creature with haste that's still a land, then gets +1/+1 counters equal to the earthbend number. If it dies or is exiled, it returns to the battlefield tapped (no longer a creature). (Avatar: The Last Airbender)"
    },
    "tip": {
      "de": "Sicherer als normale Landkreaturen: Du verlierst das Land nicht dauerhaft, und dank Eile kann ein frisch gespieltes Land sofort angreifen.",
      "en": "Safer than ordinary manlands: you don't lose the land for good, and haste lets a freshly played land attack right away."
    },
    "rule": "701.66",
    "core": true
  },
  {
    "de": "Feuerbändigen",
    "en": "Firebending",
    "alias": [],
    "type": "keyword",
    "cat": "collab",
    "desc": {
      "de": "Immer mit einer Zahl. Greift diese Kreatur an, fügst du so viel rotes Mana hinzu. Das Mana bleibt bis zum Ende des Kampfes erhalten und verfällt danach. (Avatar: The Last Airbender)",
      "en": "Always includes a number. Whenever this creature attacks, add that much red mana. You keep it through combat and lose it as combat ends. (Avatar: The Last Airbender)"
    },
    "tip": {
      "de": "Du kannst das Mana im ganzen Kampf ausgeben, auch für Spontanzauber nach dem Blocken. In deiner zweiten Hauptphase ist es weg.",
      "en": "You can spend it anywhere in combat, even on instants after blockers. It's gone by your second main phase."
    },
    "rule": "702.189",
    "core": true
  },
  {
    "de": "Luftbändigen",
    "en": "Airbend",
    "alias": [],
    "type": "action",
    "cat": "collab",
    "desc": {
      "de": "Schlüsselwortaktion: Exiliere einen Permanent oder Zauber. Solange die Karte im Exil bleibt, darf ihr Besitzer sie für {2} statt ihrer Manakosten wirken. (Avatar: The Last Airbender)",
      "en": "Keyword action: exile a permanent or spell. While it stays exiled, its owner may cast it for {2} rather than its mana cost. (Avatar: The Last Airbender)"
    },
    "tip": {
      "de": "Spielsteine hören im Exil auf zu existieren, Länder lassen sich nicht wirken. Bei Karten mit X musst du X = 0 wählen.",
      "en": "Tokens cease to exist in exile and lands can't be cast. For cards with X in the cost, X must be 0."
    },
    "rule": "701.65",
    "core": true
  },
  {
    "de": "Wasserbändigen",
    "en": "Waterbend",
    "alias": [],
    "type": "action",
    "cat": "collab",
    "desc": {
      "de": "Ein Kostenbestandteil mit Manabetrag. Für jedes {1} darfst du stattdessen einen ungetappten Artefakt oder eine ungetappte Kreatur tappen, die du kontrollierst, auch eine, die erst in diesem Zug unter deine Kontrolle kam. (Avatar: The Last Airbender)",
      "en": "A cost with an amount of mana. For each {1} you may tap an untapped artifact or creature you control instead, even one that came under your control this turn. (Avatar: The Last Airbender)"
    },
    "tip": {
      "de": "Ein Permanent, der sich für denselben Effekt selbst tappen muss, kann nicht gleichzeitig die Waterbend-Kosten mitbezahlen.",
      "en": "A permanent that must tap itself for the same ability can't also help pay its own waterbend cost."
    },
    "rule": "701.67",
    "core": true
  },
  {
    "de": "Doctor's companion",
    "en": "Doctor's companion",
    "alias": [],
    "type": "keyword",
    "cat": "collab",
    "desc": {
      "de": "Eine Partner-Variante aus Doctor Who: Dein Commander-Deck darf einen Doctor und einen Doctor's companion als zwei Commander haben. (Doctor Who)",
      "en": "A Partner variant from Doctor Who: your Commander deck may have a Doctor and a Doctor's companion as its two commanders. (Doctor Who)"
    },
    "tip": {
      "de": "Nur im Commander-Format relevant.",
      "en": "Only relevant in Commander."
    },
    "core": true
  },
  {
    "de": "Parkour",
    "en": "Freerunning",
    "alias": [
      "Freerunning"
    ],
    "type": "keyword",
    "cat": "collab",
    "desc": {
      "de": "Alternative Kosten: Du darfst den Zauber für seine Freerunning-Kosten wirken, wenn in diesem Zug ein Assassine oder dein Commander Kampfschaden an einen Spieler zugefügt hat. (Assassin's Creed)",
      "en": "Alternative cost: you may cast this spell for its freerunning cost if an Assassin or your commander dealt combat damage to a player this turn. (Assassin's Creed)"
    },
    "tip": {
      "de": "Belohnt aggressives Spiel: Erst angreifen, dann günstig nachlegen.",
      "en": "Rewards aggression: attack first, then cast it cheaply."
    },
    "rule": "702.173",
    "core": true
  },
  {
    "de": "Auftragsauswahl",
    "en": "Job Select",
    "alias": [
      "Job select"
    ],
    "type": "keyword",
    "cat": "collab",
    "desc": {
      "de": "Wenn diese Ausrüstung ins Spiel kommt, erschaffe einen 1/1 farblosen Held-Kreaturenmarker und lege sie an ihn an. (Final Fantasy)",
      "en": "When this Equipment enters, create a 1/1 colorless Hero creature token, then attach this to it. (Final Fantasy)"
    },
    "tip": {
      "de": "Die Ausrüstung bringt ihren Träger gleich mit, sie ist sofort einsatzbereit.",
      "en": "The Equipment brings its own bearer, so it's ready to use right away."
    },
    "rule": "702.182",
    "core": true
  },
  {
    "de": "Netzschuss",
    "en": "Web-slinging",
    "alias": [
      "Web-slinging"
    ],
    "type": "keyword",
    "cat": "collab",
    "desc": {
      "de": "Alternative Kosten: Du darfst den Zauber für seine Web-slinging-Kosten wirken und zusätzlich eine getappte Kreatur, die du kontrollierst, auf die Hand ihres Besitzers zurückgeben. (Marvel's Spider-Man)",
      "en": "Alternative cost: you may cast this spell for its web-slinging cost and return a tapped creature you control to its owner's hand. (Marvel's Spider-Man)"
    },
    "tip": {
      "de": "Gut mit Kreaturen, die beim Ins-Spiel-Kommen etwas auslösen, denn du kannst sie wiederverwenden.",
      "en": "Works well with enter-the-battlefield creatures, since you can reuse them."
    },
    "rule": "702.188",
    "core": true
  },
  {
    "de": "Wahnwitz",
    "en": "Mayhem",
    "alias": [
      "Mayhem"
    ],
    "type": "keyword",
    "cat": "collab",
    "desc": {
      "de": "Du darfst diese Karte aus dem Friedhof für ihre Mayhem-Kosten wirken, wenn du sie in diesem Zug abgeworfen hast. Die üblichen Timing-Regeln gelten. (Marvel's Spider-Man)",
      "en": "You may cast this card from your graveyard for its mayhem cost if you discarded it this turn. Timing rules still apply. (Marvel's Spider-Man)"
    },
    "tip": {
      "de": "Abwerfen wird zum Vorteil: Plane Effekte ein, die dich Karten abwerfen lassen.",
      "en": "Discarding becomes an upside: pair it with effects that make you discard."
    },
    "rule": "702.187",
    "core": true
  },
  {
    "de": "Die Power der Verwandlung",
    "en": "More Than Meets the Eye",
    "alias": [
      "More Than Meets the Eye"
    ],
    "type": "keyword",
    "cat": "collab",
    "desc": {
      "de": "Du darfst diese doppelseitige Karte für die angegebenen Kosten gewandelt (mit der Rückseite nach oben) wirken. (Transformers)",
      "en": "You may cast this double-faced card converted (back face up) for the listed cost. (Transformers)"
    },
    "tip": {
      "de": "So kommt die zweite Seite direkt ins Spiel, ohne den Umweg über die Vorderseite.",
      "en": "Puts the second face onto the battlefield directly, skipping the front face."
    },
    "rule": "702.162",
    "core": true
  },
  {
    "de": "∞ (unendlich)",
    "en": "∞ (Infinity)",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.186",
    "core": false,
    "desc": {
      "de": "Die ∞-Fähigkeit wirkt nur, solange die bleibende Karte nutzbar gemacht ist.",
      "en": "The ∞ ability works only while the permanent is harnessed."
    },
    "tip": null
  },
  {
    "de": "Abkommandieren",
    "en": "Enlist",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.154",
    "core": false,
    "desc": {
      "de": "Beim Angriff darfst du eine nicht angreifende eigene Kreatur tappen und ihre Stärke dieser Kreatur hinzufügen.",
      "en": "As it attacks, you may tap a non-attacking creature of yours and add its power to this one."
    },
    "tip": null
  },
  {
    "de": "Abprall",
    "en": "Rebound",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.88",
    "core": false,
    "desc": {
      "de": "Wirkst du den Zauber von der Hand, kommt er ins Exil und du darfst ihn in deiner nächsten Versorgung kostenlos erneut wirken.",
      "en": "If cast from your hand, exile it and you may cast it again for free at your next upkeep."
    },
    "tip": null
  },
  {
    "de": "Absorbieren",
    "en": "Absorb",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.64",
    "core": false,
    "desc": {
      "de": "„Absorbieren N“: Verhindere N Schaden jeder Quelle, die dieser Kreatur Schaden zufügen würde.",
      "en": "“Absorb N”: prevent N of the damage any source would deal to this creature."
    },
    "tip": null
  },
  {
    "de": "Abspalten",
    "en": "Cleave",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.148",
    "core": false,
    "desc": {
      "de": "Alternativkosten: Wirkst du den Zauber dafür, entfällt der Text in eckigen Klammern.",
      "en": "Alternative cost: if cast this way, the text in square brackets is removed."
    },
    "tip": null
  },
  {
    "de": "Affinität",
    "en": "Affinity",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.41",
    "core": false,
    "desc": {
      "de": "„Affinität für [X]“: Der Zauber kostet {1} weniger für jedes [X], das du kontrollierst.",
      "en": "“Affinity for [X]”: the spell costs {1} less for each [X] you control."
    },
    "tip": null
  },
  {
    "de": "Anfertigung",
    "en": "Craft",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.167",
    "core": false,
    "desc": {
      "de": "Schicke diese Karte und die angegebenen Materialien ins Exil: Sie kehrt transformiert zurück (nur zu Hexerei-Zeiten).",
      "en": "Exile this and the listed materials: it returns transformed (sorcery speed)."
    },
    "tip": null
  },
  {
    "de": "Aufruhr",
    "en": "Riot",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.136",
    "core": false,
    "desc": {
      "de": "Beim Ins-Spiel-Kommen wählst du: eine +1/+1-Marke oder Eile.",
      "en": "As it enters, choose: a +1/+1 counter or haste."
    },
    "tip": null
  },
  {
    "de": "Aufsatteln",
    "en": "Saddle",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.171",
    "core": false,
    "desc": {
      "de": "Tappe eigene Kreaturen mit Gesamtstärke N oder mehr: Das Reittier ist bis Zugende gesattelt (nur zu Hexerei-Zeiten).",
      "en": "Tap your creatures with total power N or more: the Mount is saddled until end of turn (sorcery speed)."
    },
    "tip": null
  },
  {
    "de": "Aufstieg",
    "en": "Ascend",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.131",
    "core": false,
    "desc": {
      "de": "Kontrollierst du zehn oder mehr bleibende Karten, erhältst du für den Rest des Spiels den Segen der Stadt.",
      "en": "If you control ten or more permanents, you get the city’s blessing for the rest of the game."
    },
    "tip": null
  },
  {
    "de": "Aufstören",
    "en": "Disturb",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.146",
    "core": false,
    "desc": {
      "de": "Du darfst die Karte aus dem Friedhof transformiert (mit der Rückseite) für die Aufstören-Kosten wirken.",
      "en": "You may cast it transformed from your graveyard for its disturb cost."
    },
    "tip": null
  },
  {
    "de": "Auftauchen",
    "en": "Emerge",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.119",
    "core": false,
    "desc": {
      "de": "Opfere eine Kreatur und zahle die Auftauchen-Kosten; sie werden um den Manawert der geopferten Kreatur gesenkt.",
      "en": "Sacrifice a creature and pay the emerge cost, reduced by the sacrificed creature’s mana value."
    },
    "tip": null
  },
  {
    "de": "Aurentausch",
    "en": "Aura Swap",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.65",
    "core": false,
    "desc": {
      "de": "Zahle die Kosten, um diese Aura mit einer Aura aus deiner Hand zu tauschen.",
      "en": "Pay the cost to exchange this Aura with an Aura card in your hand."
    },
    "tip": null
  },
  {
    "de": "Ausgraben",
    "en": "Dredge",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.52",
    "core": false,
    "desc": {
      "de": "Statt eine Karte zu ziehen, darfst du N Karten millen und diese Karte aus dem Friedhof auf die Hand nehmen.",
      "en": "Instead of drawing, you may mill N cards and return this card from your graveyard to your hand."
    },
    "tip": null
  },
  {
    "de": "Aushecken",
    "en": "Plot",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.170",
    "core": false,
    "desc": {
      "de": "Schicke die Karte in deiner Hauptphase bei leerem Stapel offen ins Exil; in einem späteren Zug darfst du sie kostenlos wirken.",
      "en": "In your main phase with an empty stack, exile it face up; on a later turn you may cast it for free."
    },
    "tip": null
  },
  {
    "de": "Ausplündern",
    "en": "Scavenge",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.97",
    "core": false,
    "desc": {
      "de": "Schicke die Karte aus dem Friedhof ins Exil: Eine Kreatur erhält +1/+1-Marken in Höhe ihrer Stärke (nur zu Hexerei-Zeiten).",
      "en": "Exile it from your graveyard: put +1/+1 counters equal to its power on a creature (sorcery speed)."
    },
    "tip": null
  },
  {
    "de": "Ausschlachten",
    "en": "Exploit",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.110",
    "core": false,
    "desc": {
      "de": "Kommt sie ins Spiel, darfst du eine Kreatur opfern – meist für einen Bonus.",
      "en": "When it enters, you may sacrifice a creature — usually for a bonus."
    },
    "tip": null
  },
  {
    "de": "Aussetzen",
    "en": "Suspend",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.62",
    "core": false,
    "desc": {
      "de": "Schicke die Karte für die Aussetzen-Kosten mit N Zeitmarken ins Exil; jede Versorgung eine weg; bei der letzten wirkst du sie kostenlos.",
      "en": "Exile it with N time counters for its suspend cost; remove one each upkeep; when the last is removed, cast it free."
    },
    "tip": null
  },
  {
    "de": "Bausteine",
    "en": "Modular",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.43",
    "core": false,
    "desc": {
      "de": "Kommt mit N +1/+1-Marken ins Spiel; stirbt sie, darfst du die Marken auf eine Artefaktkreatur verschieben.",
      "en": "Enters with N +1/+1 counters; when it dies, you may move them onto an artifact creature."
    },
    "tip": null
  },
  {
    "de": "Befestigen",
    "en": "Fortify",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.67",
    "core": false,
    "desc": {
      "de": "Ausrüsten für Länder: Lege die Befestigung an ein Land, das du kontrollierst (nur zu Hexerei-Zeiten).",
      "en": "Equip for lands: attach the Fortification to a land you control (sorcery speed)."
    },
    "tip": null
  },
  {
    "de": "Bergung",
    "en": "Recover",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.59",
    "core": false,
    "desc": {
      "de": "Stirbt eine deiner Kreaturen, darfst du die Kosten zahlen und diese Karte aus dem Friedhof zurückholen – sonst wird sie ins Exil geschickt.",
      "en": "When a creature of yours dies, you may pay to return this card from your graveyard — otherwise exile it."
    },
    "tip": null
  },
  {
    "de": "Beschützen",
    "en": "Champion",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.72",
    "core": false,
    "desc": {
      "de": "Schicke beim Ins-Spiel-Kommen eine andere passende bleibende Karte ins Exil oder opfere diese; verlässt sie das Spiel, kehrt die andere zurück.",
      "en": "When it enters, exile another matching permanent or sacrifice it; when it leaves, the exiled card returns."
    },
    "tip": null
  },
  {
    "de": "Besuchen",
    "en": "Visit",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.159",
    "core": false,
    "desc": {
      "de": "Attraktionen: Der Effekt tritt ein, wenn die Attraktion „besucht“ wird.",
      "en": "Attractions: the effect happens when the Attraction is visited."
    },
    "tip": null
  },
  {
    "de": "Beutezug",
    "en": "Prowl",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.76",
    "core": false,
    "desc": {
      "de": "Alternativkosten, wenn in diesem Zug eine von dir kontrollierte Quelle mit gemeinsamem Kreaturentyp einem Spieler Kampfschaden zugefügt hat.",
      "en": "Alternative cost if a source you controlled that shares a creature type dealt combat damage to a player this turn."
    },
    "tip": null
  },
  {
    "de": "Blitz",
    "en": "Blitz",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.152",
    "core": false,
    "desc": {
      "de": "Wirke die Kreatur für die Blitzkosten: Eile, „Stirbt sie, ziehe eine Karte“ – am Ende des Zuges wird sie geopfert.",
      "en": "Cast it for its blitz cost: haste and “when it dies, draw a card” — sacrifice it at the next end step."
    },
    "tip": null
  },
  {
    "de": "Blutdurst",
    "en": "Bloodthirst",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.54",
    "core": false,
    "desc": {
      "de": "Wurde einem Gegner in diesem Zug Schaden zugefügt, kommt sie mit N +1/+1-Marken ins Spiel.",
      "en": "If an opponent was dealt damage this turn, it enters with N +1/+1 counters."
    },
    "tip": null
  },
  {
    "de": "Bündnisfähigkeit",
    "en": "Banding",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.22",
    "core": false,
    "desc": {
      "de": "Alte Kampfregel: Kreaturen greifen in einer Gruppe an, und wer Banding hat, verteilt den Kampfschaden der Gruppe selbst.",
      "en": "Old combat rule: creatures attack as a band, and the player with banding assigns that band’s combat damage."
    },
    "tip": null
  },
  {
    "de": "Bushido",
    "en": "Bushido",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.45",
    "core": false,
    "desc": {
      "de": "„Bushido N“: Blockt oder wird geblockt, erhält sie +N/+N bis zum Ende des Zuges.",
      "en": "“Bushido N”: whenever it blocks or becomes blocked, it gets +N/+N until end of turn."
    },
    "tip": null
  },
  {
    "de": "Chiffrieren",
    "en": "Cipher",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.99",
    "core": false,
    "desc": {
      "de": "Verschlüssle den Zauber auf eine deiner Kreaturen; fügt sie einem Spieler Kampfschaden zu, wirkst du eine Kopie kostenlos.",
      "en": "Encode the spell onto a creature of yours; whenever it deals combat damage to a player, cast a copy free."
    },
    "tip": null
  },
  {
    "de": "Demonstrieren",
    "en": "Demonstrate",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.144",
    "core": false,
    "desc": {
      "de": "Beim Wirken darfst du den Zauber kopieren; dann kopiert auch ein Gegner deiner Wahl ihn.",
      "en": "When cast, you may copy it; if you do, an opponent of your choice copies it too."
    },
    "tip": null
  },
  {
    "de": "Echo",
    "en": "Echo",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.30",
    "core": false,
    "desc": {
      "de": "Im Versorgungssegment nach dem Ins-Spiel-Kommen musst du die Echo-Kosten erneut zahlen oder die Karte opfern.",
      "en": "In your upkeep after it entered, pay the echo cost again or sacrifice it."
    },
    "tip": null
  },
  {
    "de": "Edelmut",
    "en": "Exalted",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.83",
    "core": false,
    "desc": {
      "de": "Greift eine deiner Kreaturen allein an, erhält sie +1/+1 (jede Edelmut-Instanz zählt).",
      "en": "Whenever a creature you control attacks alone, it gets +1/+1 (each instance counts)."
    },
    "tip": null
  },
  {
    "de": "Einbalsamieren",
    "en": "Embalm",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.128",
    "core": false,
    "desc": {
      "de": "Schicke die Karte aus dem Friedhof ins Exil: Erzeuge eine weiße Zombie-Kopie ohne Manakosten (nur zu Hexerei-Zeiten).",
      "en": "Exile it from your graveyard: create a white Zombie token copy without mana cost (sorcery speed)."
    },
    "tip": null
  },
  {
    "de": "Einschüchtern",
    "en": "Intimidate",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.13",
    "core": false,
    "desc": {
      "de": "Kann nur von Artefaktkreaturen und Kreaturen geblockt werden, die eine Farbe mit ihr teilen.",
      "en": "Can’t be blocked except by artifact creatures and/or creatures that share a color with it."
    },
    "tip": null
  },
  {
    "de": "Entfesselt",
    "en": "Unleash",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.98",
    "core": false,
    "desc": {
      "de": "Du darfst die Kreatur mit einer zusätzlichen +1/+1-Marke ins Spiel bringen; solange sie eine hat, kann sie nicht blocken.",
      "en": "You may have it enter with an extra +1/+1 counter; while it has one, it can’t block."
    },
    "tip": null
  },
  {
    "de": "Entthronen",
    "en": "Dethrone",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.105",
    "core": false,
    "desc": {
      "de": "Greift sie den Spieler mit den meisten Lebenspunkten an, erhält sie eine +1/+1-Marke.",
      "en": "Whenever it attacks the player with the most life (or tied), put a +1/+1 counter on it."
    },
    "tip": null
  },
  {
    "de": "Episch",
    "en": "Epic",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.50",
    "core": false,
    "desc": {
      "de": "Du kannst für den Rest des Spiels keine Zauber mehr wirken, kopierst diesen aber in jedem deiner Versorgungssegmente.",
      "en": "You can’t cast spells for the rest of the game, but you copy this spell at each of your upkeeps."
    },
    "tip": null
  },
  {
    "de": "Erwecken",
    "en": "Awaken",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.113",
    "core": false,
    "desc": {
      "de": "Alternativkosten: Zusätzlich wird ein eigenes Land zu einer 0/0-Elementarkreatur mit Eile und N +1/+1-Marken.",
      "en": "Alternative cost: additionally a land you control becomes a 0/0 Elemental creature with haste and N +1/+1 counters."
    },
    "tip": null
  },
  {
    "de": "Eskalieren",
    "en": "Escalate",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.120",
    "core": false,
    "desc": {
      "de": "Modaler Zauber: Für jeden zusätzlichen Modus zahlst du die Eskalationskosten.",
      "en": "Modal spell: pay the escalate cost for each mode beyond the first."
    },
    "tip": null
  },
  {
    "de": "Exhumieren",
    "en": "Unearth",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.84",
    "core": false,
    "desc": {
      "de": "Hole die Kreatur aus dem Friedhof mit Eile ins Spiel; am Ende des Zuges oder beim Verlassen wird sie ins Exil geschickt.",
      "en": "Return it from your graveyard with haste; at end of turn or if it would leave, exile it."
    },
    "tip": null
  },
  {
    "de": "Exzess",
    "en": "Spree",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.172",
    "core": false,
    "desc": {
      "de": "Wähle einen oder mehrere Modi und zahle für jeden gewählten Modus dessen Zusatzkosten.",
      "en": "Choose one or more modes and pay each chosen mode’s additional cost."
    },
    "tip": null
  },
  {
    "de": "Fabrizieren",
    "en": "Fabricate",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.123",
    "core": false,
    "desc": {
      "de": "Kommt sie ins Spiel, wähle: N +1/+1-Marken auf sie oder N 1/1-Servo-Artefaktkreaturen.",
      "en": "When it enters, choose: N +1/+1 counters on it or N 1/1 Servo artifact creature tokens."
    },
    "tip": null
  },
  {
    "de": "Fahl",
    "en": "Devoid",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.114",
    "core": false,
    "desc": {
      "de": "Die Karte ist farblos, egal welche Manasymbole sie trägt.",
      "en": "The object is colorless, whatever mana symbols it has."
    },
    "tip": null
  },
  {
    "de": "Feilschen",
    "en": "Bargain",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.166",
    "core": false,
    "desc": {
      "de": "Zusatzkosten: Opfere ein Artefakt, eine Verzauberung oder einen Spielstein für einen stärkeren Effekt.",
      "en": "Extra cost: sacrifice an artifact, enchantment or token for a stronger effect."
    },
    "tip": null
  },
  {
    "de": "Finte",
    "en": "Sneak",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.190",
    "core": false,
    "desc": {
      "de": "Während des Blocker-Segments darfst du den Zauber für die Finte-Kosten wirken und einen ungeblockten Angreifer auf die Hand nehmen; er kommt angreifend ins Spiel.",
      "en": "During declare blockers you may cast it for its sneak cost by returning an unblocked attacker; it enters attacking."
    },
    "tip": null
  },
  {
    "de": "Flankenangriff",
    "en": "Flanking",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.25",
    "core": false,
    "desc": {
      "de": "Blockt eine Kreatur ohne Flankenangriff diese Kreatur, erhält der Blocker -1/-1 bis zum Ende des Zuges.",
      "en": "Whenever a creature without flanking blocks it, the blocker gets -1/-1 until end of turn."
    },
    "tip": null
  },
  {
    "de": "Für Mirrodin!",
    "en": "For Mirrodin!",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.163",
    "core": false,
    "desc": {
      "de": "Kommt die Ausrüstung ins Spiel, erzeuge einen 2/2 roten Rebellen und lege sie an ihn an.",
      "en": "When the Equipment enters, create a 2/2 red Rebel token and attach it to it."
    },
    "tip": null
  },
  {
    "de": "Furcht",
    "en": "Fear",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.36",
    "core": false,
    "desc": {
      "de": "Kann nur von Artefaktkreaturen und schwarzen Kreaturen geblockt werden.",
      "en": "Can’t be blocked except by artifact creatures and/or black creatures."
    },
    "tip": null
  },
  {
    "de": "Fusion",
    "en": "Fuse",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.102",
    "core": false,
    "desc": {
      "de": "Bei Splitkarten mit Fusion darfst du von der Hand aus beide Hälften zusammen wirken.",
      "en": "With fuse split cards you may cast both halves together from your hand."
    },
    "tip": null
  },
  {
    "de": "Gefährte",
    "en": "Companion",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.139",
    "core": false,
    "desc": {
      "de": "Erfüllt dein Deck die Bedingung, darfst du die Karte von außerhalb des Spiels als Gefährte bereithalten und für {3} auf die Hand nehmen.",
      "en": "If your deck meets the condition, you may keep it outside the game as your companion and pay {3} to put it into your hand."
    },
    "tip": null
  },
  {
    "de": "Gelöst",
    "en": "Solved",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.169",
    "core": false,
    "desc": {
      "de": "Fall-Karten: Die Fähigkeit wirkt erst, wenn der Fall gelöst ist.",
      "en": "Case cards: the ability works only once the Case is solved."
    },
    "tip": null
  },
  {
    "de": "Gift",
    "en": "Poisonous",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.70",
    "core": false,
    "desc": {
      "de": "„Gift N“: Fügt sie einem Spieler Kampfschaden zu, erhält dieser N Giftmarken.",
      "en": "“Poisonous N”: whenever it deals combat damage to a player, that player gets N poison counters."
    },
    "tip": null
  },
  {
    "de": "Göttergabe",
    "en": "Bestow",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.103",
    "core": false,
    "desc": {
      "de": "Du darfst die Kreatur als Aura wirken; verlässt die verzauberte Kreatur das Spiel, wird die Aura wieder zur Kreatur.",
      "en": "You may cast it as an Aura; if the enchanted creature leaves, it becomes a creature again."
    },
    "tip": null
  },
  {
    "de": "Gräbersturm",
    "en": "Gravestorm",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.69",
    "core": false,
    "desc": {
      "de": "Beim Wirken kopierst du den Zauber für jede bleibende Karte, die in diesem Zug auf einen Friedhof kam.",
      "en": "When cast, copy it for each permanent put into a graveyard this turn."
    },
    "tip": null
  },
  {
    "de": "Harmonisieren",
    "en": "Harmonize",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.180",
    "core": false,
    "desc": {
      "de": "Wirke die Karte aus dem Friedhof für die Harmonie-Kosten; tappe eine Kreatur, deren Stärke die Kosten senkt. Danach Exil.",
      "en": "Cast it from your graveyard for its harmonize cost; tap a creature to reduce the cost by its power. Then exile it."
    },
    "tip": null
  },
  {
    "de": "Hilfestellung",
    "en": "Backup",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.165",
    "core": false,
    "desc": {
      "de": "Kommt sie ins Spiel, lege N +1/+1-Marken auf eine Kreatur; ist es eine andere, erhält sie bis Zugende auch die übrigen Fähigkeiten.",
      "en": "When it enters, put N +1/+1 counters on a creature; if it’s another one, it also gains its other abilities until end of turn."
    },
    "tip": null
  },
  {
    "de": "Hintergedanke",
    "en": "Hidden Agenda",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.106",
    "core": false,
    "desc": {
      "de": "Conspiracy-Draft: Lege die Verschwörung verdeckt in die Kommandozone und nenne heimlich einen Kartennamen.",
      "en": "Conspiracy draft: put the conspiracy into the command zone face down and secretly name a card."
    },
    "tip": null
  },
  {
    "de": "Hochbeamen",
    "en": "Beam me up",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.196",
    "core": false,
    "desc": {
      "de": "Du darfst den Zauber aus dem Friedhof wirken, indem du die Kosten zahlst und eine eigene Kreatur auf die Hand nimmst; danach Exil.",
      "en": "You may cast it from your graveyard by paying the cost and returning a creature you control to hand; then it’s exiled."
    },
    "tip": null
  },
  {
    "de": "Improvisieren",
    "en": "Improvise",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.126",
    "core": false,
    "desc": {
      "de": "Du darfst für generische Kosten ungetappte Artefakte tappen – jedes zahlt {1}.",
      "en": "You may tap untapped artifacts to pay generic costs — each pays {1}."
    },
    "tip": null
  },
  {
    "de": "Inkrement",
    "en": "Increment",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.191",
    "core": false,
    "desc": {
      "de": "Wirkst du einen Zauber, für den mehr Mana ausgegeben wurde als die Stärke oder Widerstandskraft dieser Kreatur, erhält sie eine +1/+1-Marke.",
      "en": "Whenever you cast a spell with more mana spent than this creature’s power or toughness, put a +1/+1 counter on it."
    },
    "tip": null
  },
  {
    "de": "Instabilität",
    "en": "Phasing",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.26",
    "core": false,
    "desc": {
      "de": "Die Karte wechselt in jedem deiner Enttappsegmente zwischen „im Spiel“ und „ausgeblendet“ und zählt ausgeblendet als nicht vorhanden.",
      "en": "The permanent alternates between phased in and phased out each of your untap steps and is treated as nonexistent while phased out."
    },
    "tip": null
  },
  {
    "de": "Irrealität",
    "en": "Shadow",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.28",
    "core": false,
    "desc": {
      "de": "Kann nur von Kreaturen mit Irrealität geblockt werden und kann selbst nur solche blocken.",
      "en": "Can only be blocked by and can only block creatures with shadow."
    },
    "tip": null
  },
  {
    "de": "Kampfrausch",
    "en": "Frenzy",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.68",
    "core": false,
    "desc": {
      "de": "„Kampfrausch N“: Greift an und wird nicht geblockt, erhält sie +N/+0.",
      "en": "“Frenzy N”: whenever it attacks and isn’t blocked, it gets +N/+0."
    },
    "tip": null
  },
  {
    "de": "Katalyse",
    "en": "Jump-Start",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.133",
    "core": false,
    "desc": {
      "de": "Du darfst die Karte aus dem Friedhof wirken, indem du zusätzlich eine Karte abwirfst; danach kommt sie ins Exil.",
      "en": "You may cast it from your graveyard by also discarding a card; then it’s exiled."
    },
    "tip": null
  },
  {
    "de": "Kopplung",
    "en": "Splice",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.47",
    "core": false,
    "desc": {
      "de": "Zeige die Karte beim Wirken eines passenden Zaubers (meist Arkanes) vor und zahle die Kopplungskosten: Ihr Text kommt zum Zauber dazu, sie bleibt auf der Hand.",
      "en": "Reveal it while casting a matching spell (usually Arcane) and pay the splice cost: its text is added and it stays in your hand."
    },
    "tip": null
  },
  {
    "de": "Kumulative Versorgung",
    "en": "Cumulative Upkeep",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.24",
    "core": false,
    "desc": {
      "de": "In jedem Versorgungssegment kommt eine Alterungsmarke dazu; zahle die Kosten einmal pro Marke oder opfere die Karte.",
      "en": "Each upkeep add an age counter; pay the cost once per counter or sacrifice the permanent."
    },
    "tip": null
  },
  {
    "de": "Landtarnung",
    "en": "Landwalk",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.14",
    "core": false,
    "desc": {
      "de": "Sammelbegriff für „[Landtyp]wandeln“, z. B. Inselwandeln: unblockbar, solange der Verteidiger ein Land dieses Typs kontrolliert.",
      "en": "Umbrella term for “[type]walk”, e.g. islandwalk: unblockable as long as the defender controls a land of that type."
    },
    "tip": null
  },
  {
    "de": "Lebende Waffe",
    "en": "Living Weapon",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.92",
    "core": false,
    "desc": {
      "de": "Kommt die Ausrüstung ins Spiel, erzeuge einen 0/0-Keim und lege die Ausrüstung an ihn an.",
      "en": "When the Equipment enters, create a 0/0 Germ token and attach the Equipment to it."
    },
    "tip": null
  },
  {
    "de": "Lebendes Metall",
    "en": "Living Metal",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.161",
    "core": false,
    "desc": {
      "de": "In deinem Zug ist das Fahrzeug zusätzlich eine Artefaktkreatur.",
      "en": "During your turn the Vehicle is also an artifact creature."
    },
    "tip": null
  },
  {
    "de": "Maximaltempo",
    "en": "Max Speed",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.178",
    "core": false,
    "desc": {
      "de": "Die Fähigkeit wirkt nur, solange dein Tempo 4 (das Maximum) beträgt.",
      "en": "The ability works only while your speed is 4 (the maximum)."
    },
    "tip": null
  },
  {
    "de": "Mentor",
    "en": "Mentor",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.134",
    "core": false,
    "desc": {
      "de": "Greift sie an, erhält eine andere angreifende Kreatur mit geringerer Stärke eine +1/+1-Marke.",
      "en": "Whenever it attacks, put a +1/+1 counter on another attacking creature with lesser power."
    },
    "tip": null
  },
  {
    "de": "Mirakulum",
    "en": "Miracle",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.94",
    "core": false,
    "desc": {
      "de": "Ist es die erste gezogene Karte in diesem Zug, darfst du sie vorzeigen und für die Mirakelkosten wirken.",
      "en": "If it’s the first card you drew this turn, you may reveal it and cast it for its miracle cost."
    },
    "tip": null
  },
  {
    "de": "Mitwirken",
    "en": "Assist",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.132",
    "core": false,
    "desc": {
      "de": "Ein anderer Spieler darf beim Wirken einen Teil der generischen Kosten für dich bezahlen.",
      "en": "Another player may pay some of the generic cost for you."
    },
    "tip": null
  },
  {
    "de": "Mobilisieren",
    "en": "Mobilize",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.181",
    "core": false,
    "desc": {
      "de": "Greift sie an, erzeuge N getappte und angreifende 1/1 rote Krieger; sie werden am Ende des Zuges geopfert.",
      "en": "Whenever it attacks, create N 1/1 red Warrior tokens tapped and attacking; sacrifice them at the next end step."
    },
    "tip": null
  },
  {
    "de": "Morph",
    "en": "Morph",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.37",
    "core": false,
    "desc": {
      "de": "Du darfst die Karte für {3} verdeckt als 2/2-Kreatur wirken und jederzeit für die Morph-Kosten aufdecken.",
      "en": "You may cast it face down as a 2/2 for {3} and turn it face up any time for its morph cost."
    },
    "tip": null
  },
  {
    "de": "Mutation",
    "en": "Mutate",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.140",
    "core": false,
    "desc": {
      "de": "Wirke die Kreatur für die Mutationskosten auf eine eigene Nicht-Mensch-Kreatur: Beide verschmelzen zu einer Kreatur mit allen Fähigkeiten.",
      "en": "Cast it for its mutate cost onto your non-Human creature: they merge into one creature with all abilities."
    },
    "tip": null
  },
  {
    "de": "Myriade",
    "en": "Myriad",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.116",
    "core": false,
    "desc": {
      "de": "Greift sie an, erzeugst du für jeden anderen Gegner eine angreifende Kopie; diese werden am Ende des Kampfes ins Exil geschickt.",
      "en": "Whenever it attacks, create an attacking token copy for each other opponent; exile them at end of combat."
    },
    "tip": null
  },
  {
    "de": "Nachhall",
    "en": "Aftermath",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.127",
    "core": false,
    "desc": {
      "de": "Splitkarte: Die zweite Hälfte darfst du nur aus dem Friedhof wirken, danach kommt die Karte ins Exil.",
      "en": "Split card: the second half can only be cast from your graveyard, then the card is exiled."
    },
    "tip": null
  },
  {
    "de": "Nachwuchs",
    "en": "Offspring",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.175",
    "core": false,
    "desc": {
      "de": "Zahle beim Wirken zusätzlich die Nachwuchs-Kosten: Es entsteht eine 1/1-Kopie der Kreatur.",
      "en": "Pay the offspring cost as an extra: create a 1/1 token copy of the creature."
    },
    "tip": null
  },
  {
    "de": "Ninjutsu",
    "en": "Ninjutsu",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.49",
    "core": false,
    "desc": {
      "de": "Zahle die Kosten und schicke einen ungeblockten Angreifer auf die Hand: Diese Karte kommt getappt und angreifend ins Spiel.",
      "en": "Pay the cost and return an unblocked attacker to hand: this card enters tapped and attacking."
    },
    "tip": null
  },
  {
    "de": "Opfer",
    "en": "Offering",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.48",
    "core": false,
    "desc": {
      "de": "Du darfst den Zauber zu Spontanzauber-Zeiten wirken, indem du eine bleibende Karte eines Typs opferst; deren Manakosten werden abgezogen.",
      "en": "You may cast it at instant speed by sacrificing a permanent of a type; its mana cost is subtracted."
    },
    "tip": null
  },
  {
    "de": "Paradigma",
    "en": "Paradigm",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.192",
    "core": false,
    "desc": {
      "de": "Beim ersten Auflösen eines Zaubers dieses Namens erhältst du in jeder deiner ersten Hauptphasen eine Kopie, die du kostenlos wirken darfst.",
      "en": "The first time a spell with this name resolves, you get a copy at each of your first main phases that you may cast for free."
    },
    "tip": null
  },
  {
    "de": "Pestilenz",
    "en": "Afflict",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.130",
    "core": false,
    "desc": {
      "de": "Wird die Kreatur geblockt, verliert der verteidigende Spieler N Lebenspunkte.",
      "en": "Whenever it becomes blocked, the defending player loses N life."
    },
    "tip": null
  },
  {
    "de": "Pfropfen",
    "en": "Graft",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.58",
    "core": false,
    "desc": {
      "de": "Kommt mit N +1/+1-Marken; kommt eine andere Kreatur ins Spiel, darfst du eine Marke auf sie verschieben.",
      "en": "Enters with N +1/+1 counters; whenever another creature enters, you may move one counter onto it."
    },
    "tip": null
  },
  {
    "de": "Prahlen",
    "en": "Boast",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.142",
    "core": false,
    "desc": {
      "de": "Die Fähigkeit darf nur einmal pro Zug aktiviert werden und nur, wenn die Kreatur in diesem Zug angegriffen hat.",
      "en": "The ability can be activated only once each turn and only if the creature attacked this turn."
    },
    "tip": null
  },
  {
    "de": "Prototyp",
    "en": "Prototype",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.160",
    "core": false,
    "desc": {
      "de": "Du darfst die Karte mit den kleineren Prototyp-Werten (Kosten, Farbe, Stärke/Widerstandskraft) wirken.",
      "en": "You may cast it with its smaller prototype values (cost, color, power/toughness)."
    },
    "tip": null
  },
  {
    "de": "Provozieren",
    "en": "Provoke",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.39",
    "core": false,
    "desc": {
      "de": "Greift die Kreatur an, darfst du eine Kreatur des Verteidigers zwingen, sie zu blocken; diese wird enttappt.",
      "en": "When it attacks, you may force a defending creature to block it; that creature untaps."
    },
    "tip": null
  },
  {
    "de": "Raserei",
    "en": "Rampage",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.23",
    "core": false,
    "desc": {
      "de": "„Raserei N“: Wird die Kreatur geblockt, erhält sie +N/+N für jeden Blocker nach dem ersten.",
      "en": "“Rampage N”: when blocked, it gets +N/+N for each blocker beyond the first."
    },
    "tip": null
  },
  {
    "de": "Raumformer",
    "en": "Space Sculptor",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.158",
    "core": false,
    "desc": {
      "de": "Un-Set-Mechanik (nur eine Karte): Kreaturen erhalten Sektor-Bezeichnungen.",
      "en": "Un-set mechanic (one card): creatures get sector designations."
    },
    "tip": null
  },
  {
    "de": "Refugium",
    "en": "Hideaway",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.75",
    "core": false,
    "desc": {
      "de": "Sieh dir beim Ins-Spiel-Kommen die obersten N Karten an und schicke eine verdeckt ins Exil; unter einer Bedingung darfst du sie später kostenlos spielen.",
      "en": "When it enters, look at the top N cards and exile one face down; under a condition you may later play it free."
    },
    "tip": null
  },
  {
    "de": "Reitkunst",
    "en": "Horsemanship",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.31",
    "core": false,
    "desc": {
      "de": "Kann nur von Kreaturen mit Reitkunst geblockt werden.",
      "en": "Can’t be blocked except by creatures with horsemanship."
    },
    "tip": null
  },
  {
    "de": "Rekonfigurieren",
    "en": "Reconfigure",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.151",
    "core": false,
    "desc": {
      "de": "Die Ausrüstungskreatur kann an eine Kreatur angelegt (und wieder abgelöst) werden; angelegt ist sie keine Kreatur.",
      "en": "The Equipment creature can be attached to (and unattached from) a creature; while attached it isn’t a creature."
    },
    "tip": null
  },
  {
    "de": "Reproduktion",
    "en": "Replicate",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.56",
    "core": false,
    "desc": {
      "de": "Zahle die Reproduktionskosten beliebig oft: Für jede Zahlung entsteht eine Kopie des Zaubers.",
      "en": "Pay the replicate cost any number of times: copy the spell once for each payment."
    },
    "tip": null
  },
  {
    "de": "Rückkauf",
    "en": "Buyback",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.27",
    "core": false,
    "desc": {
      "de": "Zusätzliche Kosten beim Wirken: Zahlst du sie, kommt die Karte nach dem Auflösen auf deine Hand zurück statt auf den Friedhof.",
      "en": "Optional additional cost: if paid, the card returns to your hand instead of your graveyard after resolving."
    },
    "tip": null
  },
  {
    "de": "Ruhm",
    "en": "Renown",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.112",
    "core": false,
    "desc": {
      "de": "Fügt sie einem Spieler Kampfschaden zu und ist noch nicht berühmt, erhält sie N +1/+1-Marken und wird berühmt.",
      "en": "When it deals combat damage to a player and isn’t renowned, put N +1/+1 counters on it and it becomes renowned."
    },
    "tip": null
  },
  {
    "de": "Sagenumwoben",
    "en": "Storied",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.195",
    "core": false,
    "desc": {
      "de": "Kontrollierst du drei oder mehr Artefakte, Sagas und/oder legendäre bleibende Karten, erhältst du dauerhaft eine „bleibende Geschichte“.",
      "en": "If you control three or more artifacts, Sagas and/or legendary permanents, you get an enduring story for the rest of the game."
    },
    "tip": null
  },
  {
    "de": "Schattenbeistand",
    "en": "Umbra Armor",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.89",
    "core": false,
    "desc": {
      "de": "Würde die verzauberte bleibende Karte zerstört werden, wird stattdessen ihr Schaden entfernt und die Aura zerstört.",
      "en": "If the enchanted permanent would be destroyed, remove all its damage and destroy this Aura instead."
    },
    "tip": null
  },
  {
    "de": "Schlachtruf",
    "en": "Battle Cry",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.91",
    "core": false,
    "desc": {
      "de": "Greift die Kreatur an, erhält jede andere angreifende Kreatur +1/+0.",
      "en": "Whenever it attacks, each other attacking creature gets +1/+0."
    },
    "tip": null
  },
  {
    "de": "Schleichen",
    "en": "Skulk",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.118",
    "core": false,
    "desc": {
      "de": "Kann nicht von Kreaturen mit größerer Stärke geblockt werden.",
      "en": "Can’t be blocked by creatures with greater power."
    },
    "tip": null
  },
  {
    "de": "Schwall",
    "en": "Surge",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.117",
    "core": false,
    "desc": {
      "de": "Alternativkosten, wenn du oder ein Teamkollege in diesem Zug schon einen anderen Zauber gewirkt habt.",
      "en": "Alternative cost if you or a teammate cast another spell this turn."
    },
    "tip": null
  },
  {
    "de": "Schwund",
    "en": "Fading",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.32",
    "core": false,
    "desc": {
      "de": "Kommt mit N Schwundmarken ins Spiel; entferne in jeder Versorgung eine – geht das nicht, opfere die Karte.",
      "en": "Enters with N fade counters; remove one each upkeep — if you can’t, sacrifice it."
    },
    "tip": null
  },
  {
    "de": "Seelengebunden",
    "en": "Soulbond",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.95",
    "core": false,
    "desc": {
      "de": "Kommt sie oder eine andere Kreatur ins Spiel, darfst du beide verbinden; verbunden erhalten beide den Bonus.",
      "en": "When it or another creature enters, you may pair them; while paired, both get the bonus."
    },
    "tip": null
  },
  {
    "de": "Seelenwanderung",
    "en": "Soulshift",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.46",
    "core": false,
    "desc": {
      "de": "„Seelenwanderung N“: Stirbt sie, darfst du einen Geist mit Manawert N oder weniger aus deinem Friedhof auf die Hand nehmen.",
      "en": "“Soulshift N”: when it dies, you may return a Spirit with mana value N or less from your graveyard to your hand."
    },
    "tip": null
  },
  {
    "de": "Seelenwandlung",
    "en": "Afterlife",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.135",
    "core": false,
    "desc": {
      "de": "Stirbt sie, erzeuge N fliegende 1/1 weiß-schwarze Geist-Spielsteine.",
      "en": "When it dies, create N 1/1 white and black flying Spirit tokens."
    },
    "tip": null
  },
  {
    "de": "Sekundenbruchteil",
    "en": "Split Second",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.61",
    "core": false,
    "desc": {
      "de": "Solange der Zauber auf dem Stapel liegt, kann niemand andere Zauber wirken oder Nicht-Mana-Fähigkeiten aktivieren.",
      "en": "While it’s on the stack, players can’t cast spells or activate non-mana abilities."
    },
    "tip": null
  },
  {
    "de": "Sonneneruption",
    "en": "Sunburst",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.44",
    "core": false,
    "desc": {
      "de": "Kommt mit einer Marke pro Farbe des ausgegebenen Manas ins Spiel (+1/+1 bei Kreaturen, sonst Ladungsmarken).",
      "en": "Enters with a counter for each color of mana spent (+1/+1 for creatures, charge counters otherwise)."
    },
    "tip": null
  },
  {
    "de": "Spektakel",
    "en": "Spectacle",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.137",
    "core": false,
    "desc": {
      "de": "Alternativkosten, wenn ein Gegner in diesem Zug Lebenspunkte verloren hat.",
      "en": "Alternative cost if an opponent lost life this turn."
    },
    "tip": null
  },
  {
    "de": "Spuk",
    "en": "Haunt",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.55",
    "core": false,
    "desc": {
      "de": "Stirbt die Karte, wird sie spukend an eine Kreatur geheftet; stirbt diese, wiederholt sich der Effekt.",
      "en": "When it dies, it’s exiled haunting a creature; when that creature dies, the effect happens again."
    },
    "tip": null
  },
  {
    "de": "Standhaft",
    "en": "Outlast",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.107",
    "core": false,
    "desc": {
      "de": "Zahle die Kosten und tappe die Kreatur (zu Hexerei-Zeiten): Sie erhält eine +1/+1-Marke.",
      "en": "Pay the cost and tap it (sorcery speed): put a +1/+1 counter on it."
    },
    "tip": null
  },
  {
    "de": "Starte die Motoren!",
    "en": "Start Your Engines!",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.179",
    "core": false,
    "desc": {
      "de": "Du erhältst Tempo 1. Verliert ein Gegner in deinem Zug Lebenspunkte, steigt es einmal pro Zug um 1 (bis 4).",
      "en": "You get speed 1. When an opponent loses life during your turn, it rises by 1 once per turn (up to 4)."
    },
    "tip": null
  },
  {
    "de": "Stationieren",
    "en": "Station",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.184",
    "core": false,
    "desc": {
      "de": "Tappe eine andere eigene Kreatur: Lege Ladungsmarken in Höhe ihrer Stärke auf diese Karte (nur zu Hexerei-Zeiten); ab Schwellenwerten wird sie stärker.",
      "en": "Tap another creature of yours: put charge counters equal to its power on this (sorcery speed); thresholds make it stronger."
    },
    "tip": null
  },
  {
    "de": "Stufe aufsteigen",
    "en": "Level Up",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.87",
    "core": false,
    "desc": {
      "de": "Zahle die Kosten (zu Hexerei-Zeiten) für eine Stufenmarke; ab bestimmten Stufen erhält die Kreatur neue Werte und Fähigkeiten.",
      "en": "Pay the cost (sorcery speed) for a level counter; at certain levels it gets new stats and abilities."
    },
    "tip": null
  },
  {
    "de": "Stufenmagie",
    "en": "Tiered",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.183",
    "core": false,
    "desc": {
      "de": "Wähle genau einen Modus und zahle dessen Zusatzkosten.",
      "en": "Choose exactly one mode and pay its additional cost."
    },
    "tip": null
  },
  {
    "de": "Sturmangriff",
    "en": "Dash",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.109",
    "core": false,
    "desc": {
      "de": "Wirke die Kreatur für die Sturmangriff-Kosten: Sie hat Eile und kommt am Ende des Zuges auf die Hand zurück.",
      "en": "Cast it for its dash cost: it has haste and returns to your hand at the next end step."
    },
    "tip": null
  },
  {
    "de": "Superladung",
    "en": "Power-up",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.193",
    "core": false,
    "desc": {
      "de": "Kam die bleibende Karte in diesem Zug ins Spiel, sinken die Kosten um ihre Manakosten; nur einmal aktivierbar.",
      "en": "If the permanent entered this turn, the cost is reduced by its mana cost; activate only once."
    },
    "tip": null
  },
  {
    "de": "Tagaktiv und Nachtaktiv",
    "en": "Daybound and Nightbound",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.145",
    "core": false,
    "desc": {
      "de": "Doppelseitige Karten wechseln mit Tag und Nacht die Seite. Nacht wird es, wenn ein Spieler in seinem Zug keinen Zauber wirkt; Tag, wenn jemand zwei oder mehr wirkt.",
      "en": "Double-faced cards transform with day and night. It becomes night if a player casts no spells in their turn, day if someone casts two or more."
    },
    "tip": null
  },
  {
    "de": "Teamwork",
    "en": "Teamwork",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.194",
    "core": false,
    "desc": {
      "de": "Zusatzkosten: Tappe eigene Kreaturen mit Gesamtstärke N oder mehr für einen Bonus.",
      "en": "Extra cost: tap your creatures with total power N or more for a bonus."
    },
    "tip": null
  },
  {
    "de": "Todesopfer",
    "en": "Casualty",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.153",
    "core": false,
    "desc": {
      "de": "Opfere als Zusatzkosten eine Kreatur mit Stärke N oder mehr: Du erhältst eine Kopie des Zaubers.",
      "en": "Sacrifice a creature with power N or greater as an extra cost: you get a copy of the spell."
    },
    "tip": null
  },
  {
    "de": "Training",
    "en": "Training",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.149",
    "core": false,
    "desc": {
      "de": "Greift sie zusammen mit einer stärkeren Kreatur an, erhält sie eine +1/+1-Marke.",
      "en": "Whenever it attacks with a creature with greater power, put a +1/+1 counter on it."
    },
    "tip": null
  },
  {
    "de": "Transmutation",
    "en": "Transmute",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.53",
    "core": false,
    "desc": {
      "de": "Wirf die Karte ab und zahle die Kosten: Suche eine Karte mit gleichem Manawert (nur zu Hexerei-Zeiten).",
      "en": "Discard it and pay the cost: search for a card with the same mana value (sorcery speed only)."
    },
    "tip": null
  },
  {
    "de": "Tribut",
    "en": "Tribute",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.104",
    "core": false,
    "desc": {
      "de": "Ein Gegner darf der Kreatur N +1/+1-Marken geben; tut er es nicht, tritt ein Zusatzeffekt ein.",
      "en": "An opponent may put N +1/+1 counters on it; if they don’t, a bonus effect happens."
    },
    "tip": null
  },
  {
    "de": "Trupp",
    "en": "Squad",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.157",
    "core": false,
    "desc": {
      "de": "Zahle die Trupp-Kosten beliebig oft: Pro Zahlung entsteht beim Ins-Spiel-Kommen eine Kopie der Kreatur.",
      "en": "Pay the squad cost any number of times: create a copy of the creature for each payment when it enters."
    },
    "tip": null
  },
  {
    "de": "Tumult",
    "en": "Melee",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.121",
    "core": false,
    "desc": {
      "de": "Greift sie an, erhält sie +1/+1 für jeden Gegner, den du in diesem Kampf angegriffen hast.",
      "en": "Whenever it attacks, it gets +1/+1 for each opponent you attacked this combat."
    },
    "tip": null
  },
  {
    "de": "Überblättern",
    "en": "Read Ahead",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.155",
    "core": false,
    "desc": {
      "de": "Bei Sagas: Du wählst, mit welchem Kapitel sie startet; frühere Kapitel lösen nicht aus.",
      "en": "On Sagas: you choose which chapter it starts on; earlier chapters don’t trigger."
    },
    "tip": null
  },
  {
    "de": "Überstrapazieren",
    "en": "Exhaust",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.177",
    "core": false,
    "desc": {
      "de": "Diese Fähigkeit darf nur ein einziges Mal aktiviert werden.",
      "en": "This ability can be activated only once."
    },
    "tip": null
  },
  {
    "de": "Umgestalten",
    "en": "Transfigure",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.71",
    "core": false,
    "desc": {
      "de": "Opfere die Karte und zahle die Kosten: Suche eine Kreatur mit gleichem Manawert und bringe sie ins Spiel (nur zu Hexerei-Zeiten).",
      "en": "Sacrifice it and pay the cost: search for a creature with the same mana value and put it onto the battlefield (sorcery speed)."
    },
    "tip": null
  },
  {
    "de": "Unersättlich",
    "en": "Ravenous",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.156",
    "core": false,
    "desc": {
      "de": "Kommt mit X +1/+1-Marken ins Spiel; ist X 5 oder mehr, ziehst du eine Karte.",
      "en": "Enters with X +1/+1 counters; if X is 5 or more, draw a card."
    },
    "tip": null
  },
  {
    "de": "Unheilsdrohend",
    "en": "Impending",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.176",
    "core": false,
    "desc": {
      "de": "Wirke die Karte für die Unheilsdrohend-Kosten: Sie kommt mit N Zeitmarken und ist keine Kreatur, bis die letzte entfernt ist (eine pro Endsegment).",
      "en": "Cast it for its impending cost: it enters with N time counters and isn’t a creature until the last is removed (one per end step)."
    },
    "tip": null
  },
  {
    "de": "Unterstützung",
    "en": "Reinforce",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.77",
    "core": false,
    "desc": {
      "de": "Wirf die Karte ab und zahle die Kosten: Lege N +1/+1-Marken auf eine Kreatur – zu Spontanzauber-Zeiten.",
      "en": "Discard it and pay the cost: put N +1/+1 counters on a creature — at instant speed."
    },
    "tip": null
  },
  {
    "de": "Unverzagt",
    "en": "Undaunted",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.125",
    "core": false,
    "desc": {
      "de": "Der Zauber kostet {1} weniger für jeden Gegner, den du hast.",
      "en": "The spell costs {1} less for each opponent you have."
    },
    "tip": null
  },
  {
    "de": "Verdorren",
    "en": "Wither",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.80",
    "core": false,
    "desc": {
      "de": "Schaden dieser Quelle an Kreaturen wird als -1/-1-Marken zugefügt.",
      "en": "Damage this source deals to creatures is dealt as -1/-1 counters."
    },
    "tip": null
  },
  {
    "de": "Verewigen",
    "en": "Eternalize",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.129",
    "core": false,
    "desc": {
      "de": "Wie Einbalsamieren, aber die Kopie ist eine schwarze 4/4-Zombie-Kreatur.",
      "en": "Like embalm, but the copy is a black 4/4 Zombie."
    },
    "tip": null
  },
  {
    "de": "Verflechtung",
    "en": "Entwine",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.42",
    "core": false,
    "desc": {
      "de": "Modaler Zauber: Zahlst du die Verflechtungskosten zusätzlich, wählst du alle Modi.",
      "en": "Modal spell: pay the entwine cost on top to choose all modes."
    },
    "tip": null
  },
  {
    "de": "Verkleidung",
    "en": "Disguise",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.168",
    "core": false,
    "desc": {
      "de": "Wie Morph, aber die verdeckte 2/2-Kreatur hat Abwehr {2}.",
      "en": "Like morph, but the face-down 2/2 has ward {2}."
    },
    "tip": null
  },
  {
    "de": "Verschenken",
    "en": "Gift",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.174",
    "core": false,
    "desc": {
      "de": "Du darfst einen Gegner wählen, der ein Geschenk erhält; dafür bekommt dein Zauber einen Bonus.",
      "en": "You may choose an opponent to receive a gift; in exchange your spell gets a bonus."
    },
    "tip": null
  },
  {
    "de": "Verschlingen",
    "en": "Devour",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.82",
    "core": false,
    "desc": {
      "de": "Opfere beim Ins-Spiel-Kommen beliebig viele Kreaturen; pro geopferter Kreatur gibt es N +1/+1-Marken.",
      "en": "As it enters, sacrifice any number of creatures; it gets N +1/+1 counters for each."
    },
    "tip": null
  },
  {
    "de": "Verschwinden",
    "en": "Vanishing",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.63",
    "core": false,
    "desc": {
      "de": "Kommt mit N Zeitmarken; jede Versorgung eine weg; wird die letzte entfernt, opfere die Karte.",
      "en": "Enters with N time counters; remove one each upkeep; when the last is removed, sacrifice it."
    },
    "tip": null
  },
  {
    "de": "Verschwören",
    "en": "Conspire",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.78",
    "core": false,
    "desc": {
      "de": "Tappe zwei Kreaturen, die eine Farbe mit dem Zauber teilen, als Zusatzkosten: Du erhältst eine Kopie.",
      "en": "Tap two creatures sharing a color with the spell as an extra cost: you get a copy."
    },
    "tip": null
  },
  {
    "de": "Verstärken",
    "en": "Amplify",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.38",
    "core": false,
    "desc": {
      "de": "Zeige beim Ins-Spiel-Kommen Karten aus der Hand mit gemeinsamem Kreaturentyp vor; pro Karte gibt es N +1/+1-Marken.",
      "en": "As it enters, reveal cards from your hand sharing a creature type; it gets N +1/+1 counters per card."
    },
    "tip": null
  },
  {
    "de": "Verwesung",
    "en": "Decayed",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.147",
    "core": false,
    "desc": {
      "de": "Die Kreatur kann nicht blocken; greift sie an, wird sie am Ende des Kampfes geopfert.",
      "en": "The creature can’t block; when it attacks, sacrifice it at end of combat."
    },
    "tip": null
  },
  {
    "de": "Verzaubert",
    "en": "Enchant",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.5",
    "core": false,
    "desc": {
      "de": "Steht auf Auren und legt fest, woran sie angelegt werden dürfen, z. B. „Verzaubert Kreatur“.",
      "en": "Appears on Auras and defines what they can enchant, e.g. “Enchant creature”."
    },
    "tip": null
  },
  {
    "de": "Vollendet",
    "en": "Compleated",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.150",
    "core": false,
    "desc": {
      "de": "Zahlst du phyrexianisches Mana mit Lebenspunkten, kommt der Planeswalker mit zwei Loyalitätsmarken weniger pro Symbol ins Spiel.",
      "en": "If you paid life for Phyrexian mana, the planeswalker enters with two fewer loyalty counters per symbol."
    },
    "tip": null
  },
  {
    "de": "Vorherbestimmung",
    "en": "Foretell",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.143",
    "core": false,
    "desc": {
      "de": "Zahle in deinem Zug {2}, um die Karte verdeckt ins Exil zu legen; ab einem späteren Zug darfst du sie für die Vorherbestimmungskosten wirken.",
      "en": "During your turn pay {2} to exile it face down; on a later turn you may cast it for its foretell cost."
    },
    "tip": null
  },
  {
    "de": "Vorhersage",
    "en": "Forecast",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.57",
    "core": false,
    "desc": {
      "de": "In deinem Versorgungssegment kannst du die Karte aus der Hand vorzeigen und einmal ihre Fähigkeit nutzen.",
      "en": "During your upkeep you may reveal it from your hand to use its ability once."
    },
    "tip": null
  },
  {
    "de": "Wahnsinn",
    "en": "Madness",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.35",
    "core": false,
    "desc": {
      "de": "Wirfst du die Karte ab, kommt sie stattdessen ins Exil und du darfst sie sofort für die Wahnsinnskosten wirken.",
      "en": "If you discard it, exile it instead and you may cast it right away for its madness cost."
    },
    "tip": null
  },
  {
    "de": "Wallung",
    "en": "Ripple",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.60",
    "core": false,
    "desc": {
      "de": "Beim Wirken deckst du die obersten N Karten auf und darfst gleichnamige Karten kostenlos wirken.",
      "en": "When you cast it, reveal the top N cards and cast any with the same name for free."
    },
    "tip": null
  },
  {
    "de": "Wandelwicht",
    "en": "Changeling",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.73",
    "core": false,
    "desc": {
      "de": "Die Karte hat jeden Kreaturentyp – überall, auch außerhalb des Spiels.",
      "en": "The object is every creature type — everywhere, even outside the game."
    },
    "tip": null
  },
  {
    "de": "Warp",
    "en": "Warp",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.185",
    "core": false,
    "desc": {
      "de": "Wirke die Karte für die Warp-Kosten von der Hand; am Zugende kommt sie ins Exil und du darfst sie ab dem nächsten Zug normal wirken.",
      "en": "Cast it from your hand for its warp cost; at end of turn it’s exiled and you may cast it normally from a later turn."
    },
    "tip": null
  },
  {
    "de": "Weiterentwicklung",
    "en": "Evolve",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.100",
    "core": false,
    "desc": {
      "de": "Kommt eine deiner Kreaturen mit höherer Stärke oder Widerstandskraft ins Spiel, erhält diese Kreatur eine +1/+1-Marke.",
      "en": "Whenever a creature with greater power or toughness enters under your control, put a +1/+1 counter on this one."
    },
    "tip": null
  },
  {
    "de": "Zehren",
    "en": "Ingest",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.115",
    "core": false,
    "desc": {
      "de": "Fügt sie einem Spieler Kampfschaden zu, schickt dieser seine oberste Bibliothekskarte ins Exil.",
      "en": "Whenever it deals combat damage to a player, that player exiles the top card of their library."
    },
    "tip": null
  },
  {
    "de": "Zugabe",
    "en": "Encore",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.141",
    "core": false,
    "desc": {
      "de": "Schicke die Karte aus dem Friedhof ins Exil: Für jeden Gegner entsteht eine Kopie mit Eile, die ihn angreifen muss; am Zugende ins Exil.",
      "en": "Exile it from your graveyard: create a hasty copy for each opponent that must attack them; exile them at end of turn."
    },
    "tip": null
  },
  {
    "de": "Zurückverfolgen",
    "en": "Retrace",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.81",
    "core": false,
    "desc": {
      "de": "Du darfst die Karte aus dem Friedhof wirken, indem du zusätzlich eine Länderkarte abwirfst.",
      "en": "You may cast it from your graveyard by discarding a land card as an extra cost."
    },
    "tip": null
  },
  {
    "de": "Abstimmen",
    "en": "Vote",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.38",
    "core": false,
    "desc": {
      "de": "Alle Spieler stimmen für eine Option ab; das Ergebnis bestimmt den Effekt.",
      "en": "All players vote for an option; the result determines the effect."
    },
    "tip": null
  },
  {
    "de": "Abwerfen",
    "en": "Discard",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.9",
    "core": false,
    "desc": {
      "de": "Eine Karte aus der Hand auf den Friedhof legen. Normalerweise wählt der Abwerfende selbst, welche.",
      "en": "Move a card from your hand to your graveyard. Normally the discarding player chooses which card."
    },
    "tip": null
  },
  {
    "de": "Adaptieren",
    "en": "Adapt",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.46",
    "core": false,
    "desc": {
      "de": "„Adaptieren N“: Hat die bleibende Karte keine +1/+1-Marken, erhält sie N davon.",
      "en": "“Adapt N”: if it has no +1/+1 counters, put N on it."
    },
    "tip": null
  },
  {
    "de": "Aktivieren",
    "en": "Activate",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.2",
    "core": false,
    "desc": {
      "de": "Eine aktivierte Fähigkeit auf den Stapel legen und ihre Kosten bezahlen, damit sie später verrechnet wird.",
      "en": "Put an activated ability onto the stack and pay its costs so it will resolve later."
    },
    "tip": null
  },
  {
    "de": "Anlegen",
    "en": "Attach",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.3",
    "core": false,
    "desc": {
      "de": "Eine Aura, Ausrüstung oder Befestigung von ihrem bisherigen Platz an ein Objekt oder einen Spieler legen.",
      "en": "Move an Aura, Equipment or Fortification from where it is onto an object or player."
    },
    "tip": null
  },
  {
    "de": "Assimilieren",
    "en": "Assimilate",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.72",
    "core": false,
    "desc": {
      "de": "Übernimm die Kontrolle über eine bleibende Karte, lege eine +1/+1-Marke darauf; sie wird eine Borg-Artefaktkreatur.",
      "en": "Gain control of a permanent and put a +1/+1 counter on it; it becomes a Borg artifact creature."
    },
    "tip": null
  },
  {
    "de": "Aufmarsch",
    "en": "Amass",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.47",
    "core": false,
    "desc": {
      "de": "Hast du keine Armee, erzeuge einen 0/0-Armee-Spielstein. Lege dann N +1/+1-Marken auf eine Armee, die du kontrollierst.",
      "en": "If you control no Army, create a 0/0 Army token. Then put N +1/+1 counters on an Army you control."
    },
    "tip": null
  },
  {
    "de": "Austauschen",
    "en": "Exchange",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.12",
    "core": false,
    "desc": {
      "de": "Etwas tauschen, z. B. Lebenspunkte oder die Kontrolle über zwei bleibende Karten. Geht der Tausch nicht vollständig, passiert gar nichts.",
      "en": "Swap something, e.g. life totals or control of two permanents. If the full exchange can’t happen, nothing happens."
    },
    "tip": null
  },
  {
    "de": "Beistand",
    "en": "Support",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.41",
    "core": false,
    "desc": {
      "de": "„Beistand N“: Lege je eine +1/+1-Marke auf bis zu N andere Kreaturen deiner Wahl.",
      "en": "“Support N”: put a +1/+1 counter on each of up to N other target creatures."
    },
    "tip": null
  },
  {
    "de": "Bevölkern",
    "en": "Populate",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.36",
    "core": false,
    "desc": {
      "de": "Bestimme einen Kreaturenspielstein, den du kontrollierst, und erzeuge eine Kopie davon.",
      "en": "Choose a creature token you control and create a token that’s a copy of it."
    },
    "tip": null
  },
  {
    "de": "Beweissicherung",
    "en": "Collect Evidence",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.59",
    "core": false,
    "desc": {
      "de": "Schicke Karten mit zusammen mindestens Manawert N aus deinem Friedhof ins Exil.",
      "en": "Exile cards with total mana value N or more from your graveyard."
    },
    "tip": null
  },
  {
    "de": "Der Ring führt dich in Versuchung",
    "en": "The Ring Tempts You",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.54",
    "core": false,
    "desc": {
      "de": "Wähle eine Kreatur als Ringträger. Jede Versuchung schaltet eine weitere Ring-Fähigkeit frei.",
      "en": "Choose a creature as your Ring-bearer. Each temptation unlocks another Ring ability."
    },
    "tip": null
  },
  {
    "de": "Durchsuchen",
    "en": "Search",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.23",
    "core": false,
    "desc": {
      "de": "Alle Karten einer Zone (auch einer verdeckten) ansehen und eine passende Karte heraussuchen.",
      "en": "Look at all cards in a zone (even a hidden one) and find a matching card."
    },
    "tip": null
  },
  {
    "de": "Eine Attraktion eröffnen",
    "en": "Open an Attraction",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.51",
    "core": false,
    "desc": {
      "de": "Un-Set-Mechanik: eine Attraktion aus dem Attraktionsdeck ins Spiel bringen.",
      "en": "Un-set mechanic: put an Attraction from your Attraction deck onto the battlefield."
    },
    "tip": null
  },
  {
    "de": "Entdeckung",
    "en": "Discover",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.57",
    "core": false,
    "desc": {
      "de": "Schicke Karten von oben ins Exil, bis eine Nicht-Land-Karte mit Manawert N oder weniger kommt; wirke sie kostenlos oder nimm sie auf die Hand.",
      "en": "Exile cards from the top until a nonland card with mana value N or less; cast it free or put it into your hand."
    },
    "tip": null
  },
  {
    "de": "Erblicken",
    "en": "Behold",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.4",
    "core": false,
    "desc": {
      "de": "„Erblicke ein [X]“: Zeige eine passende Karte aus deiner Hand vor oder bestimme eine passende bleibende Karte, die du kontrollierst.",
      "en": "“Behold a [quality]”: reveal such a card from your hand or choose such a permanent you control."
    },
    "tip": null
  },
  {
    "de": "Erschöpfen",
    "en": "Exert",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.43",
    "core": false,
    "desc": {
      "de": "Du entscheidest, dass die bleibende Karte in deinem nächsten Enttappsegment nicht enttappt, meist für einen Bonus.",
      "en": "You choose that the permanent won’t untap during your next untap step, usually for a bonus."
    },
    "tip": null
  },
  {
    "de": "Erzeugen",
    "en": "Create",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.7",
    "core": false,
    "desc": {
      "de": "Spielsteine mit den angegebenen Eigenschaften ins Spiel bringen.",
      "en": "Put tokens with the given characteristics onto the battlefield."
    },
    "tip": null
  },
  {
    "de": "Fallenlassen",
    "en": "Abandon",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.33",
    "core": false,
    "desc": {
      "de": "Nur in Archenemy: ein laufendes Schema aufgeben.",
      "en": "Archenemy only: abandon an ongoing scheme."
    },
    "tip": null
  },
  {
    "de": "Fäulnis",
    "en": "Blight",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.68",
    "core": false,
    "desc": {
      "de": "„Fäulnis N“: Lege N -1/-1-Marken auf eine Kreatur, die du kontrollierst.",
      "en": "“Blight N”: put N -1/-1 counters on a creature you control."
    },
    "tip": null
  },
  {
    "de": "Fehden",
    "en": "Clash",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.30",
    "core": false,
    "desc": {
      "de": "Jeder Beteiligte deckt seine oberste Karte auf; wer den höheren Manawert hat, gewinnt. Danach darf jeder seine Karte unter die Bibliothek legen.",
      "en": "Each involved player reveals their top card; the higher mana value wins. Each may then put their card on the bottom."
    },
    "tip": null
  },
  {
    "de": "Hamstern",
    "en": "Forage",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.61",
    "core": false,
    "desc": {
      "de": "Schicke drei Karten aus deinem Friedhof ins Exil oder opfere einen Nahrungs-Spielstein.",
      "en": "Exile three cards from your graveyard or sacrifice a Food."
    },
    "tip": null
  },
  {
    "de": "Heilen",
    "en": "Heal",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.69",
    "core": false,
    "desc": {
      "de": "Bereits zugefügten Schaden von einer bleibenden Karte entfernen.",
      "en": "Remove damage already marked on a permanent."
    },
    "tip": null
  },
  {
    "de": "Inhaftieren",
    "en": "Detain",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.35",
    "core": false,
    "desc": {
      "de": "Bis zum nächsten Zug dessen, der inhaftiert, kann die bleibende Karte weder angreifen noch blocken, und ihre aktivierten Fähigkeiten sind gesperrt.",
      "en": "Until your next turn, the permanent can’t attack or block and its activated abilities can’t be activated."
    },
    "tip": null
  },
  {
    "de": "Inkubieren",
    "en": "Incubate",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.53",
    "core": false,
    "desc": {
      "de": "Erzeuge einen Inkubator-Spielstein mit N +1/+1-Marken. Für {2} wird er zu einer phyrexianischen Artefaktkreatur.",
      "en": "Create an Incubator token with N +1/+1 counters. For {2} it becomes a Phyrexian artifact creature."
    },
    "tip": null
  },
  {
    "de": "Intrigieren",
    "en": "Connive",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.50",
    "core": false,
    "desc": {
      "de": "Ziehe eine Karte und wirf dann eine ab. War es keine Länderkarte, erhält die intrigierende bleibende Karte eine +1/+1-Marke.",
      "en": "Draw a card, then discard a card. If it was a nonland card, put a +1/+1 counter on the conniving permanent."
    },
    "tip": null
  },
  {
    "de": "Jace-Ermächtigung",
    "en": "Empower Jace",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.71",
    "core": false,
    "desc": {
      "de": "Erzeuge einen Jace-Planeswalker-Spielstein (falls nötig) und lege N Loyalitätsmarken auf ihn.",
      "en": "Create a Jace planeswalker token if needed and put N loyalty counters on it."
    },
    "tip": null
  },
  {
    "de": "Konvertieren",
    "en": "Convert",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.28",
    "core": false,
    "desc": {
      "de": "Wie Transformieren: eine bleibende Karte auf ihre andere Seite drehen (Transformers-Karten).",
      "en": "Like transforming: turn a permanent to its other face (Transformers cards)."
    },
    "tip": null
  },
  {
    "de": "Kräftigung",
    "en": "Bolster",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.39",
    "core": false,
    "desc": {
      "de": "„Kräftigung N“: Lege N +1/+1-Marken auf deine Kreatur mit der geringsten Widerstandskraft.",
      "en": "“Bolster N”: put N +1/+1 counters on your creature with the least toughness."
    },
    "tip": null
  },
  {
    "de": "Lerne eine Lektion",
    "en": "Learn",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.48",
    "core": false,
    "desc": {
      "de": "Du darfst eine Karte abwerfen und ziehen oder eine Lektion von außerhalb des Spiels auf die Hand nehmen.",
      "en": "You may discard a card to draw one, or put a Lesson card from outside the game into your hand."
    },
    "tip": null
  },
  {
    "de": "Manifestiere das Grauen",
    "en": "Manifest Dread",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.62",
    "core": false,
    "desc": {
      "de": "Sieh dir die obersten zwei Karten an, manifestiere eine davon und lege die andere auf den Friedhof.",
      "en": "Look at the top two cards, manifest one and put the other into your graveyard."
    },
    "tip": null
  },
  {
    "de": "Manifestieren",
    "en": "Manifest",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.40",
    "core": false,
    "desc": {
      "de": "Lege eine Karte verdeckt als 2/2-Kreatur ohne Namen und Text ins Spiel. Ist es eine Kreaturenkarte, darfst du sie für ihre Manakosten aufdecken.",
      "en": "Put a card onto the battlefield face down as a nameless, textless 2/2 creature. If it’s a creature card, you may turn it up for its mana cost."
    },
    "tip": null
  },
  {
    "de": "Mischen",
    "en": "Shuffle",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.24",
    "core": false,
    "desc": {
      "de": "Eine Bibliothek oder einen verdeckten Stapel zufällig anordnen.",
      "en": "Randomize a library or face-down pile."
    },
    "tip": null
  },
  {
    "de": "Monstrum",
    "en": "Monstrosity",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.37",
    "core": false,
    "desc": {
      "de": "„Monstrum N“: Ist die bleibende Karte noch nicht monströs, erhält sie N +1/+1-Marken und wird monströs.",
      "en": "“Monstrosity N”: if it isn’t monstrous yet, put N +1/+1 counters on it and it becomes monstrous."
    },
    "tip": null
  },
  {
    "de": "Neutralisieren",
    "en": "Counter",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.6",
    "core": false,
    "desc": {
      "de": "Einen Zauberspruch oder eine Fähigkeit vom Stapel entfernen, ohne dass etwas passiert. Ein neutralisierter Zauber kommt auf den Friedhof.",
      "en": "Remove a spell or ability from the stack so none of its effects happen. A countered spell goes to the graveyard."
    },
    "tip": null
  },
  {
    "de": "Nutzbar machen",
    "en": "Harness",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.64",
    "core": false,
    "desc": {
      "de": "Die bleibende Karte wird „nutzbar gemacht“ – eine Markierung, die ∞-Fähigkeiten freischaltet.",
      "en": "The permanent becomes harnessed — a marker that unlocks ∞ abilities."
    },
    "tip": null
  },
  {
    "de": "Offen vorzeigen",
    "en": "Reveal",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.20",
    "core": false,
    "desc": {
      "de": "Eine Karte allen Spielern zeigen, solange es für den Effekt nötig ist.",
      "en": "Show a card to all players for as long as the effect needs it."
    },
    "tip": null
  },
  {
    "de": "Reise durch die Zeit",
    "en": "Time Travel",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.56",
    "core": false,
    "desc": {
      "de": "Für beliebig viele deiner Objekte mit Zeitmarken (im Spiel oder ausgesetzt im Exil) je eine Zeitmarke hinzufügen oder entfernen.",
      "en": "For any number of your objects with time counters (on the battlefield or suspended in exile), add or remove one time counter each."
    },
    "tip": null
  },
  {
    "de": "Rekrutieren",
    "en": "Recruit",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.70",
    "core": false,
    "desc": {
      "de": "Ziehe eine Karte, wirf eine ab. War es keine Länderkarte, erzeuge einen 1/1 weißen Mensch-Soldaten.",
      "en": "Draw a card, then discard a card. If it was a nonland card, create a 1/1 white Human Soldier."
    },
    "tip": null
  },
  {
    "de": "Schicksal besiegeln",
    "en": "Fateseal",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.29",
    "core": false,
    "desc": {
      "de": "Sieh dir die obersten N Karten der Bibliothek eines Gegners an und lege beliebig viele davon unter, den Rest in beliebiger Reihenfolge oben.",
      "en": "Look at the top N cards of an opponent’s library and put any number on the bottom, the rest back on top in any order."
    },
    "tip": null
  },
  {
    "de": "Schmieden",
    "en": "Set in Motion",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.32",
    "core": false,
    "desc": {
      "de": "Nur in Archenemy: eine Schemakarte in Gang setzen.",
      "en": "Archenemy only: set a scheme card in motion."
    },
    "tip": null
  },
  {
    "de": "Spielen",
    "en": "Play",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.18",
    "core": false,
    "desc": {
      "de": "Ein Land spielen (1 pro Zug in deiner Hauptphase bei leerem Stapel) oder einen Zauberspruch wirken.",
      "en": "Play a land (one per turn, your main phase, empty stack) or cast a spell."
    },
    "tip": null
  },
  {
    "de": "Tappen und Enttappen",
    "en": "Tap and Untap",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.26",
    "core": false,
    "desc": {
      "de": "Tappen: eine bleibende Karte quer drehen. Enttappen: sie wieder senkrecht stellen.",
      "en": "Tap: turn a permanent sideways. Untap: turn it upright again."
    },
    "tip": null
  },
  {
    "de": "Tarnen",
    "en": "Cloak",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.58",
    "core": false,
    "desc": {
      "de": "Wie Manifestieren, aber die verdeckte 2/2-Kreatur hat zusätzlich Abwehr {2}.",
      "en": "Like manifest, but the face-down 2/2 also has ward {2}."
    },
    "tip": null
  },
  {
    "de": "Transformieren",
    "en": "Transform",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.27",
    "core": false,
    "desc": {
      "de": "Eine doppelseitige bleibende Karte umdrehen, sodass ihre andere Seite oben liegt.",
      "en": "Turn a double-faced permanent over so its other face is up."
    },
    "tip": null
  },
  {
    "de": "Überdauern",
    "en": "Endure",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.63",
    "core": false,
    "desc": {
      "de": "„Überdauern N“: Lege N +1/+1-Marken auf die bleibende Karte oder erzeuge stattdessen einen weißen N/N-Geist.",
      "en": "“Endure N”: put N +1/+1 counters on the permanent or create an N/N white Spirit token instead."
    },
    "tip": null
  },
  {
    "de": "Verdächtigen",
    "en": "Suspect",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.60",
    "core": false,
    "desc": {
      "de": "Die Kreatur wird verdächtig: Sie hat Bedrohlich und kann nicht blocken, bis sie das Spiel verlässt.",
      "en": "The creature becomes suspected: it has menace and can’t block until it leaves the battlefield."
    },
    "tip": null
  },
  {
    "de": "Verdoppeln",
    "en": "Double",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.10",
    "core": false,
    "desc": {
      "de": "Stärke/Widerstandskraft, Lebenspunkte, Marken oder Mana verdoppeln. Bei Stärke entsteht ein Bonus in Höhe des aktuellen Werts.",
      "en": "Double power/toughness, life, counters or mana. For power this adds a bonus equal to the current value."
    },
    "tip": null
  },
  {
    "de": "Verdreifachen",
    "en": "Triple",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.11",
    "core": false,
    "desc": {
      "de": "Wie Verdoppeln, nur dass der Wert verdreifacht wird.",
      "en": "Like doubling, but the value is tripled."
    },
    "tip": null
  },
  {
    "de": "Verschmelzen",
    "en": "Meld",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.42",
    "core": false,
    "desc": {
      "de": "Zwei zusammengehörige Karten mit ihren Rückseiten nach oben kombiniert ins Spiel bringen – sie bilden ein großes Objekt.",
      "en": "Put the two cards of a meld pair onto the battlefield back face up and combined — they form one big object."
    },
    "tip": null
  },
  {
    "de": "Vor einem schrecklichen Dilemma stehen",
    "en": "Face a Villainous Choice",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.55",
    "core": false,
    "desc": {
      "de": "Der Spieler wählt eine von zwei (meist unangenehmen) Optionen, die dann vollständig ausgeführt wird.",
      "en": "The player chooses one of two (usually unpleasant) options, which is then carried out in full."
    },
    "tip": null
  },
  {
    "de": "Wage dich ins Gewölbe",
    "en": "Venture into the Dungeon",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.49",
    "core": false,
    "desc": {
      "de": "Bewege deinen Marker in einem Gewölbe einen Raum weiter (oder beginne ein Gewölbe); der Raum löst einen Effekt aus.",
      "en": "Move your marker one room further in a dungeon (or start one); each room triggers an effect."
    },
    "tip": null
  },
  {
    "de": "Weltenwandern",
    "en": "Planeswalk",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.31",
    "core": false,
    "desc": {
      "de": "Nur in Planechase: zur nächsten Ebene wechseln.",
      "en": "Planechase only: move to the next plane."
    },
    "tip": null
  },
  {
    "de": "Wirken",
    "en": "Cast",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.5",
    "core": false,
    "desc": {
      "de": "Einen Zauberspruch aus seiner Zone (meist der Hand) auf den Stapel legen und seine Kosten bezahlen.",
      "en": "Take a spell from its zone (usually your hand), put it on the stack and pay its costs."
    },
    "tip": null
  },
  {
    "de": "Würfele um deine Attraktionen zu besuchen",
    "en": "Roll to Visit Your Attractions",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.52",
    "core": false,
    "desc": {
      "de": "Un-Set-Mechanik: Wirf einen sechsseitigen Würfel; Attraktionen mit leuchtender Zahl werden „besucht“.",
      "en": "Un-set mechanic: roll a six-sided die; Attractions with that number lit up are “visited”."
    },
    "tip": null
  },
  {
    "de": "Zerstören",
    "en": "Destroy",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.8",
    "core": false,
    "desc": {
      "de": "Eine bleibende Karte vom Spielfeld auf den Friedhof ihres Besitzers legen – nur durch das Wort „zerstöre“ oder tödlichen Schaden.",
      "en": "Move a permanent from the battlefield to its owner’s graveyard — only via the word “destroy” or lethal damage."
    },
    "tip": null
  },
  {
    "de": "Zusammenbauen",
    "en": "Assemble",
    "alias": [],
    "type": "action",
    "cat": "reg-actions",
    "rule": "701.45",
    "core": false,
    "desc": {
      "de": "Un-Set-Mechanik: Contraptions ins Spiel bringen.",
      "en": "Un-set mechanic: puts Contraptions onto the battlefield."
    },
    "tip": null
  },
  {
    "de": "Abgehauen",
    "en": "Disappear",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Bonus, wenn in diesem Zug eine bleibende Karte unter deiner Kontrolle das Spiel verlassen hat.",
      "en": "Bonus if a permanent left the battlefield under your control this turn."
    },
    "tip": null
  },
  {
    "de": "Abstieg 4",
    "en": "Descend 4",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Bonus, wenn vier oder mehr bleibende Karten (Karten von bleibenden Typen) in deinem Friedhof liegen.",
      "en": "Bonus if there are four or more permanent cards in your graveyard."
    },
    "tip": null
  },
  {
    "de": "Abstieg 8",
    "en": "Descend 8",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Bonus, wenn acht oder mehr bleibende Karten in deinem Friedhof liegen.",
      "en": "Bonus if there are eight or more permanent cards in your graveyard."
    },
    "tip": null
  },
  {
    "de": "Adamant",
    "en": "Adamant",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Bonus, wenn mindestens drei Mana einer einzigen Farbe für den Zauber ausgegeben wurden.",
      "en": "Bonus if at least three mana of one color was spent to cast the spell."
    },
    "tip": null
  },
  {
    "de": "Addendum",
    "en": "Addendum",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Bonus, wenn du den Spontanzauber in deiner Hauptphase wirkst.",
      "en": "Bonus if you cast the instant during your main phase."
    },
    "tip": null
  },
  {
    "de": "Allianz",
    "en": "Alliance",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Löst aus, wann immer eine andere Kreatur unter deiner Kontrolle ins Spiel kommt.",
      "en": "Triggers whenever another creature enters under your control."
    },
    "tip": null
  },
  {
    "de": "An die Front",
    "en": "Battlefront",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Angriffsauslöser, der mit der Zahl der Gegner wächst, die du in diesem Zug angegriffen hast.",
      "en": "Attack trigger that scales with the number of opponents you attacked this turn."
    },
    "tip": null
  },
  {
    "de": "Auf der Suche",
    "en": "Seek out",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Löst aus, wenn du deine zweite Karte in einem Zug ziehst.",
      "en": "Triggers whenever you draw your second card each turn."
    },
    "tip": null
  },
  {
    "de": "Ausstrahlung",
    "en": "Radiance",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Der Effekt trifft das Ziel und alle bleibenden Karten, die eine Farbe mit ihm teilen.",
      "en": "The effect hits the target and every permanent that shares a color with it."
    },
    "tip": null
  },
  {
    "de": "Bataillon",
    "en": "Battalion",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Löst aus, wenn diese Kreatur und mindestens zwei weitere angreifen.",
      "en": "Triggers whenever this and at least two other creatures attack."
    },
    "tip": null
  },
  {
    "de": "Blutrausch",
    "en": "Bloodrush",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Wirf die Karte aus der Hand ab: Eine angreifende Kreatur erhält ihre Stärke, Widerstandskraft und Fähigkeiten bis Zugende.",
      "en": "Discard it from your hand: an attacking creature gets its power, toughness and abilities until end of turn."
    },
    "tip": null
  },
  {
    "de": "Blutzoll",
    "en": "Channel",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Wirf die Karte aus der Hand ab und zahle die Kosten für einen Sofort-Effekt.",
      "en": "Discard the card from your hand and pay the cost for an instant effect."
    },
    "tip": null
  },
  {
    "de": "Bodenloser Abstieg",
    "en": "Fathomless descent",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Skaliert mit der Anzahl bleibender Karten in deinem Friedhof.",
      "en": "Scales with the number of permanent cards in your graveyard."
    },
    "tip": null
  },
  {
    "de": "Delirium",
    "en": "Delirium",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Bonus, wenn in deinem Friedhof vier oder mehr Kartentypen liegen.",
      "en": "Bonus if there are four or more card types among cards in your graveyard."
    },
    "tip": null
  },
  {
    "de": "Dilemma des Konzils",
    "en": "Council’s dilemma",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Alle Spieler stimmen ab; jede Stimme für eine Option löst deren Effekt aus.",
      "en": "All players vote; each vote for an option produces its effect."
    },
    "tip": null
  },
  {
    "de": "Domäne",
    "en": "Domain",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Zählt die Standardlandtypen unter den Ländern, die du kontrollierst (bis zu 5).",
      "en": "Counts basic land types among lands you control (up to 5)."
    },
    "tip": null
  },
  {
    "de": "Einprägen",
    "en": "Imprint",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Die Karte schickt eine andere Karte ins Exil und bezieht sich später auf sie.",
      "en": "The card exiles another card and later refers to it."
    },
    "tip": null
  },
  {
    "de": "Eminenz",
    "en": "Eminence",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Wirkt, solange dein Kommandeur in der Kommandozone oder im Spiel ist.",
      "en": "Works while your commander is in the command zone or on the battlefield."
    },
    "tip": null
  },
  {
    "de": "Erhabenheit",
    "en": "Grandeur",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Wirf eine andere Karte mit demselben Namen ab: Effekt.",
      "en": "Discard another card with the same name: effect."
    },
    "tip": null
  },
  {
    "de": "Erneuerung",
    "en": "Renew",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Schicke die Karte aus deinem Friedhof ins Exil und zahle die Kosten: Effekt (meist nur zu Hexerei-Zeiten).",
      "en": "Exile the card from your graveyard and pay the cost: effect (usually sorcery speed)."
    },
    "tip": null
  },
  {
    "de": "Erzürnen",
    "en": "Enrage",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Löst aus, wann immer dieser Kreatur Schaden zugefügt wird.",
      "en": "Triggers whenever this creature is dealt damage."
    },
    "tip": null
  },
  {
    "de": "Farbenspiel",
    "en": "Vivid",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Skaliert mit der Zahl der Farben unter deinen bleibenden Karten.",
      "en": "Scales with the number of colors among permanents you control."
    },
    "tip": null
  },
  {
    "de": "Farbwert",
    "en": "Chroma",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Zählt farbige Manasymbole, meist in Manakosten deiner Karten.",
      "en": "Counts colored mana symbols, usually in the mana costs of your cards."
    },
    "tip": null
  },
  {
    "de": "Feier",
    "en": "Celebration",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Bonus, wenn in diesem Zug zwei oder mehr Nichtland-Karten unter deiner Kontrolle ins Spiel kamen.",
      "en": "Bonus if two or more nonland permanents entered under your control this turn."
    },
    "tip": null
  },
  {
    "de": "Föderation",
    "en": "Federation",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Skaliert mit der Zahl verschiedener Kreaturentypen unter deinen Nicht-Borg-Kreaturen.",
      "en": "Scales with the number of creature types among your non-Borg creatures."
    },
    "tip": null
  },
  {
    "de": "Fremde neue Welten",
    "en": "Strange new worlds",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Skaliert mit der Zahl unterschiedlich benannter Länder, die du kontrollierst.",
      "en": "Scales with the number of differently named lands you control."
    },
    "tip": null
  },
  {
    "de": "Geheimes Konzil",
    "en": "Secret council",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Alle Spieler stimmen geheim ab und decken ihre Stimmen gleichzeitig auf.",
      "en": "All players vote secretly and reveal their votes at the same time."
    },
    "tip": null
  },
  {
    "de": "Gewaltig",
    "en": "Formidable",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Bonus, wenn deine Kreaturen zusammen Stärke 8 oder mehr haben.",
      "en": "Bonus if creatures you control have total power 8 or greater."
    },
    "tip": null
  },
  {
    "de": "Grenzwert",
    "en": "Threshold",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Bonus, wenn sieben oder mehr Karten in deinem Friedhof liegen.",
      "en": "Bonus if seven or more cards are in your graveyard."
    },
    "tip": null
  },
  {
    "de": "Heroisch",
    "en": "Heroic",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Löst aus, wenn du einen Zauber wirkst, der diese Kreatur als Ziel hat.",
      "en": "Triggers whenever you cast a spell that targets this creature."
    },
    "tip": null
  },
  {
    "de": "Hexenzirkel",
    "en": "Coven",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Bonus, wenn du drei oder mehr Kreaturen mit unterschiedlicher Stärke kontrollierst.",
      "en": "Bonus if you control three or more creatures with different powers."
    },
    "tip": null
  },
  {
    "de": "Infusion",
    "en": "Infusion",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Bonus, wenn du in diesem Zug Lebenspunkte dazugewonnen hast.",
      "en": "Bonus if you gained life this turn."
    },
    "tip": null
  },
  {
    "de": "Inspiriert",
    "en": "Inspired",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Löst aus, wann immer diese Kreatur enttappt wird.",
      "en": "Triggers whenever this creature becomes untapped."
    },
    "tip": null
  },
  {
    "de": "Konstellation",
    "en": "Constellation",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Löst aus, wann immer eine Verzauberung unter deiner Kontrolle ins Spiel kommt.",
      "en": "Triggers whenever an enchantment enters under your control."
    },
    "tip": null
  },
  {
    "de": "Konvergenz",
    "en": "Converge",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Wirkt stärker für jede Farbe des Manas, das für den Zauber ausgegeben wurde.",
      "en": "Gets stronger for each color of mana spent to cast the spell."
    },
    "tip": null
  },
  {
    "de": "Leere",
    "en": "Void",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Bonus, wenn in diesem Zug eine Nichtland-Karte das Spiel verlassen hat oder ein Zauber per Warp gewirkt wurde.",
      "en": "Bonus if a nonland permanent left the battlefield this turn or a spell was warped this turn."
    },
    "tip": null
  },
  {
    "de": "Leutnant",
    "en": "Lieutenant",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Bonus, solange du deinen Kommandeur kontrollierst.",
      "en": "Bonus as long as you control your commander."
    },
    "tip": null
  },
  {
    "de": "Magiefertigkeit",
    "en": "Magecraft",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Löst aus, wenn du einen Spontanzauber oder eine Hexerei wirkst oder kopierst.",
      "en": "Triggers whenever you cast or copy an instant or sorcery."
    },
    "tip": null
  },
  {
    "de": "Metallkunst",
    "en": "Metalcraft",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Bonus, wenn du drei oder mehr Artefakte kontrollierst.",
      "en": "Bonus if you control three or more artifacts."
    },
    "tip": null
  },
  {
    "de": "Mitstreiter",
    "en": "Cohort",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "{T} und tappe einen ungetappten Verbündeten (Ally): Effekt.",
      "en": "{T}, tap an untapped Ally you control: effect."
    },
    "tip": null
  },
  {
    "de": "Morbide",
    "en": "Morbid",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Bonus, wenn in diesem Zug eine Kreatur gestorben ist.",
      "en": "Bonus if a creature died this turn."
    },
    "tip": null
  },
  {
    "de": "Opus",
    "en": "Opus",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Löst aus, wenn du einen Spontanzauber oder eine Hexerei wirkst; stärker, wenn fünf oder mehr Mana dafür ausgegeben wurden.",
      "en": "Triggers whenever you cast an instant or sorcery; stronger if five or more mana was spent."
    },
    "tip": null
  },
  {
    "de": "Paradoxon",
    "en": "Paradox",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Löst aus, wenn du einen Zauber von irgendwo anders als deiner Hand wirkst.",
      "en": "Triggers whenever you cast a spell from anywhere other than your hand."
    },
    "tip": null
  },
  {
    "de": "Rebellion",
    "en": "Revolt",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Bonus, wenn in diesem Zug eine bleibende Karte, die du kontrolliert hast, das Spiel verlassen hat.",
      "en": "Bonus if a permanent you controlled left the battlefield this turn."
    },
    "tip": null
  },
  {
    "de": "Regelbrecher",
    "en": "Rulebreaker",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Kommandeur-Fähigkeit, die eine Deckbauregel lockert, z. B. Karten außerhalb der Farbidentität erlaubt.",
      "en": "Commander ability that loosens a deckbuilding rule, e.g. allowing cards outside the color identity."
    },
    "tip": null
  },
  {
    "de": "Rudeltaktik",
    "en": "Pack tactics",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Greift die Kreatur an, gibt es einen Bonus, wenn deine Angreifer zusammen Stärke 6 oder mehr haben.",
      "en": "When it attacks, bonus if you attacked with creatures with total power 6 or greater."
    },
    "tip": null
  },
  {
    "de": "Schicksalsstunde",
    "en": "Fateful hour",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Bonus, wenn du 5 oder weniger Lebenspunkte hast.",
      "en": "Bonus if you have 5 or less life."
    },
    "tip": null
  },
  {
    "de": "Schlagfertig",
    "en": "Repartee",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Löst aus, wenn du einen Spontanzauber oder eine Hexerei wirkst, die eine Kreatur als Ziel hat.",
      "en": "Triggers whenever you cast an instant or sorcery that targets a creature."
    },
    "tip": null
  },
  {
    "de": "Streben",
    "en": "Strive",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Der Zauber kostet für jedes Ziel nach dem ersten zusätzlich.",
      "en": "The spell costs more for each target beyond the first."
    },
    "tip": null
  },
  {
    "de": "Tapfer",
    "en": "Valiant",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Löst aus, wenn die Kreatur zum ersten Mal in einem Zug Ziel eines deiner Zauber oder Fähigkeiten wird.",
      "en": "Triggers the first time each turn the creature becomes the target of a spell or ability you control."
    },
    "tip": null
  },
  {
    "de": "Totenwelt",
    "en": "Undergrowth",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Skaliert mit der Anzahl der Kreaturenkarten in deinem Friedhof.",
      "en": "Scales with the number of creature cards in your graveyard."
    },
    "tip": null
  },
  {
    "de": "Überfall",
    "en": "Raid",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Bonus, wenn du in diesem Zug angegriffen hast.",
      "en": "Bonus if you attacked this turn."
    },
    "tip": null
  },
  {
    "de": "Überlebenskunst",
    "en": "Survival",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Zu Beginn deiner zweiten Hauptphase: Bonus, wenn diese Kreatur getappt ist.",
      "en": "At the beginning of your second main phase: bonus if this creature is tapped."
    },
    "tip": null
  },
  {
    "de": "Unheimlich",
    "en": "Eerie",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Löst aus, wenn eine Verzauberung unter deiner Kontrolle ins Spiel kommt und wenn du einen Raum vollständig freischaltest.",
      "en": "Triggers whenever an enchantment enters under your control and whenever you fully unlock a Room."
    },
    "tip": null
  },
  {
    "de": "Verhandlungen",
    "en": "Parley",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Jeder Spieler deckt seine oberste Karte auf; der Effekt zählt die aufgedeckten Nichtland-Karten.",
      "en": "Each player reveals their top card; the effect counts nonland cards revealed."
    },
    "tip": null
  },
  {
    "de": "Verlockendes Angebot",
    "en": "Tempting offer",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Jeder Gegner darf den Effekt ebenfalls erhalten; für jeden, der zusagt, bekommst du ihn noch einmal.",
      "en": "Each opponent may get the effect too; you get it again for each one who does."
    },
    "tip": null
  },
  {
    "de": "Versessenheit",
    "en": "Hellbent",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Bonus, wenn du keine Karten auf der Hand hast.",
      "en": "Bonus if you have no cards in hand."
    },
    "tip": null
  },
  {
    "de": "Verwandtschaft",
    "en": "Kinship",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Sieh dir zu Beginn deiner Versorgung die oberste Karte an; teilt sie einen Kreaturentyp, darfst du sie für einen Effekt vorzeigen.",
      "en": "At your upkeep look at the top card; if it shares a creature type, you may reveal it for an effect."
    },
    "tip": null
  },
  {
    "de": "Wegfegen",
    "en": "Sweep",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Schicke beliebig viele Länder eines Standardlandtyps auf die Hand; der Effekt wächst pro Land.",
      "en": "Return any number of lands of a basic land type to hand; the effect grows per land."
    },
    "tip": null
  },
  {
    "de": "Wildheit",
    "en": "Ferocious",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Bonus, wenn du eine Kreatur mit Stärke 4 oder mehr kontrollierst.",
      "en": "Bonus if you control a creature with power 4 or greater."
    },
    "tip": null
  },
  {
    "de": "Wille des Rates",
    "en": "Will of the council",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Alle Spieler stimmen ab; die Option mit den meisten Stimmen tritt ein.",
      "en": "All players vote; the option with the most votes happens."
    },
    "tip": null
  },
  {
    "de": "Zaubergestöber",
    "en": "Flurry",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Löst aus, wenn du deinen zweiten Zauber in einem Zug wirkst.",
      "en": "Triggers whenever you cast your second spell each turn."
    },
    "tip": null
  },
  {
    "de": "Zauberkunst",
    "en": "Spell mastery",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Bonus, wenn zwei oder mehr Spontanzauber und/oder Hexereien in deinem Friedhof liegen.",
      "en": "Bonus if there are two or more instant and/or sorcery cards in your graveyard."
    },
    "tip": null
  },
  {
    "de": "Zusammenarbeiten",
    "en": "Join forces",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Jeder Spieler darf beliebig viel Mana beisteuern; der Effekt wächst mit dem gesamten Mana.",
      "en": "Each player may pay any amount of mana; the effect grows with the total."
    },
    "tip": null
  },
  {
    "de": "Zusammenkunft",
    "en": "Rally",
    "alias": [],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Löst aus, wenn diese oder eine andere Verbündeten-Kreatur (Ally) unter deiner Kontrolle ins Spiel kommt.",
      "en": "Triggers whenever this or another Ally enters under your control."
    },
    "tip": null
  },
  {
    "de": "Anekdotenelement",
    "en": "Flavor word",
    "alias": [
      "Flavor-Wort",
      "Flavorwort",
      "Flavor word"
    ],
    "type": "term",
    "cat": "reg-flavor",
    "rule": "207.2d",
    "core": false,
    "desc": {
      "de": "Kursives Wort vor einer Fähigkeit, das sie nur stimmungsvoll benennt – ohne Regelbedeutung und ohne Eintrag im Regelwerk. Anders als Fähigkeitswörter steht es meist nur auf einer einzigen Karte.",
      "en": "An italic word before an ability that only names it for flavor — no rules meaning and not listed in the rules. Unlike ability words, it usually appears on a single card."
    },
    "tip": null
  },
  {
    "de": "Meister-Ruf",
    "en": "Grand Summon",
    "alias": [
      "Grand Summon"
    ],
    "type": "term",
    "cat": "reg-flavor",
    "rule": "207.2d",
    "core": false,
    "desc": {
      "de": "Anekdotenelement auf „Yuna, Hohes Medium“ (Final Fantasy Commander): {T}: Erzeuge ein Mana beliebiger Farbe. Die nächste Kreatur, die du in diesem Zug wirkst, kommt mit zwei zusätzlichen +1/+1-Marken ins Spiel.",
      "en": "Flavor word on “Yuna, Grand Summoner” (Final Fantasy Commander): {T}: Add one mana of any color. The next creature spell you cast this turn enters with two additional +1/+1 counters."
    },
    "tip": null,
    "scry": "keyword:\"grand summon\""
  },
  {
    "de": "Verdorben",
    "en": "Corrupted",
    "alias": [
      "Corrupted"
    ],
    "type": "abilityword",
    "cat": "reg-abilitywords",
    "rule": "207.2c",
    "core": false,
    "desc": {
      "de": "Bonus, solange ein Gegner (oder der betroffene Spieler) drei oder mehr Giftmarken hat. Steht auf Karten aus „Phyrexia: Alles wird eins“, fehlt aber in der Liste der Regel 207.2c.",
      "en": "Bonus as long as an opponent (or the affected player) has three or more poison counters. Printed in “Phyrexia: All Will Be One”, but missing from the list in rule 207.2c."
    },
    "tip": null,
    "inCR": false
  },
  {
    "de": "Megamorph",
    "en": "Megamorph",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.37b",
    "core": false,
    "desc": {
      "de": "Variante von Morph: Wird die verdeckte Kreatur für ihre Megamorph-Kosten aufgedeckt, erhält sie zusätzlich eine +1/+1-Marke.",
      "en": "Morph variant: when the face-down creature is turned face up for its megamorph cost, it also gets a +1/+1 counter."
    },
    "tip": null,
    "scry": "keyword:\"megamorph\""
  },
  {
    "de": "Multibonus",
    "en": "Multikicker",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.33c",
    "core": false,
    "desc": {
      "de": "Variante von Bonus: Die Zusatzkosten dürfen beliebig oft bezahlt werden; der Effekt wächst mit jeder Zahlung.",
      "en": "Kicker variant: the extra cost can be paid any number of times; the effect grows with each payment."
    },
    "tip": null,
    "scry": "keyword:\"multikicker\""
  },
  {
    "de": "Kommandeur-Ninjutsu",
    "en": "Commander Ninjutsu",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.49d",
    "core": false,
    "desc": {
      "de": "Wie Ninjutsu, funktioniert aber auch aus der Kommandozone: Tausche einen ungeblockten Angreifer gegen deinen Kommandeur – ohne Kommandeursteuer.",
      "en": "Like ninjutsu, but also works from the command zone: swap an unblocked attacker for your commander — without commander tax."
    },
    "tip": null,
    "scry": "keyword:\"commander ninjutsu\""
  },
  {
    "de": "Partner mit [Name]",
    "en": "Partner with [name]",
    "alias": [
      "Partner with",
      "Partner mit"
    ],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.124j",
    "core": false,
    "desc": {
      "de": "Zwei bestimmte legendäre Karten dürfen gemeinsam Kommandeure sein. Kommt eine ins Spiel, darf ein Spieler die andere aus seiner Bibliothek suchen.",
      "en": "Two specific legendary cards can be commanders together. When one enters, a player may search their library for the other."
    },
    "tip": null,
    "scry": "keyword:\"partner with\""
  },
  {
    "de": "Partner – [Text]",
    "en": "Partner—[text]",
    "alias": [],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.124i",
    "core": false,
    "desc": {
      "de": "Zwei legendäre Karten mit der gleichen „Partner – [Text]“-Fähigkeit dürfen gemeinsam Kommandeure sein, z. B. „Freunde für immer“, „Charakterauswahl“, „Vater & Sohn“ oder „Überlebende“.",
      "en": "Two legendary cards with the same “Partner—[text]” ability can be commanders together, e.g. “Friends forever”, “Character select”, “Father & son” or “Survivors”."
    },
    "tip": null,
    "scry": "keyword:\"friends forever\""
  },
  {
    "de": "Wähle einen Hintergrund",
    "en": "Choose a Background",
    "alias": [
      "Background",
      "Hintergrund"
    ],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.124k",
    "core": false,
    "desc": {
      "de": "Dein zweiter Kommandeur darf eine legendäre Hintergrund-Verzauberung sein.",
      "en": "Your second commander may be a legendary Background enchantment."
    },
    "tip": null,
    "scry": "keyword:\"choose a background\""
  },
  {
    "de": "Fluchsicher vor [Eigenschaft]",
    "en": "Hexproof from [quality]",
    "alias": [
      "Hexproof from",
      "Fluchsicher gegen"
    ],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.11d",
    "core": false,
    "desc": {
      "de": "Eingeschränktes Fluchsicher: Nur Zauber und Fähigkeiten von Gegnern mit dieser Eigenschaft (z. B. einer Farbe) können die Karte nicht anzielen.",
      "en": "Limited hexproof: only spells and abilities opponents control with that quality (e.g. a color) can’t target it."
    },
    "tip": null,
    "scry": "keyword:\"hexproof from\""
  },
  {
    "de": "[Typ]umwandlung",
    "en": "Typecycling / Landcycling",
    "alias": [
      "Typumwandlung",
      "Landumwandlung",
      "Landcycling",
      "Islandcycling",
      "Inselumwandlung"
    ],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.29e",
    "core": false,
    "desc": {
      "de": "Variante von Umwandlung: Wirf die Karte ab und zahle die Kosten, um eine Karte des genannten Typs (z. B. ein Land oder eine Insel) aus deiner Bibliothek auf die Hand zu nehmen.",
      "en": "Cycling variant: discard the card and pay the cost to search your library for a card of the named type (e.g. a land or an Island)."
    },
    "tip": null,
    "scry": "keyword:\"landcycling\""
  },
  {
    "de": "Doppelgedanke",
    "en": "Double Agenda",
    "alias": [
      "Double agenda"
    ],
    "type": "keyword",
    "cat": "reg-abilities",
    "rule": "702.106f",
    "core": false,
    "desc": {
      "de": "Conspiracy-Draft: wie Hintergedanke, aber du nennst heimlich zwei Kartennamen.",
      "en": "Conspiracy draft: like hidden agenda, but you secretly name two cards."
    },
    "tip": null
  },
  {
    "de": "Speise-Spielstein",
    "en": "Food",
    "alias": [
      "Food",
      "Speise",
      "Nahrung"
    ],
    "type": "term",
    "cat": "reg-tokens",
    "rule": "111.10b",
    "core": false,
    "desc": {
      "de": "Artefakt-Spielstein: {2}, {T}, opfere ihn: Du erhältst 3 Lebenspunkte.",
      "en": "Artifact token: {2}, {T}, sacrifice it: You gain 3 life."
    },
    "tip": null,
    "scry": "o:\"food token\""
  },
  {
    "de": "Gold-Spielstein",
    "en": "Gold",
    "alias": [
      "Gold"
    ],
    "type": "term",
    "cat": "reg-tokens",
    "rule": "111.10c",
    "core": false,
    "desc": {
      "de": "Artefakt-Spielstein: Opfere ihn: Erzeuge ein Mana beliebiger Farbe (ohne Tappen – anders als Schatz).",
      "en": "Artifact token: Sacrifice it: Add one mana of any color (no tapping — unlike Treasure)."
    },
    "tip": null,
    "scry": "o:\"gold token\""
  },
  {
    "de": "Fußgänger-Spielstein",
    "en": "Walker",
    "alias": [
      "Walker"
    ],
    "type": "term",
    "cat": "reg-tokens",
    "rule": "111.10d",
    "core": false,
    "desc": {
      "de": "2/2 schwarzer Zombie-Kreaturenspielstein namens Fußgänger (The Walking Dead).",
      "en": "2/2 black Zombie creature token named Walker (The Walking Dead)."
    },
    "tip": null,
    "scry": "o:\"named walker\""
  },
  {
    "de": "Splitter-Spielstein",
    "en": "Shard",
    "alias": [
      "Shard"
    ],
    "type": "term",
    "cat": "reg-tokens",
    "rule": "111.10e",
    "core": false,
    "desc": {
      "de": "Verzauberungs-Spielstein: {2}, opfere ihn: Hellsicht 1, dann ziehe eine Karte.",
      "en": "Enchantment token: {2}, sacrifice it: Scry 1, then draw a card."
    },
    "tip": null,
    "scry": "o:\"shard token\""
  },
  {
    "de": "Hinweis-Spielstein",
    "en": "Clue",
    "alias": [
      "Clue"
    ],
    "type": "term",
    "cat": "reg-tokens",
    "rule": "111.10f",
    "core": false,
    "desc": {
      "de": "Artefakt-Spielstein: {2}, opfere ihn: Ziehe eine Karte. Entsteht meist durch Nachforschungen anstellen.",
      "en": "Artifact token: {2}, sacrifice it: Draw a card. Usually created by investigating."
    },
    "tip": null,
    "scry": "o:\"clue token\""
  },
  {
    "de": "Blut-Spielstein",
    "en": "Blood",
    "alias": [
      "Blood",
      "Blut"
    ],
    "type": "term",
    "cat": "reg-tokens",
    "rule": "111.10g",
    "core": false,
    "desc": {
      "de": "Artefakt-Spielstein: {1}, {T}, wirf eine Karte ab, opfere ihn: Ziehe eine Karte.",
      "en": "Artifact token: {1}, {T}, discard a card, sacrifice it: Draw a card."
    },
    "tip": null,
    "scry": "o:\"blood token\""
  },
  {
    "de": "Kraftstein-Spielstein",
    "en": "Powerstone",
    "alias": [
      "Powerstone",
      "Kraftstein"
    ],
    "type": "term",
    "cat": "reg-tokens",
    "rule": "111.10h",
    "core": false,
    "desc": {
      "de": "Artefakt-Spielstein: {T}: Erzeuge {C}; dieses Mana darf nicht für Nicht-Artefakt-Zauber ausgegeben werden.",
      "en": "Artifact token: {T}: Add {C}; this mana can’t be spent to cast nonartifact spells."
    },
    "tip": null,
    "scry": "o:\"powerstone token\""
  },
  {
    "de": "Inkubator-Spielstein",
    "en": "Incubator",
    "alias": [
      "Incubator",
      "Inkubator"
    ],
    "type": "term",
    "cat": "reg-tokens",
    "rule": "111.10i",
    "core": false,
    "desc": {
      "de": "Doppelseitiger Artefakt-Spielstein: Für {2} transformiert er zu einer phyrexianischen Artefaktkreatur (0/0 mit seinen +1/+1-Marken).",
      "en": "Double-faced artifact token: for {2} it transforms into a Phyrexian artifact creature (0/0 with its +1/+1 counters)."
    },
    "tip": null,
    "scry": "o:\"incubator token\""
  },
  {
    "de": "Rolle",
    "en": "Role",
    "alias": [
      "Rollen"
    ],
    "type": "term",
    "cat": "reg-tokens",
    "rule": "111.10j",
    "core": false,
    "desc": {
      "de": "Aura-Spielsteine, die eine Kreatur verzaubern: Verflucht, Monster, Königlich, Magier, Tugendhaft, Böse und Junger Held. Eine Kreatur kann von jedem Spieler nur eine Rolle haben – eine neue ersetzt die alte.",
      "en": "Aura tokens that enchant a creature: Cursed, Monster, Royal, Sorcerer, Virtuous, Wicked and Young Hero. A creature can have only one Role from each player — a new one replaces the old."
    },
    "tip": null,
    "scry": "o:\"role token\""
  },
  {
    "de": "Lageplan-Spielstein",
    "en": "Map",
    "alias": [
      "Map",
      "Lageplan"
    ],
    "type": "term",
    "cat": "reg-tokens",
    "rule": "111.10s",
    "core": false,
    "desc": {
      "de": "Artefakt-Spielstein: {1}, {T}, opfere ihn: Eine deiner Kreaturen erkundet (nur zu Hexerei-Zeiten).",
      "en": "Artifact token: {1}, {T}, sacrifice it: Target creature you control explores (sorcery speed)."
    },
    "tip": null,
    "scry": "o:\"map token\""
  },
  {
    "de": "Altmetall-Spielstein",
    "en": "Junk",
    "alias": [
      "Junk",
      "Altmetall"
    ],
    "type": "term",
    "cat": "reg-tokens",
    "rule": "111.10t",
    "core": false,
    "desc": {
      "de": "Artefakt-Spielstein: {T}, opfere ihn: Schicke die oberste Karte deiner Bibliothek ins Exil; du darfst sie in diesem Zug spielen (nur zu Hexerei-Zeiten).",
      "en": "Artifact token: {T}, sacrifice it: Exile the top card of your library; you may play it this turn (sorcery speed)."
    },
    "tip": null,
    "scry": "o:\"junk token\""
  },
  {
    "de": "Lander-Spielstein",
    "en": "Lander",
    "alias": [
      "Lander"
    ],
    "type": "term",
    "cat": "reg-tokens",
    "rule": "111.10u",
    "core": false,
    "desc": {
      "de": "Artefakt-Spielstein: {2}, {T}, opfere ihn: Suche ein Standardland und bringe es getappt ins Spiel.",
      "en": "Artifact token: {2}, {T}, sacrifice it: Search for a basic land and put it onto the battlefield tapped."
    },
    "tip": null,
    "scry": "o:\"lander token\""
  },
  {
    "de": "Mutagen-Spielstein",
    "en": "Mutagen",
    "alias": [
      "Mutagen"
    ],
    "type": "term",
    "cat": "reg-tokens",
    "rule": "111.10v",
    "core": false,
    "desc": {
      "de": "Artefakt-Spielstein: {1}, {T}, opfere ihn: Lege eine +1/+1-Marke auf eine Kreatur (nur zu Hexerei-Zeiten).",
      "en": "Artifact token: {1}, {T}, sacrifice it: Put a +1/+1 counter on a creature (sorcery speed)."
    },
    "tip": null,
    "scry": "o:\"mutagen token\""
  },
  {
    "de": "Vibranium-Spielstein",
    "en": "Vibranium",
    "alias": [
      "Vibranium"
    ],
    "type": "term",
    "cat": "reg-tokens",
    "rule": "111.10w",
    "core": false,
    "desc": {
      "de": "Unzerstörbarer Artefakt-Spielstein: {T}: Erzeuge {C}; dieses Mana darf nicht für Nicht-Artefakt-Zauber ausgegeben werden.",
      "en": "Indestructible artifact token: {T}: Add {C}; this mana can’t be spent to cast nonartifact spells."
    },
    "tip": null,
    "scry": "o:\"vibranium token\""
  },
  {
    "de": "Kernholz-Spielstein",
    "en": "Heartwood",
    "alias": [
      "Heartwood",
      "Kernholz"
    ],
    "type": "term",
    "cat": "reg-tokens",
    "rule": "111.10x",
    "core": false,
    "desc": {
      "de": "Rot-grüner Artefakt-Spielstein: {T}: Erzeuge {R} oder {G}.",
      "en": "Red and green artifact token: {T}: Add {R} or {G}."
    },
    "tip": null,
    "scry": "o:\"heartwood token\""
  },
  {
    "de": "Monarch",
    "en": "Monarch",
    "alias": [
      "Der Monarch"
    ],
    "type": "term",
    "cat": "reg-designations",
    "rule": "726",
    "core": false,
    "desc": {
      "de": "Ein Spieler kann Monarch werden: Er zieht am Ende seines Zuges eine zusätzliche Karte. Fügt eine Kreatur ihm Kampfschaden zu, wird ihr Beherrscher zum Monarch.",
      "en": "A player can become the monarch: they draw an extra card at their end step. If a creature deals combat damage to them, its controller becomes the monarch."
    },
    "tip": null,
    "scry": "o:\"the monarch\""
  },
  {
    "de": "Initiative",
    "en": "Initiative",
    "alias": [
      "Die Initiative"
    ],
    "type": "term",
    "cat": "reg-designations",
    "rule": "727",
    "core": false,
    "desc": {
      "de": "Wer die Initiative übernimmt, betritt das Gewölbe „Unterstadt“ und geht in jeder Versorgung einen Raum weiter. Fügt eine Kreatur ihm Kampfschaden zu, übernimmt ihr Beherrscher die Initiative.",
      "en": "Taking the initiative ventures into the Undercity dungeon and advances a room every upkeep. If a creature deals combat damage to that player, its controller takes the initiative."
    },
    "tip": null,
    "scry": "o:\"the initiative\""
  },
  {
    "de": "Segen der Stadt",
    "en": "City’s Blessing",
    "alias": [
      "City's blessing",
      "Citys Blessing"
    ],
    "type": "term",
    "cat": "reg-designations",
    "rule": "702.131",
    "core": false,
    "desc": {
      "de": "Dauerhafte Bezeichnung, die du durch Aufstieg mit zehn oder mehr bleibenden Karten erhältst; manche Karten werden dadurch stärker.",
      "en": "Permanent designation you get via ascend with ten or more permanents; some cards get stronger with it."
    },
    "tip": null,
    "scry": "keyword:\"ascend\""
  },
  {
    "de": "Energiemarke",
    "en": "Energy counter",
    "alias": [
      "Energie"
    ],
    "type": "term",
    "cat": "reg-designations",
    "rule": "107.14",
    "core": false,
    "desc": {
      "de": "Spieler sammeln Energie ({E}) und geben sie für Effekte aus. Energie ist eine Marke auf dem Spieler, nicht auf einer Karte.",
      "en": "Players collect energy ({E}) and spend it on effects. Energy is a counter on the player, not on a card."
    },
    "tip": null,
    "scry": "o:\"{E}\""
  },
  {
    "de": "Verstrahlungsmarke",
    "en": "Rad counter",
    "alias": [
      "Rad"
    ],
    "type": "term",
    "cat": "reg-designations",
    "rule": "729",
    "core": false,
    "desc": {
      "de": "Marke auf einem Spieler (Fallout): Zu Beginn seiner ersten Hauptphase millt er so viele Karten, wie er Marken hat, verliert für jede Nichtland-Karte 1 Lebenspunkt und entfernt dafür eine Marke.",
      "en": "Counter on a player (Fallout): at their first main phase they mill that many cards, lose 1 life and remove a rad counter for each nonland card milled."
    },
    "tip": null,
    "scry": "o:\"rad counter\""
  },
  {
    "de": "Erfahrungsmarke",
    "en": "Experience counter",
    "alias": [
      "Experience"
    ],
    "type": "term",
    "cat": "reg-designations",
    "rule": "122",
    "core": false,
    "desc": {
      "de": "Marke auf einem Spieler, die nicht verfällt; Karten belohnen dich nach der Zahl deiner Erfahrungsmarken.",
      "en": "Counter on a player that never goes away; cards reward you based on how many you have."
    },
    "tip": null,
    "scry": "o:\"experience counter\""
  },
  {
    "de": "Schildmarke",
    "en": "Shield counter",
    "alias": [
      "Shield"
    ],
    "type": "term",
    "cat": "reg-designations",
    "rule": "122.1c",
    "core": false,
    "desc": {
      "de": "Würde die bleibende Karte zerstört werden oder Schaden erhalten, wird stattdessen die Schildmarke entfernt.",
      "en": "If the permanent would be destroyed or dealt damage, remove a shield counter instead."
    },
    "tip": null,
    "scry": "o:\"shield counter\""
  },
  {
    "de": "Betäubungsmarke",
    "en": "Stun counter",
    "alias": [
      "Stun"
    ],
    "type": "term",
    "cat": "reg-designations",
    "rule": "122.1d",
    "core": false,
    "desc": {
      "de": "Würde die bleibende Karte enttappt werden, wird stattdessen eine Betäubungsmarke entfernt.",
      "en": "If the permanent would become untapped, remove a stun counter instead."
    },
    "tip": null,
    "scry": "o:\"stun counter\""
  },
  {
    "de": "Endgültigkeitsmarke",
    "en": "Finality counter",
    "alias": [
      "Finality"
    ],
    "type": "term",
    "cat": "reg-designations",
    "rule": "122.1h",
    "core": false,
    "desc": {
      "de": "Würde die bleibende Karte auf einen Friedhof gelegt werden, wird sie stattdessen ins Exil geschickt.",
      "en": "If the permanent would be put into a graveyard, exile it instead."
    },
    "tip": null,
    "scry": "o:\"finality counter\""
  },
  {
    "de": "Schlüsselwortmarke",
    "en": "Keyword counter",
    "alias": [
      "Keyword counters"
    ],
    "type": "term",
    "cat": "reg-designations",
    "rule": "122.1b",
    "core": false,
    "desc": {
      "de": "Marke mit einem Schlüsselwort (z. B. Flugfähigkeit, Todesberührung); die Karte hat das Schlüsselwort, solange die Marke darauf liegt.",
      "en": "Counter naming a keyword (e.g. flying, deathtouch); the permanent has that keyword while the counter is on it."
    },
    "tip": null
  },
  {
    "de": "Verteidigungsmarke",
    "en": "Defense counter",
    "alias": [
      "Defense"
    ],
    "type": "term",
    "cat": "reg-designations",
    "rule": "122.1g",
    "core": false,
    "desc": {
      "de": "Zeigt die Verteidigung einer Schlacht; Schaden entfernt Marken, bei 0 ist die Schlacht besiegt.",
      "en": "Shows a battle’s defense; damage removes counters, at 0 the battle is defeated."
    },
    "tip": null
  },
  {
    "de": "Feinschliffmarke",
    "en": "Hone counter",
    "alias": [
      "Hone"
    ],
    "type": "term",
    "cat": "reg-designations",
    "rule": "122.1j",
    "core": false,
    "desc": {
      "de": "Eine Feinschliffmarke auf einer Ausrüstung gibt der ausgerüsteten Kreatur +1/+0.",
      "en": "A hone counter on an Equipment gives the equipped creature +1/+0."
    },
    "tip": null
  },
  {
    "de": "Abenteurer-Karte",
    "en": "Adventurer card",
    "alias": [
      "Adventure",
      "Abenteuer"
    ],
    "type": "term",
    "cat": "reg-designations",
    "rule": "716",
    "core": false,
    "desc": {
      "de": "Karte mit eingebettetem Abenteuer-Zauber: Wirkst du das Abenteuer, kommt die Karte ins Exil und du darfst später die Kreatur (oder bleibende Karte) daraus wirken.",
      "en": "Card with an inset Adventure spell: cast the Adventure, the card goes to exile, and later you may cast the creature (or permanent) from there."
    },
    "tip": null,
    "scry": "is:adventure"
  },
  {
    "de": "Omenkarte",
    "en": "Omen card",
    "alias": [
      "Omen"
    ],
    "type": "term",
    "cat": "reg-designations",
    "rule": "721",
    "core": false,
    "desc": {
      "de": "Karte mit eingebettetem Omen-Zauber: Wirkst du das Omen, wird die Karte danach in deine Bibliothek gemischt statt auf den Friedhof gelegt.",
      "en": "Card with an inset Omen spell: after you cast the Omen, the card is shuffled into your library instead of going to the graveyard."
    },
    "tip": null,
    "scry": null
  },
  {
    "de": "Vorbereitet-Karte",
    "en": "Preparation card",
    "alias": [
      "Prepared",
      "Vorbereitet",
      "Prepare"
    ],
    "type": "term",
    "cat": "reg-designations",
    "rule": "723",
    "core": false,
    "desc": {
      "de": "Kreatur mit eingebettetem Vorbereitet-Zauber. Wird sie „vorbereitet“, entsteht eine Kopie dieses Zaubers im Exil, die du wirken darfst.",
      "en": "Creature with an inset prepare spell. When it becomes prepared, a copy of that spell is created in exile that you may cast."
    },
    "tip": null,
    "scry": "o:\"prepared\""
  },
  {
    "de": "Klassenkarte",
    "en": "Class card",
    "alias": [
      "Class",
      "Klasse"
    ],
    "type": "term",
    "cat": "reg-designations",
    "rule": "717",
    "core": false,
    "desc": {
      "de": "Verzauberung mit Stufen: Zahle (zu Hexerei-Zeiten) für die nächste Stufe und schalte neue Fähigkeiten frei.",
      "en": "Enchantment with levels: pay (sorcery speed) to gain the next level and unlock new abilities."
    },
    "tip": null,
    "scry": "t:class"
  },
  {
    "de": "Sage",
    "en": "Saga",
    "alias": [],
    "type": "term",
    "cat": "reg-designations",
    "rule": "715",
    "core": false,
    "desc": {
      "de": "Verzauberung mit Kapiteln: Sie erhält jede erste Hauptphase eine Kunde-Marke, jedes Kapitel löst einmal aus; nach dem letzten wird sie geopfert.",
      "en": "Enchantment with chapters: it gets a lore counter each first main phase, each chapter triggers once; after the last it’s sacrificed."
    },
    "tip": null,
    "scry": "t:saga"
  },
  {
    "de": "Raum",
    "en": "Room",
    "alias": [],
    "type": "term",
    "cat": "reg-designations",
    "rule": "709.5",
    "core": false,
    "desc": {
      "de": "Verzauberung mit zwei Türen (Duskmourn): Du wirkst eine Tür und kannst die andere später für ihre Kosten aufschließen.",
      "en": "Enchantment with two doors (Duskmourn): you cast one door and can unlock the other later for its cost."
    },
    "tip": null,
    "scry": "t:room"
  }
];
