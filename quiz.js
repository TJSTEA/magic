/* quiz.js — MTG Kompendium. Deutsche Begriffe nach den Ausführlichen Regeln (Stand 6. Nov. 2026). */
const QUIZ_QUESTIONS = [
  {
    "question": {
      "de": "Eine gegnerische Kreatur mit Flugfähigkeit (Flying) greift dich an. Welche deiner Kreaturen darf sie blocken?",
      "en": "An opponent’s creature with Flying attacks you. Which of your creatures can block it?"
    },
    "options": {
      "de": [
        "Jede Kreatur mit einer höheren Widerstandskraft",
        "Nur Kreaturen mit Flugfähigkeit (Flying) oder Reichweite (Reach)",
        "Nur Kreaturen mit Wachsamkeit (Vigilance)",
        "Keine — fliegende Kreaturen sind komplett unblockbar"
      ],
      "en": [
        "Any creature with higher toughness",
        "Only creatures with Flying or Reach",
        "Only creatures with Vigilance",
        "None — Flying creatures are completely unblockable"
      ]
    },
    "correct": 1,
    "explanation": {
      "de": "Eine Kreatur mit Flugfähigkeit kann ausschließlich von Kreaturen mit Flugfähigkeit oder Reichweite (Reach) geblockt werden.",
      "en": "A creature with Flying can only be blocked by creatures with Flying or Reach."
    }
  },
  {
    "question": {
      "de": "Deine 3/3 Kreatur mit Trampelschaden (Trample) UND Todesberührung (Deathtouch) wird von einer 5/5 Kreatur geblockt. Wie viel Schaden geht auf den Spieler durch?",
      "en": "Your 3/3 creature with Trample AND Deathtouch is blocked by a 5/5 creature. How much damage tramples over to the defending player?"
    },
    "options": {
      "de": [
        "0 Schaden, weil 5 Widerstandskraft größer als 3 Stärke ist",
        "1 Schaden",
        "2 Schaden",
        "3 Schaden"
      ],
      "en": [
        "0 damage, because 5 toughness is bigger than 3 power",
        "1 damage",
        "2 damage",
        "3 damage"
      ]
    },
    "correct": 2,
    "explanation": {
      "de": "Dank Todesberührung reicht bereits 1 Schadenspunkt als tödlicher Schaden für den Blocker. Die übrigen 2 Schadenspunkte trampeln auf den verteidigenden Spieler durch!",
      "en": "With Deathtouch, 1 damage is lethal to the blocker. The remaining 2 damage tramples over to the player!"
    }
  },
  {
    "question": {
      "de": "Du bist in einer Commander-Runde zu viert der Startspieler. Ziehst du in deinem allerersten Zug eine Karte?",
      "en": "You are the starting player in a four-player Commander game. Do you draw a card on your very first turn?"
    },
    "options": {
      "de": [
        "Ja — in Mehrspielerpartien überspringt niemand das erste Ziehen",
        "Nein — der Startspieler überspringt das Ziehen immer",
        "Nur wenn du einen Mulligan genommen hast",
        "Nur wenn du ein Land spielst"
      ],
      "en": [
        "Yes — in multiplayer games nobody skips their first draw",
        "No — the starting player always skips the draw",
        "Only if you took a mulligan",
        "Only if you play a land"
      ]
    },
    "correct": 0,
    "explanation": {
      "de": "Nur in Partien mit zwei Spielern überspringt der Startspieler das Ziehsegment seines ersten Zuges (Regel 103.8). In Mehrspielerpartien wie Commander zieht jeder.",
      "en": "Only in two-player games does the starting player skip the draw step of their first turn (rule 103.8). In multiplayer games like Commander everyone draws."
    }
  },
  {
    "question": {
      "de": "Dein Kommandeur ist eine rein weiße Kreatur, hat aber in der Textbox die Fähigkeit „{R}: +1/+0“. Darfst du rote Gebirge und rote Karten in dein Commander-Deck nehmen?",
      "en": "Your Commander is a mono-white creature, but its rules text has “{R}: +1/+0”. Can you put red Mountains and red cards in your Commander deck?"
    },
    "options": {
      "de": [
        "Ja, weil die Farbidentität Weiß-Rot ist",
        "Nein, es zählen nur die Manakosten oben rechts",
        "Nur Artefakte sind erlaubt",
        "Ja, aber nur maximal 10 rote Karten"
      ],
      "en": [
        "Yes, because its Color Identity is White-Red",
        "No, only the mana cost in the top right counts",
        "Only colorless artifacts are allowed",
        "Yes, up to 10 red cards"
      ]
    },
    "correct": 0,
    "explanation": {
      "de": "Für die Farbidentität zählen ALLE Manasymbole in den Manakosten und im Regeltext (außer im kursiven Erinnerungstext).",
      "en": "Color Identity counts ALL colored mana symbols in both the mana cost and the rules text (excluding italicized reminder text)."
    }
  },
  {
    "question": {
      "de": "Dein Gegner wirkt „Zorn Gottes“ („Zerstöre alle Kreaturen“). Welche deiner Kreaturen überlebt?",
      "en": "An opponent casts Wrath of God (“Destroy all creatures”). Which of your creatures survives?"
    },
    "options": {
      "de": [
        "Eine Kreatur mit Fluchsicher (Hexproof)",
        "Eine Kreatur mit Abwehr 3 (Ward 3)",
        "Eine Kreatur mit Schutz vor Weiß",
        "Eine Kreatur mit Unzerstörbar (Indestructible)"
      ],
      "en": [
        "A creature with Hexproof",
        "A creature with Ward 3",
        "A creature with Protection from White",
        "A creature with Indestructible"
      ]
    },
    "correct": 3,
    "explanation": {
      "de": "„Zerstöre alle Kreaturen“ wählt keine Ziele und verursacht keinen Schaden — Fluchsicher, Abwehr und Schutz helfen nicht. Nur Unzerstörbar schützt vor Zerstörung!",
      "en": "“Destroy all creatures” neither targets nor deals damage, so Hexproof, Ward and Protection won’t save it — only Indestructible prevents destruction!"
    }
  },
  {
    "question": {
      "de": "Du hast deinen Kommandeur schon zweimal aus der Kommandozone gewirkt. Wie hoch ist die zusätzliche Kommandeursteuer beim dritten Wirken?",
      "en": "You have already cast your Commander twice from the Command Zone. How much extra Commander Tax do you pay on the third cast?"
    },
    "options": {
      "de": [
        "+2 generisches Mana",
        "+4 generisches Mana",
        "+6 generisches Mana",
        "Keine Zusatzkosten, solange er nicht ins Exil ging"
      ],
      "en": [
        "+2 generic mana",
        "+4 generic mana",
        "+6 generic mana",
        "No extra cost unless it was exiled"
      ]
    },
    "correct": 1,
    "explanation": {
      "de": "Die Kommandeursteuer beträgt {2} pro vorherigem Wirken aus der Kommandozone: beim 1. Mal +0, beim 2. Mal +2, beim 3. Mal +4.",
      "en": "Commander Tax adds {2} per previous cast from the Command Zone: +0 on the 1st cast, +2 on the 2nd, +4 on the 3rd."
    }
  },
  {
    "question": {
      "de": "Wie viel Kampfschaden von demselben Kommandeur lässt einen Spieler verlieren — auch wenn er über mehrere Züge verteilt wurde?",
      "en": "How much combat damage from the same Commander makes a player lose — even if spread over several turns?"
    },
    "options": {
      "de": [
        "10",
        "15",
        "21",
        "40"
      ],
      "en": [
        "10",
        "15",
        "21",
        "40"
      ]
    },
    "correct": 2,
    "explanation": {
      "de": "21 Kampfschaden von ein und demselben Kommandeur lassen einen Spieler verlieren. Lebensgewinn setzt diese Zählung nicht zurück.",
      "en": "21 combat damage from one and the same Commander makes a player lose. Gaining life doesn’t reset that count."
    }
  },
  {
    "question": {
      "de": "Du wirkst einen Zauberspruch, und dein Gegner antwortet mit einem Spontanzauber. Was wird zuerst aufgelöst?",
      "en": "You cast a spell and your opponent responds with an instant. What resolves first?"
    },
    "options": {
      "de": [
        "Dein Zauberspruch, weil er zuerst gewirkt wurde",
        "Der Spontanzauber des Gegners, weil er zuletzt auf den Stapel kam",
        "Beide gleichzeitig",
        "Der mit den höheren Manakosten"
      ],
      "en": [
        "Your spell, because it was cast first",
        "The opponent’s instant, because it was put on the stack last",
        "Both at the same time",
        "The one with the higher mana cost"
      ]
    },
    "correct": 1,
    "explanation": {
      "de": "Der Stapel funktioniert nach dem LIFO-Prinzip (Last In, First Out): Was zuletzt daraufgelegt wurde, wird zuerst aufgelöst.",
      "en": "The stack works Last In, First Out: whatever was put on it last resolves first."
    }
  },
  {
    "question": {
      "de": "Dein Gegner aktiviert eine Fähigkeit seiner Kreatur. Als Antwort zerstörst du die Kreatur. Was passiert mit der Fähigkeit?",
      "en": "Your opponent activates an ability of their creature. In response you destroy the creature. What happens to the ability?"
    },
    "options": {
      "de": [
        "Sie wird trotzdem ganz normal aufgelöst",
        "Sie verschwindet vom Stapel",
        "Sie wird auf die Hand des Gegners zurückgelegt",
        "Sie wird verdoppelt"
      ],
      "en": [
        "It still resolves as normal",
        "It disappears from the stack",
        "It returns to the opponent’s hand",
        "It is doubled"
      ]
    },
    "correct": 0,
    "explanation": {
      "de": "Eine Fähigkeit auf dem Stapel existiert unabhängig von ihrer Quelle. Die Quelle zu zerstören, stoppt sie nicht — du müsstest sie neutralisieren.",
      "en": "An ability on the stack exists independently of its source. Destroying the source doesn’t stop it — you would have to counter the ability."
    }
  },
  {
    "question": {
      "de": "Du hast in deinem Zug eine Kreatur gewirkt. Darf sie im Zug deines Gegners blocken?",
      "en": "You cast a creature during your turn. Can it block during your opponent’s turn?"
    },
    "options": {
      "de": [
        "Ja — Einsatzverzögerung betrifft nur Angreifen und {T}-Fähigkeiten",
        "Nein, erst ab deinem nächsten Zug",
        "Nur mit Eile (Haste)",
        "Nur mit Wachsamkeit (Vigilance)"
      ],
      "en": [
        "Yes — Summoning Sickness only affects attacking and {T} abilities",
        "No, only from your next turn on",
        "Only with Haste",
        "Only with Vigilance"
      ]
    },
    "correct": 0,
    "explanation": {
      "de": "Einsatzverzögerung verhindert nur das Angreifen und Aktivieren von Fähigkeiten mit dem Tap-Symbol. Blocken darf jede ungetappte Kreatur.",
      "en": "Summoning Sickness only prevents attacking and activating abilities with the tap symbol. Any untapped creature can block."
    }
  },
  {
    "question": {
      "de": "Deine Kreatur hat Abwehr {2} (Ward). Ein Gegner zielt mit einem Zauberspruch darauf und bezahlt die {2} nicht. Was passiert?",
      "en": "Your creature has Ward {2}. An opponent targets it with a spell and doesn’t pay the {2}. What happens?"
    },
    "options": {
      "de": [
        "Der Zauberspruch wird neutralisiert",
        "Der Zauberspruch wird trotzdem normal aufgelöst",
        "Deine Kreatur wird getappt",
        "Der Gegner verliert 2 Lebenspunkte"
      ],
      "en": [
        "The spell is countered",
        "The spell resolves anyway",
        "Your creature becomes tapped",
        "The opponent loses 2 life"
      ]
    },
    "correct": 0,
    "explanation": {
      "de": "Abwehr ist eine ausgelöste Fähigkeit: Wird die Kreatur Ziel, wird der Zauber neutralisiert, es sei denn, der Gegner bezahlt die Abwehr-Kosten.",
      "en": "Ward is a triggered ability: when the creature becomes a target, the spell is countered unless the opponent pays the Ward cost."
    }
  },
  {
    "question": {
      "de": "Wie oft darfst du in deinem Zug normalerweise die Loyalitätsfähigkeiten desselben Planeswalkers aktivieren?",
      "en": "How often may you normally activate loyalty abilities of the same planeswalker during your turn?"
    },
    "options": {
      "de": [
        "Einmal pro Zug",
        "Beliebig oft, solange Loyalitätsmarken reichen",
        "Einmal pro Phase",
        "Zweimal pro Zug"
      ],
      "en": [
        "Once per turn",
        "As often as loyalty counters allow",
        "Once per phase",
        "Twice per turn"
      ]
    },
    "correct": 0,
    "explanation": {
      "de": "Pro Planeswalker darfst du pro Zug normalerweise nur eine Loyalitätsfähigkeit aktivieren — in deiner Hauptphase bei leerem Stapel.",
      "en": "Per planeswalker you can normally activate only one loyalty ability each turn — in your main phase with an empty stack."
    }
  },
  {
    "question": {
      "de": "Ein Spielstein (Token) kommt auf den Friedhof. Was passiert danach?",
      "en": "A token is put into the graveyard. What happens next?"
    },
    "options": {
      "de": [
        "Er bleibt dort und kann reanimiert werden",
        "Er hört auf zu existieren (löst „Stirbt“-Fähigkeiten vorher aber aus)",
        "Er geht auf die Hand zurück",
        "Er wird stattdessen ins Exil geschickt"
      ],
      "en": [
        "It stays there and can be reanimated",
        "It ceases to exist (though “dies” abilities trigger first)",
        "It returns to hand",
        "It is exiled instead"
      ]
    },
    "correct": 1,
    "explanation": {
      "de": "Spielsteine existieren nur im Spiel. Verlassen sie es, hören sie auf zu existieren — „Stirbt“-Fähigkeiten haben vorher noch ausgelöst.",
      "en": "Tokens only exist on the battlefield. When they leave it they cease to exist — “dies” abilities have already triggered."
    }
  },
  {
    "question": {
      "de": "In einer Commander-Runde nimmst du deinen ersten Mulligan. Wie viele Karten legst du danach unter die Bibliothek?",
      "en": "In a Commander game you take your first mulligan. How many cards do you then put on the bottom of your library?"
    },
    "options": {
      "de": [
        "0 — der erste Mulligan ist gratis",
        "1",
        "2",
        "7"
      ],
      "en": [
        "0 — the first mulligan is free",
        "1",
        "2",
        "7"
      ]
    },
    "correct": 0,
    "explanation": {
      "de": "In Mehrspielerpartien zählt der erste Mulligan nicht dazu (Regel 103.5c). Erst weitere Mulligans kosten Karten.",
      "en": "In multiplayer games the first mulligan doesn’t count (rule 103.5c). Only further mulligans cost cards."
    }
  },
  {
    "question": {
      "de": "Du kontrollierst zwei legendäre bleibende Karten mit demselben Namen. Was gilt?",
      "en": "You control two legendary permanents with the same name. What applies?"
    },
    "options": {
      "de": [
        "Du wählst eine und legst die andere auf den Friedhof (Legendenregel)",
        "Beide bleiben im Spiel",
        "Beide werden zerstört",
        "Die neuere wird neutralisiert"
      ],
      "en": [
        "You choose one and put the other into the graveyard (legend rule)",
        "Both stay on the battlefield",
        "Both are destroyed",
        "The newer one is countered"
      ]
    },
    "correct": 0,
    "explanation": {
      "de": "Die Legendenregel: Du behältst eine legendäre Karte pro Name, die anderen kommen in den Friedhof.",
      "en": "The legend rule: you keep one legendary permanent per name; the others go to the graveyard."
    }
  }
];
