/* keywords.js — MTG Kompendium. Deutsche Begriffe nach den Ausführlichen Regeln (Stand 6. Nov. 2026); Collab-Einträge ohne Gewähr. */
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
  "collab"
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
  },
  {
    "de": "Wucherung",
    "en": "Proliferate",
    "alias": [
      "Vermehren"
    ],
    "type": "action",
    "cat": "counters",
    "desc": {
      "de": "Wähle beliebig viele bleibende Karten und/oder Spieler, die eine Marke haben, und gib jedem eine weitere Marke jeder Art, die dort schon liegt.",
      "en": "Choose any number of permanents and/or players with a counter, then give each another counter of each kind already there."
    },
    "tip": {
      "de": "Du entscheidest, wer wuchert — auch ungünstige Marken (z. B. Giftmarken bei Gegnern) kannst du vermehren, eigene -1/-1-Marken lässt du aus.",
      "en": "You choose who proliferates — you can grow bad counters (e.g. poison counters on opponents) and skip your own -1/-1 counters."
    }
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
    }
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
    }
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
    }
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
    }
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
    }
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
    }
  },
  {
    "de": "Erdbändigen",
    "en": "Earthbend",
    "alias": [],
    "type": "keyword",
    "cat": "collab",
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
    }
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
      "de": "Marker verschwinden im Exil, Länder lassen sich nicht wirken. Bei Karten mit X musst du X = 0 wählen.",
      "en": "Tokens cease to exist in exile and lands can't be cast. For cards with X in the cost, X must be 0."
    }
  },
  {
    "de": "Wasserbändigen",
    "en": "Waterbend",
    "alias": [],
    "type": "keyword",
    "cat": "collab",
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
    }
  },
  {
    "de": "Freerunning",
    "en": "Freerunning",
    "alias": [],
    "type": "keyword",
    "cat": "collab",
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
    "alias": [],
    "type": "keyword",
    "cat": "collab",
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
    "alias": [],
    "type": "keyword",
    "cat": "collab",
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
    "alias": [],
    "type": "keyword",
    "cat": "collab",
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
    "alias": [],
    "type": "keyword",
    "cat": "collab",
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
