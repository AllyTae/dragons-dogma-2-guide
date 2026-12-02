// Complete spoiler-free step-by-step guide — Dragon's Dogma 2 (Official English)
// Fact-checked against Capcom updates through November 2026:
// 68 chronological quests/events, all 10 Vocations, all 12 Maister's Teachings,
// 10 Sphinx Riddles, 7 Portable Portcrystals + 6 Fixed (+ 3 Unmoored World), Eternal Ferrystone & True Ending.
window.DD2_CAMPAIGN_EN = {
  meta: {
    guideTitlePt: "Dragon's Dogma 2 — Campaign Companion (EN)",
    translation: "Official English (Steam / Capcom)"
  },

  intro: {
    title: "Essential Rules Before You Begin (DD2)",
    lead: "Dragon's Dogma 2 has only 1 automatic save slot and several quests with real-time deadlines or points of no return. Follow these 6 rules to play stress-free without missing anything:",
    cards: [
      {
        heading: "1. Write Down Your 1st Seeker's Token!",
        body: "As soon as you pick up your very first glowing gold coin (Seeker's Token) on the map, write down its exact location in the Arisen's Journal on Item 01 of this guide! A mandatory Sphinx riddle requires returning to that exact spot within 7 in-game days."
      },
      {
        heading: "2. Hourglass Quests = Do Them Right Away",
        body: "In the in-game Quest Log, quests marked with an hourglass have real-time deadlines (some progress even without talking to anyone). Do not sleep at inns or ride oxcarts while an urgent quest is active!"
      },
      {
        heading: "3. Inn Saves Are Your Mistake Insurance",
        body: "Choosing 'Load from Last Save' after dying does not reduce your maximum HP bar! Even so, resting at an Inn or your own House remains essential to undo wrong choices or failed riddles."
      },
      {
        heading: "4. USE Your Maister's Teachings Scrolls!",
        body: "Whenever a Vocation Maister hands you a special scroll, open your Inventory and select 'Use' on it to learn the ultimate skill (leaving it in storage without reading does not unlock the skill or count toward the achievement)."
      },
      {
        heading: "5. Watch Your Pawns' Eyes (Dragonsplague)",
        body: "If a Pawn starts replying arrogantly, clutching their head in pain, or has pulsing red eyes, DO NOT sleep at inns (in Normal Mode)! Dismiss hired Pawns and toss your Main Pawn into deep water (the Brine) to cleanse them."
      },
      {
        heading: "6. Key Terms & Eternal Ferrystone",
        body: "Arisen = your character; Sovran = ruler of Vernworth; Portcrystal = fast-travel anchor; Ferrystone = fast-travel item (Captain Brant gives you the infinite Eternal Ferrystone during 'Seat of the Sovran'!)."
      }
    ]
  },

  stages: [
    {
      id: "stage-1",
      shortLabel: "Act 1 · Beginning",
      title: "Act 1 — Beginning, Borderwatch Outpost & Melve",
      subtitle: "First steps, the 1st coin rule, and arrival at the capital Vernworth",
      entries: [
        {
          type: "quest",
          id: "ev-first-seeker-token",
          titlePt: "GOLDEN RULE: Note Your Very First Seeker's Token Location!",
          titleEn: "REGRA DE OURO: Anote o Local do Seu 1º Símbolo do Buscador!",
          category: "event",
          missable: true,
          highRisk: true,
          timed: false,
          shortGiver: "Right at the start · Any region",
          giver: "As soon as you find your very 1st glowing coin in the world",
          cutoffLabel: "Sphinx Riddle (Act 3)",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "Across the open world you will find glowing golden coins on the ground, rooftops, and cliffs called Seeker's Tokens.",
            "THE MOMENT you pick up the FIRST coin of your playthrough, place a custom marker on your in-game map AND write down its exact spot in the 'Arisen's Journal' right here on the side!",
            "Tip: easy early spots include the smithy/house rooftops in Melve, atop the cliff behind Borderwatch Outpost, or at the fountain on the road toward Vernworth (turning in 1 Token at the Vocation Guild also rewards 1 Ferrystone!)."
          ],
          pitfalls: [
            "If you forget where you grabbed your 1st coin, the Sphinx's 5th riddle later becomes a nightmare (and has a strict 7-day in-game deadline to turn in)."
          ],
          items: ["Seeker's Token"],
          summary: "Record the exact location of your very first Seeker's Token right at the start.",
          prereqIds: [],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Seeker's+Token"
        },
        {
          type: "quest",
          id: "mq-prologue-awakening",
          titlePt: "Gaoled Awakening & Tale's Beginning",
          titleEn: "Despertar na Prisão & Começo da História",
          category: "main",
          missable: false,
          highRisk: false,
          timed: false,
          shortGiver: "Prologue · Excavation Site -> Borderwatch Outpost",
          giver: "Automatic at the start of the game",
          cutoffLabel: null,
          guideStyle: "simple",
          prepare: [],
          steps: [
            "Complete the initial escape at the Excavation Site and pick your starting vocation upon reaching Borderwatch Outpost (any of the 4 — you can switch freely later at any Vocation Guild).",
            "Examine the Riftstone to create your Main Pawn and speak with Justus at the outpost."
          ],
          pitfalls: [],
          items: [],
          summary: "Complete the prologue, create your Main Pawn, and arrive at Borderwatch Outpost.",
          prereqIds: [],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Tale's+Beginning"
        },
        {
          type: "quest",
          id: "sq-provisioners-plight",
          titlePt: "The Provisioner's Plight",
          titleEn: "Um Fornecedor em Apuros",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Borderwatch Outpost · Geoffrey (west side)",
          giver: "Geoffrey — soldier near the stalls on the west side of Borderwatch Outpost (after sleeping to start 'In Dragon's Wake')",
          cutoffLabel: "Starting Feast of Deception (and time-sensitive once accepted)",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "After sleeping at the Borderwatch Outpost inn and starting 'In Dragon's Wake', speak with guard Geoffrey near the stalls on the west side of camp to get a supply note.",
            "Head out the gate toward the north hill marked on your map to deliver the note to soldier Markus.",
            "Markus asks for 3x Potato (picked from low reddish plants nearby — DO NOT hand in rotten ones!) + 2x Salubrious Draught (combine 1x Greenwarish or Syrupwort Leaf + 1x Apple/Grapes in your inventory). Deliver to Markus (rewards Wakestone Shard) and report back to Geoffrey at the outpost."
          ],
          pitfalls: [],
          items: ["Salubrious Draught", "Wakestone Shard"],
          summary: "Deliver Geoffrey's note to Markus and bring 3x Potato + 2x Salubrious Draught.",
          prereqIds: ["mq-prologue-awakening"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/The+Provisioner's+Plight"
        },
        {
          type: "quest",
          id: "sq-ordeals-of-a-new-recruit",
          titlePt: "Ordeals of a New Recruit",
          titleEn: "Provações de um Novo Recruta",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Borderwatch Outpost · South Gate (Phill)",
          giver: "Phill and Enrique — guards by the South Gate of Borderwatch Outpost",
          cutoffLabel: "Starting Feast of Deception (short deadline once accepted — do it immediately!)",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "Near the South Gate of Borderwatch Outpost (on the road to Melve), guard Phill stops you worried about recruit Accardo, who went after harpies alone.",
            "Sprint down the road immediately toward the marker to the west/south, defeat the harpies attacking Accardo (if they start singing with a purple aura, interrupt them so you don't fall asleep!) and talk to him.",
            "MANDATORY FINAL STEP: return to Borderwatch Outpost and report to Phill that Accardo is safe (1,000G + Lantern Oil)."
          ],
          pitfalls: [
            "If you delay or sleep after Phill asks for help, Accardo dies and the quest fails."
          ],
          items: [],
          summary: "Rescue recruit Accardo from harpies near Borderwatch Outpost and report to Phill.",
          prereqIds: ["mq-prologue-awakening"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Ordeals+of+a+New+Recruit"
        },
        {
          type: "quest",
          id: "sq-medicament-predicament",
          titlePt: "Medicament Predicament",
          titleEn: "Dilema Medicinal",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Melve · Flora (outside Runne's Apothecary)",
          giver: "Flora — little girl standing outside Runne's potion shop in Melve",
          cutoffLabel: "Starting Feast of Deception",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "In Melve, speak with little Flora in front of Runne's Apothecary; she asks for 1x Fruit Roborant.",
            "HOW TO GET IT: buy it ready-made inside Runne's shop behind her for 600G OR combine 1x Dried Fruit (combine 2x Ripened Fruit in the Combine menu) + 1x Greenwarish/Morningtide.",
            "Hand it to Flora — when you reach Vernworth and speak with her at her father's stall (Auriol), you get a permanent 20% shop discount AND the Chirurgeon's Tome (Pawn specialization)!"
          ],
          pitfalls: [],
          items: ["Fruit Roborant", "Chirurgeon's Tome"],
          summary: "Give 1x Fruit Roborant to Flora in Melve to secure a future discount + Tome in Vernworth.",
          prereqIds: ["mq-prologue-awakening"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Medicament+Predicament"
        },
        {
          type: "quest",
          id: "sq-nesting-troubles",
          titlePt: "Nesting Troubles",
          titleEn: "Problemas no Ninho",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Melve · Well Square (Lennart)",
          giver: "Lennart — in Melve's square during the day (after speaking with him at Tristan's Inn)",
          cutoffLabel: "Starting Feast of Deception",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "After speaking with Lennart at the inn during 'In Dragon's Wake', talk to him by the well in Melve's square about the saurian nest on the riverbank.",
            "Step 1: head down to the river, pick up the EXPLOSIVE BARRELS on the ground and throw them into the saurian nest (watch out for deep water!) until the area is clear, then return and tell Lennart.",
            "Step 2: Lennart asks you to go back to the nest and throw the POISON JARS scattered around into the egg nest — then talk to him one more time to finish!"
          ],
          pitfalls: [],
          items: [],
          summary: "Destroy the saurian nest in Melve in two trips (explosive barrels first, then poison jars).",
          prereqIds: ["mq-prologue-awakening"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Nesting+Troubles"
        },
        {
          type: "quest",
          id: "sq-brothers-brave-and-timid",
          titlePt: "Brothers Brave and Timid",
          titleEn: "Irmãos Corajoso e Tímido",
          category: "side",
          missable: true,
          highRisk: true,
          timed: true,
          shortGiver: "Melve · Outside Lennart's house (Ian)",
          giver: "Ian — standing outside Lennart's house in Melve",
          cutoffLabel: "Starting Feast of Deception (and SHORT DEADLINE once accepted — do not sleep!)",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "Speak with Ian in Melve — his brother (Norbert) went into the woods alone for herbs and is surrounded by wolves. DO NOT camp or sleep!",
            "Follow Ian immediately up the trail, defeat all wolves threatening Norbert, and escort both brothers back to Melve (if the dialogue doesn't wrap up on return, rest until morning at the inn and speak with them)."
          ],
          pitfalls: [
            "If you camp or sleep after accepting, Norbert dies and you lose the brothers' help later in 'Home Is Where the Hearth Is'!"
          ],
          items: [],
          summary: "Follow Ian right away to save Norbert from wolves near Melve.",
          prereqIds: ["mq-prologue-awakening"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Brothers+Brave+and+Timid"
        },
        {
          type: "quest",
          id: "mq-in-dragons-wake",
          titlePt: "In Dragon's Wake & One-Eyed Interloper",
          titleEn: "No Rastro do Dragão & Intruso de Um Olho Só",
          category: "main",
          missable: false,
          highRisk: false,
          timed: false,
          shortGiver: "Borderwatch (Warrick) -> Melve (Gregor) -> Vernworth",
          giver: "Warrick after resting at Borderwatch Outpost",
          cutoffLabel: null,
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "In Melve, examine the destroyed well in the square and talk to Lennart inside Tristan's Inn.",
            "IMPORTANT: before leaving, touch Melve's FIXED Portcrystal near the stables beside Ulrika's House to activate it on your map!",
            "Speak with Gregor near Melve's gate to march toward Vernworth; along the way help the soldiers defeat the Cyclops ('One-Eyed Interloper') and break the dam boulders to clear the road.",
            "Upon entering the capital Vernworth, immediately activate the FIXED Portcrystal outside the Vermund Grand Riftstone building!"
          ],
          pitfalls: [],
          items: [],
          summary: "Activate Melve's fixed Portcrystal, march with Gregor past the Cyclops, and activate Vernworth's crystal.",
          prereqIds: ["mq-prologue-awakening"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/In+Dragon's+Wake"
        },
        {
          type: "quest",
          id: "mq-seat-of-the-sovran",
          titlePt: "Seat of the Sovran (Grants the Eternal Ferrystone!)",
          titleEn: "Trono do Sovran (Entrega a Pedra Barca Eterna!)",
          category: "main",
          missable: false,
          highRisk: false,
          timed: false,
          shortGiver: "Vernworth · Captain Brant (Tavern at night)",
          giver: "Captain Brant — greets you at the gates and waits at the Stardrop Inn at night",
          cutoffLabel: null,
          guideStyle: "simple",
          prepare: [],
          steps: [
            "After the initial conversation at Vernworth's gates, wait until NIGHTFALL and enter the Stardrop Inn in the Merchant Quarter.",
            "Speak with Captain Brant and follow him into the private back room behind the counter to begin the capital storyline.",
            "AUTOMATIC REWARD: speaking with Brant during this quest places the 'Eternal Ferrystone' in your inventory — giving you INFINITE fast travel between Portcrystals without consuming regular Ferrystones!"
          ],
          pitfalls: [],
          items: ["Eternal Ferrystone"],
          summary: "Meet Captain Brant at night in Vernworth's tavern and receive the Eternal Ferrystone.",
          prereqIds: ["mq-in-dragons-wake"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Seat+of+the+Sovran"
        }
      ]
    },

    {
      id: "stage-2",
      shortLabel: "Act 2 · Vernworth",
      title: "Act 2 — Vernworth, Vocations & Brant's Investigations",
      subtitle: "Unlock vocations, Maister's Teachings, and watch out for Cutoff #1",
      entries: [
        {
          type: "quest",
          id: "sq-claw-them-into-shape",
          titlePt: "Claw Them Into Shape (Sets up Warrior Maister + Guardian's Tome)",
          titleEn: "Entrar em Forma (Prepara Mestre de Guerreiro + Tomo do Guardião)",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Moonglow Garden (night) -> Vernworth (Humphrey) · Beren",
          giver: "Beren — tent at Moonglow Garden at night (west of Borderwatch Outpost, after starting 'In Dragon's Wake')",
          cutoffLabel: "Entering the Post-Game ('Legacy')",
          guideStyle: "detailed",
          prepare: [
            "3x One-handed swords of any kind (the Borderwatch Outpost vendor sells them for 850G each, or use looted swords)",
            "You can start and hand in the 3 swords in Act 1, but recruit Humphrey is only found in Vernworth!"
          ],
          steps: [
            "HOW TO FIND BEREN: follow the road west/southwest out of Borderwatch Outpost, turn north at the campsite near the bridge to reach Beren's Tent at Moonglow Garden at NIGHT (if he isn't there, talk to him at Borderwatch Outpost's training grounds first, then rest until night).",
            "OBJECTIVE 1 — 3 SWORDS: hand over any 3 one-handed swords to Beren (you can buy 3 cheap ones for 850G each at Borderwatch Outpost).",
            "OBJECTIVE 2 — RECRUIT IN VERNWORTH: in Vernworth's Merchant Quarter, walk southeast of Clovis's Barberie (near the Vocation Guild / Grand Riftstone) until young Humphrey approaches you — choose 'Tell him about Beren'.",
            "SPARRING DUEL: return to Beren at his tent at night (he takes you to the training ring). Your goal is to PUSH or THROW Beren out of the ring (stagger and grab/toss him, or use Fighter's Shield Bash — do NOT just keep chipping his HP!). Even if you lose or step out of bounds, the quest still advances.",
            "MANDATORY FINAL STEP (GOBLIN ATTACK): right after the duel, soldier Eli warns of a Goblin attack. FOLLOW BEREN west out of camp, defeat the Goblins along the way toward the campsite/rope bridge, and reach the wounded soldier to complete the quest (1,200 XP, 4,500G, and Guardian's Tome, which prevents oxcart ambushes!)."
          ],
          pitfalls: [
            "Humphrey is in Vernworth (near Clovis's Barberie), NOT at Borderwatch Outpost.",
            "Do not leave after the duel: you must follow Beren after the Goblins to the wounded soldier to finish and unlock 'Beren's Final Lesson'."
          ],
          items: ["Guardian's Tome"],
          summary: "Give 3 swords to Beren at night, recruit Humphrey in Vernworth, spar in the ring, and follow Beren against the Goblins.",
          prereqIds: ["mq-in-dragons-wake"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Claw+Them+Into+Shape"
        },
        {
          type: "quest",
          id: "sq-vocation-frustration",
          titlePt: "Vocation Frustration (Unlocks Warrior & Sorcerer)",
          titleEn: "Frustração de Vocação (Desbloqueia Guerreiro e Feiticeiro)",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Vernworth · Vocation Guild (Klaus)",
          giver: "Klaus — Vernworth Vocation Guild counter (after Seat of the Sovran)",
          cutoffLabel: "Completing 'Feast of Deception'",
          guideStyle: "detailed",
          prepare: ["Tip: pair this with Captain Brant's 'Monster Culling', which also sends you to Trevo Mine!"],
          steps: [
            "Speak with Klaus at the Vocation Guild and stop by Roderick's Smithy in the square to mark Trevo Mine on your map.",
            "Head west to Trevo Mine and loot 1x Greatsword and 1x Archistaff from the chests inside (any Greatsword and Archistaff bought or found also work!).",
            "Hand both over to Klaus at the Guild to immediately unlock the Warrior and Sorcerer vocations (plus 7,500G)."
          ],
          pitfalls: [],
          items: ["Greatsword", "Archistaff"],
          summary: "Deliver a Greatsword and an Archistaff to Klaus to unlock Warrior and Sorcerer.",
          prereqIds: ["mq-seat-of-the-sovran"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Vocation+Frustration"
        },
        {
          type: "quest",
          id: "sq-ornate-box",
          titlePt: "The Ornate Box",
          titleEn: "A Caixa Ornamentada",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Vernworth · Merchant Quarter (Auriol / Sven)",
          giver: "Sven — arguing at Auriol's stall in the northeast Merchant Quarter (near Roderick's Smithy)",
          cutoffLabel: "Completing 'Feast of Deception'",
          guideStyle: "detailed",
          prepare: ["1,000G (or 800G if you helped Flora in 'Medicament Predicament'!)"],
          steps: [
            "Watch young Sven's conversation at merchant Auriol's stall in Vernworth's market.",
            "BEST CHOICE: buy the Ornate Box yourself from Auriol for 1,000G (800G with discount) and give the box to Sven (DO NOT just give him gold!).",
            "Over the next few days, talk to Sven sitting by the Merchant Quarter fountain a few times (waiting 1 day between chats) to collect every reward: 1x Jasper, Ring of Accrual, 1x Ferrystone, Courtly Tunic, Courtly Breeches, and 4,000G!"
          ],
          pitfalls: [],
          items: ["Ornate Box", "Ring of Accrual", "Courtly Tunic", "Courtly Breeches", "Ferrystone"],
          summary: "Buy the Ornate Box for Sven and chat with him over several days for the Ring of Accrual & free Courtly attire.",
          prereqIds: ["mq-in-dragons-wake"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/The+Ornate+Box"
        },
        {
          type: "quest",
          id: "sq-a-place-to-call-home",
          titlePt: "A Place to Call Home (Your Own House in Vernworth)",
          titleEn: "Um Lugar para Chamar de Lar (Casa Própria em Vernworth)",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Vernworth · Common Quarter behind the inn (Mildred)",
          giver: "Mildred — standing outside a house behind the Stardrop Inn in the Common Quarter",
          cutoffLabel: "Buy before 'A New Godsway' (required for 'Crossing in Shadow')",
          guideStyle: "detailed",
          prepare: ["20,000G at the end of the 7 days to purchase the house (saves all future Vernworth inn fees!)"],
          steps: [
            "Speak with Mildred in the Common Quarter; agree to house-sit for 7 days (you can already sleep there for free and use your storage chest!).",
            "After 7 in-game days pass, return to the front door and talk to Mildred.",
            "Agree to buy the house for 20,000G to own it permanently (sleeping there counts as an Inn save and unlocks future quests!)."
          ],
          pitfalls: [],
          items: [],
          summary: "House-sit for Mildred for 7 days, then buy the Vernworth home for 20,000G.",
          prereqIds: ["mq-in-dragons-wake"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/A+Place+to+Call+Home"
        },
        {
          type: "quest",
          id: "sq-gift-of-the-bow",
          titlePt: "Gift of the Bow",
          titleEn: "Presente do Arco",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Vernworth · Glyndwr (outside Roderick's Smithy)",
          giver: "Glyndwr — elf admiring bows outside Roderick's Smithy",
          cutoffLabel: "Entering the Post-Game ('Legacy')",
          guideStyle: "detailed",
          prepare: [
            "1x Human-made bow (buy the cheapest one at Roderick's Smithy right next door!)",
            "Switch your Arisen's vocation to Archer at the Guild before heading to the ruins"
          ],
          steps: [
            "Give any standard human bow to the elf Glyndwr outside Roderick's Smithy.",
            "Switch your vocation to Archer, travel to the Mountain Ruins (northwest of Vernworth, near Trevo Mine), and speak with him.",
            "Aim and loose an arrow at the hanging target ahead, then talk to Glyndwr again to finish (rewards 8,500G + Ring of Proximity)."
          ],
          pitfalls: [],
          items: [],
          summary: "Give a human bow to Glyndwr and demonstrate a shot as an Archer at the ruins.",
          prereqIds: ["mq-in-dragons-wake"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Gift+of+the+Bow"
        },
        {
          type: "quest",
          id: "sq-a-trial-of-archery",
          titlePt: "A Trial of Archery (Portcrystal #2 + Archer Maister Skill)",
          titleEn: "Um Teste de Arquearia (Portacristal #2 + Habilidade Mestra de Arqueiro)",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Vernworth · Glyndwr -> Sacred Arbor",
          giver: "Glyndwr — outside Roderick's Smithy (a few days after Gift of the Bow)",
          cutoffLabel: "Short deadline once Doireann's rescue begins! Available until 'Legacy'",
          guideStyle: "detailed",
          prepare: [
            "Hire 1 Pawn from a Riftstone with the 'Woodland Wordsmith' specialization so you can understand the elves!",
            "Bring 1 portable Portcrystal if you want to place one near Sacred Arbor (it has NO fixed Portcrystal before the Post-Game!)"
          ],
          steps: [
            "Speak with Glyndwr in Vernworth and meet him at the northern trailhead leading to Sacred Arbor.",
            "Escort him to Sacred Arbor (tip: place 1 portable Portcrystal nearby — Sacred Arbor's permanent crystal only unlocks in the Post-Game!).",
            "Follow Glyndwr and leader Taliesin into the Ancestral Chamber and quickly defeat the Ogre to rescue Doireann (if the Ogre grabs her, strike its head/arm to make it drop her!).",
            "Speak with Glyndwr and Taliesin to finish and earn 16,000G, Repeller Bow, and Portable Portcrystal #2!",
            "ARCHER MAISTER SKILL: speak with Taliesin again in Sacred Arbor (gift 1–2 bunches of flowers if he doesn't hand it over right away) to receive the scroll 'Hunter's Secret' (Heavenly Shot) — remember to USE it in your inventory!"
          ],
          pitfalls: [
            "Once you accept rescuing Doireann in the Ancestral Chamber, DO NOT sleep or leave the area, or the Ogre will kill her!"
          ],
          items: ["Portcrystal", "Hunter's Secret"],
          summary: "Escort Glyndwr to Sacred Arbor, save Doireann from the Ogre, and claim Portcrystal #2 + Maister skill.",
          prereqIds: ["sq-gift-of-the-bow"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/A+Trial+of+Archery"
        },
        {
          type: "quest",
          id: "sq-the-heel-of-history",
          titlePt: "The Heel of History (Unlocks the Magistrate's Library)",
          titleEn: "O Calcanhar da História (Libera Biblioteca do Magistrado)",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Vernworth Slums · Kendrick",
          giver: "Kendrick — priest outside the Gracious Hand in the Slums",
          cutoffLabel: "Mandatory BEFORE freeing Waldhar in 'The Caged Magistrate'! Closes at 'Legacy'",
          guideStyle: "detailed",
          prepare: ["1,000G and 1 non-rotten food item of any kind to donate"],
          steps: [
            "In the Vernworth Slums, talk to Kendrick and make both donations in a row (1,000G and 1 fresh food item) until he asks for help finding the boy Malcolm.",
            "Speak with the 3 children in the Slums (Harvey, Rick, and Aimee) and return to Kendrick — he opens the Gracious Hand Vaults.",
            "Descend into the underground ruins (break the latch on the iron door to open a shortcut!) until you find Malcolm and the lost grand library."
          ],
          pitfalls: [
            "Complete this quest BEFORE trying to free Magistrate Waldhar from his cell, otherwise he refuses to leave prison!"
          ],
          items: [],
          summary: "Donate to Kendrick in the Slums and find Malcolm to open the underground library.",
          prereqIds: ["mq-seat-of-the-sovran"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/The+Heel+of+History"
        },
        {
          type: "quest",
          id: "mq-brant-early-trio",
          titlePt: "Brant's Investigations: Monster Culling (Portcrystal #1!), Disa's Plot & The Caged Magistrate",
          titleEn: "Investigações de Brant: Expurgo de Monstros (Portacristal #1!), Plano de Disa e O Magistrado Enjaulado",
          category: "main",
          missable: false,
          highRisk: false,
          timed: false,
          shortGiver: "Vernworth · Captain Brant (Tavern at night)",
          giver: "Captain Brant — Stardrop Inn at night",
          cutoffLabel: null,
          guideStyle: "detailed",
          prepare: ["Marcher's Armor set (chest in the well near the gaol tower or castle guardhouse) to walk around the castle at night safely"],
          steps: [
            "1) Monster Culling (PORTCRYSTAL #1!): clear the monsters at all 3 marked spots (Trevo Mine, Harve Village, and the eastern camp). Reporting back to Brant rewards Portable Portcrystal #1!",
            "2) Disa's Plot: at NIGHT, equip the Marcher's Armor, head up to the 2nd floor of Vernworth Castle, enter Disa's quarters, grab the Torn Letter on her desk, and bring it to Brant.",
            "3) The Caged Magistrate: using the Gaol Key given by Brant (and guard disguise), head down into the gaol tower, unlock Waldhar's cell, tell him about the Gracious Hand Vaults library, and escort him out past the guards.",
            "IMPORTANT: visit Waldhar afterward in the underground library to receive the grimoire 'Towering Earth'!"
          ],
          pitfalls: [],
          items: ["Portcrystal", "Gaol Key", "Towering Earth"],
          summary: "Complete Brant's first 3 quests (earns Portcrystal #1 on the 1st!) and get Towering Earth from Waldhar.",
          prereqIds: ["mq-seat-of-the-sovran", "sq-the-heel-of-history"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/The+Caged+Magistrate"
        },
        {
          type: "quest",
          id: "sq-scaly-invaders",
          titlePt: "Scaly Invaders",
          titleEn: "Invasores Escamosos",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Harve Village · Fyoran (after Monster Culling)",
          giver: "Fyoran — approaches you as you exit Stormwind Cave in Harve after 'Monster Culling'",
          cutoffLabel: "Entering the Post-Game ('Legacy') — do it now to unlock 'Trouble on the Cape'",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "In Harve Village (activate the FIXED Portcrystal on the southwest tip near the beach!), after clearing the monsters in 'Monster Culling', Fyoran asks for help against more saurians.",
            "Defeat all saurians in the village, talk to Fyoran, and LEAVE the village for 2 to 3 days.",
            "Return to Harve Village, protect the villagers by defeating the second wave of saurians, and speak with Fyoran (5,000G + 6x Saurian Scale)."
          ],
          pitfalls: [],
          items: [],
          summary: "Clear both waves of saurians in Harve Village for Fyoran (return after 2–3 days).",
          prereqIds: ["mq-brant-early-trio"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Scaly+Invaders"
        },
        {
          type: "quest",
          id: "sq-oxcart-courier",
          titlePt: "Oxcart Courier",
          titleEn: "Correio de Carroça",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Vernworth · North Oxcart Station (Donovan)",
          giver: "Donovan — by the north oxcart stop in Vernworth (bound for Melve)",
          cutoffLabel: "Completing 'Feast of Deception' (and time-sensitive once accepted)",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "Speak with Donovan at Vernworth's north oxcart station — he hands you a letter to deliver to Lennart in Melve.",
            "Head to Melve (if the dragon attacks in 'Readvent of Calamity', wait out the fight), deliver the letter to Lennart in the ruined part of town during the day, and report back to Donovan in Vernworth (5,000G)."
          ],
          pitfalls: [],
          items: [],
          summary: "Deliver Donovan's letter to Lennart in Melve and report back in Vernworth.",
          prereqIds: ["mq-seat-of-the-sovran"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Oxcart+Courier"
        },
        {
          type: "quest",
          id: "sq-readvent-of-calamity",
          titlePt: "Readvent of Calamity (Unlocks Mystic Spearhand + Fighter Maister + Guardian's Tome)",
          titleEn: "Retorno da Calamidade (Libera Lanceiro Místico + Mestre de Lutador + Tomo Guardião)",
          category: "side",
          missable: true,
          highRisk: true,
          timed: true,
          shortGiver: "Melve · Dragon Attack -> Sigurd & Lennart",
          giver: "Return to Melve after completing at least 1 of Brant's investigations",
          cutoffLabel: "Completing 'Feast of Deception' (mandatory for Ulrika's romance!)",
          guideStyle: "detailed",
          prepare: ["1x Wakestone (in case Ian, Norbert, or any villager dies during the dragon attack!)"],
          steps: [
            "Upon returning to Melve during the day, a pustule-covered Lesser Dragon attacks the town: strike the glowing pustules until you drop half of its 1st health bar and drive it off!",
            "1ST CRITICAL REWARD (MYSTIC SPEARHAND): right after the fight, speak in the square with the hooded duospear warrior Sigurd ('Ask about his fighting style') to unlock the Mystic Spearhand vocation immediately!",
            "2ND CRITICAL REWARD (FIGHTER + GUARDIAN): you also earn the 'Guardian's Tome', and speaking with Lennart (raise affinity if needed during the steps below) grants the Fighter Maister scroll 'Soldier's Code' (Riotous Fury) — USE it in your inventory!",
            "Leave Melve and let 1 day pass -> return to the bedroom on the right side of Ulrika's House to spend the night -> watch the cutscene next morning -> travel to Harve Village to speak with Ulrika -> RETURN TO MELVE and tell Lennart at Ulrika's old house that she is safe!"
          ],
          pitfalls: [
            "If Ian or Norbert die during the attack and you don't revive them with a Wakestone, you won't have their help in 'Home Is Where the Hearth Is'!"
          ],
          items: ["Soldier's Code", "Guardian's Tome"],
          summary: "Drive off the dragon in Melve, unlock Mystic Spearhand with Sigurd, visit Ulrika in Harve, and inform Lennart.",
          prereqIds: ["mq-seat-of-the-sovran"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Readvent+of+Calamity"
        },
        {
          type: "quest",
          id: "sq-trouble-on-the-cape",
          titlePt: "Trouble on the Cape",
          titleEn: "Problemas no Cabo",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Harve Village · Ulrika / Fyoran",
          giver: "Harve Village (when you see Jonas, Fyoran, and Ulrika arguing after 'Scaly Invaders' + 'Readvent of Calamity')",
          cutoffLabel: "Completing 'Feast of Deception'",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "In Harve Village, approach Jonas, Fyoran, and Ulrika arguing: villager Zoran is trapped inside Stormwind Cave.",
            "Enter the cave with Ulrika and the guards, fight to the back to defeat the saurians surrounding Zoran, and escort him alive back to Harve Village (6,500G + 1x Ferrystone — Ulrika becomes Harve's leader!)."
          ],
          pitfalls: [],
          items: ["Ferrystone"],
          summary: "Rescue Zoran inside Stormwind Cave in Harve Village alongside Ulrika.",
          prereqIds: ["sq-scaly-invaders", "sq-readvent-of-calamity"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Trouble+on+the+Cape"
        },
        {
          type: "quest",
          id: "sq-berens-final-lesson",
          titlePt: "Beren's Final Lesson (Sets up Warrior Maister)",
          titleEn: "A Última Lição de Beren (Prepara Mestre de Guerreiro)",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Moonglow Garden · Beren",
          giver: "Beren — tent at Moonglow Garden (after Claw Them Into Shape)",
          cutoffLabel: "Entering the Post-Game ('Legacy')",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "Return to Beren's tent at Moonglow Garden: during the cutscene about his transfer, a Cyclops attacks the camp.",
            "Defeat the Cyclops alongside Beren and the recruits, camp 1 day at the nearby campfire, and speak with Beren again to receive 4,500G + Lifetaker greatsword before he departs for Battahl.",
            "WARRIOR MAISTER SKILL: when you cross the border into Battahl in Act 3, visit 'Beren's Childhood Home' (just south of the gate) and speak with him to receive 'Champion's Fable' (Arc of Might)!"
          ],
          pitfalls: [],
          items: ["Champion's Fable"],
          summary: "Defeat the Cyclops with Beren and say farewell after 1 day to unlock the Warrior Maister skill in Battahl.",
          prereqIds: ["sq-claw-them-into-shape", "mq-seat-of-the-sovran"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Beren's+Final+Lesson"
        },
        {
          type: "quest",
          id: "sq-a-magisterial-amenity",
          titlePt: "A Magisterial Amenity",
          titleEn: "Uma Amenidade Magistral",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Gracious Hand's Vaults · Magistrate Waldhar",
          giver: "Magistrate Waldhar — underground library in the Slums (a few days after rescuing him)",
          cutoffLabel: "Entering the Post-Game ('Legacy')",
          guideStyle: "detailed",
          prepare: ["Go during the DAY so you can enter freely without Courtly attire (or wear Courtly Tunic + Breeches at night)."],
          steps: [
            "A few days after sending Waldhar to the Gracious Hand's Vaults library, speak with him inside — he asks for his confiscated spectacles.",
            "Head during the DAY to Vernworth Hall (the masquerade building in the palace grounds) and enter the storeroom in the SOUTHWEST corner to pick up the Ornate Spectacles from the shelf.",
            "Return the Ornate Spectacles to Waldhar in the Vaults to receive the tome 'Winter's Path'."
          ],
          pitfalls: [],
          items: ["Ornate Spectacles"],
          summary: "Grab the Ornate Spectacles from the Vernworth Hall storeroom (best by day) and return them to Waldhar.",
          prereqIds: ["mq-brant-early-trio"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/A+Magisterial+Amenity"
        },
        {
          type: "quest",
          id: "mq-the-nameless-village",
          titlePt: "The Nameless Village (2 Thief Maister Skills!)",
          titleEn: "A Vila Sem Nome (2 Habilidades Mestras de Ladrão!)",
          category: "main",
          missable: false,
          highRisk: false,
          timed: false,
          shortGiver: "Vernworth · Captain Brant -> Far East",
          giver: "Captain Brant ('Tell me about the false Sovran' at the tavern at night)",
          cutoffLabel: null,
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "Follow the road to the far EAST of Vermund and cross the broken bridge to reach The Nameless Village.",
            "Head up to the Old Noble Manor at the top of the hill. FIRST speak repeatedly with Flaude inside the manor until he hands you 'Legend's Opus' (1st Thief Maister skill: Blades of the Pyre)!",
            "Exit the manor and circle around the back/side to climb down the hidden ladder inside a hole in the ground.",
            "Cross the seesaws and underground platforms by timing your jumps carefully.",
            "In the final chamber, speak with the true Maister Srail to receive the evidence letter about the false Sovran AND the 'Pilferer's Handbook' (2nd Thief Maister skill: Formless Feint — automatic dodge!). USE both scrolls in your inventory and report back to Brant."
          ],
          pitfalls: [
            "Speak with Flaude inside the manor BEFORE descending underground to make sure you get the 1st scroll!"
          ],
          items: ["Legend's Opus", "Pilferer's Handbook"],
          summary: "Collect both Thief Maister scrolls (Flaude & Srail) and the proof in The Nameless Village.",
          prereqIds: ["mq-seat-of-the-sovran"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/The+Nameless+Village"
        },
        {
          type: "quest",
          id: "mq-the-stolen-throne",
          titlePt: "The Stolen Throne & Masked Correspondence",
          titleEn: "O Trono Roubado & Correspondência Mascarada",
          category: "main",
          missable: false,
          highRisk: false,
          timed: false,
          shortGiver: "Vernworth · Captain Brant & Sven -> Masquerade at night",
          giver: "Captain Brant (tavern at night) + Sven (2nd floor bedroom in the castle)",
          cutoffLabel: null,
          guideStyle: "detailed",
          prepare: ["Courtly Tunic + Courtly Breeches + Eventide Mask (given by Brant)"],
          steps: [
            "(Bonus side quest — Masked Correspondence): if you completed 'The Ornate Box', visit Sven in his 2nd floor bedroom at Vernworth Castle before the masquerade — he asks you to deliver a letter to Lord Patrick inside the ball (blue cape and gold mask; rewards 6,000G + Onyx when you return to Sven!).",
            "At NIGHT, equip Courtly Tunic + Courtly Breeches + Eventide Mask and enter Vernworth Hall (masquerades happen every other night).",
            "Deliver Sven's letter to Lord Patrick in the main hall, then walk along the curved back wall to find the hidden stone secret passage leading to the Rose Chateau.",
            "Watch the scene with Wilhelmina, then report back to Sven (if you took his letter) and Captain Brant."
          ],
          pitfalls: [],
          items: ["Eventide Mask"],
          summary: "Enter the masquerade at night, deliver Sven's letter to Lord Patrick, and find the secret door.",
          prereqIds: ["mq-seat-of-the-sovran"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/The+Stolen+Throne"
        },
        {
          type: "quest",
          id: "mq-an-unsettling-encounter",
          titlePt: "An Unsettling Encounter",
          titleEn: "Um Encontro Perturbador",
          category: "main",
          missable: false,
          highRisk: false,
          timed: false,
          shortGiver: "Vernworth · Captain Brant -> Allard's Quarters at night",
          giver: "Captain Brant — Stardrop Inn at night",
          cutoffLabel: null,
          guideStyle: "detailed",
          prepare: ["Marcher's Armor (makes walking through the castle at night much easier)"],
          steps: [
            "Accept the quest from Brant at night and enter Vernworth Castle (guard Sonia guides you to the watchroom).",
            "Head up to the 2nd floor corridor outside Allard's Chambers: WAIT hidden outside until Allard leaves while talking to a guard!",
            "Slip into the empty room and examine the suspicious wall at the back to open the secret room and grab the Battahli-Crested Letter.",
            "Jump out the open window in the automatic cutscene: Wilhelmina helps you evade the guards (mandatory to unlock her future quest!). Report back to Brant."
          ],
          pitfalls: [],
          items: ["Battahli-Crested Letter"],
          summary: "Infiltrate the secret room in Allard's quarters at night, escape with Wilhelmina, and report to Brant.",
          prereqIds: ["mq-brant-early-trio", "mq-the-stolen-throne"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/An+Unsettling+Encounter"
        },
        {
          type: "quest",
          id: "sq-the-arisens-shadow",
          titlePt: "The Arisen's Shadow",
          titleEn: "A Sombra do Nascen",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Vernworth · Merchant Quarter (hooded stalker)",
          giver: "Automatic while walking in Vernworth — your Pawns warn you about a hooded spy",
          cutoffLabel: "Completing 'Feast of Deception'",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "While walking through Vernworth's Merchant Quarter after progressing with Brant, a spy named Bermudo will start tailing you and flee if spotted.",
            "Sprint after him and press the GRAB button to tackle him. Refuse his bribe, inform Captain Brant at night, and return after a few days to collect 4,000G."
          ],
          pitfalls: [],
          items: [],
          summary: "Tackle the spy tailing you in Vernworth and turn him over to Captain Brant.",
          prereqIds: ["mq-seat-of-the-sovran"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/The+Arisen's+Shadow"
        },
        {
          type: "quest",
          id: "sq-a-beggars-tale",
          titlePt: "A Beggar's Tale",
          titleEn: "Um Conto de Mendigo",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Vernworth · Market Statue (Benton / Albert)",
          giver: "Benton — near the market statue listening to beggar Albert during the day",
          cutoffLabel: "Entering the Post-Game ('Legacy')",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "In the morning/noon, listen to Albert in the market square and talk to Benton beside you.",
            "ALBERT'S EXACT ROUTINE: in the afternoon he goes to Walter's Tavern (Slums, near the beach); at DUSK, follow him when he leaves the tavern and runs to the house in the bottom-right corner of the Common Quarter against the city wall.",
            "Wait a few moments outside until he leaves for the Noble Quarter: step through the unlocked door and pick up the Beggar's Garb on the floor!",
            "DELIVERY CHOICE (return after ~2 days to see the outcome): 1) Give to Hilda at Baldwin's Estate (Noble Quarter, behind the chapel) = 3x Onyx (best peaceful ending!); 2) Return to Albert = 5,000G; 3) Give to Celina (Slums) = tragic ending."
          ],
          pitfalls: [],
          items: ["Beggar's Garb"],
          summary: "Follow Albert to the Common Quarter house at dusk and deliver the Beggar's Garb to Hilda (3x Onyx).",
          prereqIds: ["mq-in-dragons-wake"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/A+Beggar's+Tale"
        },
        {
          type: "quest",
          id: "sq-house-of-the-blue-sunbright",
          titlePt: "The Gift of Giving & House of the Blue Sunbright",
          titleEn: "O Dom de Doar & Casa do Brilho do Sol Azul",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Slums -> Townsend Estate · Daphne / Sebastian",
          giver: "Daphne (girl in the Slums) -> maid Diana on the stairs down to the Slums",
          cutoffLabel: "Entering the Post-Game ('Legacy')",
          guideStyle: "detailed",
          prepare: [
            "For 'The Gift of Giving' (Daphne's 4 requests): 1 Bunch of Flowers, 1 Silver Ore, 2 Gold Ore, and 5x Detoxifying Decoction.",
            "For Sebastian to survive 'House of the Blue Sunbright': 1x Freakish Eye (or Cyclops's Rugged Bone — NEVER give meat!), 1x Detoxifying Decoction, and 1x Wakestone Shard."
          ],
          steps: [
            "1) 'The Gift of Giving': talk to Daphne in the Slums (near the Gracious Hand) and hand over in stages: 1x Bunch of Flowers -> 1x Silver Ore -> (wait a few days) -> 2x Gold Ore -> 5x Detoxifying Decoction (rewards Golden Trove Beetle!).",
            "2) 'House of the Blue Sunbright': walking down the stairs toward the Slums, Diana invites you to Townsend Estate (Noble Quarter). Escort Daphne to the manor to stand in for young Sebastian.",
            "CRITICAL FOR HIS SURVIVAL: give Sebastian 1x Freakish Eye (or Rugged Bone) + 1x Detoxifying Decoction + 1x Wakestone Shard before his trip to Melve! Return to the estate later to finish."
          ],
          pitfalls: [
            "Giving the wrong items (such as Meat) or skipping a medicine causes Sebastian to suffer a fatal ambush on the road!"
          ],
          items: ["Freakish Eye", "Detoxifying Decoction", "Wakestone Shard", "Golden Trove Beetle"],
          summary: "Complete Daphne's 4 requests and give the 3 right items to Sebastian at Townsend Estate.",
          prereqIds: ["mq-in-dragons-wake"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/House+of+the+Blue+Sunbright"
        },
        {
          type: "quest",
          id: "sq-saint-of-the-slums",
          titlePt: "Saint of the Slums",
          titleEn: "Santa das Favelas",
          category: "side",
          missable: true,
          highRisk: true,
          timed: true,
          shortGiver: "Vernworth Slums · Abbess Elena",
          giver: "Abbess Elena — outside the Gracious Hand in the Slums",
          cutoffLabel: "Entering the Post-Game ('Legacy') — short deadline once investigating patients!",
          guideStyle: "detailed",
          prepare: ["3x Miasmite (dropped by Phantoms that spawn at NIGHT on roads outside town)"],
          steps: [
            "Give 3x Miasmite to Elena at the Gracious Hand, take the tour inside, and agree to investigate what patient Lubomir asked for.",
            "At NIGHT (the basement door unlocks), head into the infirmary basement and collect the Treatment Records and Unlabeled Medicine — SHOW both to Lubomir upstairs first!",
            "Speak with former patients Jehan and Bruno beside Walter's Tavern (Slums) -> wait for NIGHT and go to the east side of the Market Square to catch Elena meeting a suspect.",
            "Bring the Unlabeled Medicine to physician Dr. Radcliff in Checkpoint Rest Town (up the hill in town), wait 1 day on a bench, hear his verdict, return to the Gracious Hand basement, and GRAB Elena to arrest her (11,000G)!"
          ],
          pitfalls: [
            "Do not skip talking to Lubomir/Jehan/Bruno and spying on the night meeting before arresting Elena!"
          ],
          items: ["Miasmite", "Unlabeled Medicine"],
          summary: "Gather basement proof at night, catch Elena at the market, consult Radcliff in Checkpoint Rest Town, and arrest her.",
          prereqIds: ["mq-seat-of-the-sovran", "sq-the-heel-of-history"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Saint+of+the+Slums"
        },
        {
          type: "quest",
          id: "sq-till-death-do-us-part",
          titlePt: "Till Death Do Us Part (Portcrystal #3 Right Nearby!)",
          titleEn: "Até que a Morte nos Separe (Portacristal #3 ao Lado!)",
          category: "side",
          missable: true,
          highRisk: true,
          timed: true,
          shortGiver: "Vernworth · Noble Quarter (Oswald -> Margit)",
          giver: "Hear the rumor about Ser Ludolph (Oswald/messenger) and speak with Margit in the Noble Quarter",
          cutoffLabel: "SHORT DEADLINE (hourglass) — rush without sleeping! Available until 'Legacy'",
          guideStyle: "detailed",
          prepare: ["1x Wakestone just in case (if Gregor falls against the Dullahan)"],
          steps: [
            "After hearing the rumor about Ser Ludolph, speak with Margit in the Noble Quarter and TELL her about Ser Ludolph's plot (do not stay silent, or Gregor dies!).",
            "HEAD OUT IMMEDIATELY (do not sleep!) to the Misty Marshes in the northwest (Illdoers' Resting Place) and help Ser Gregor against the headless knight (Dullahan) — just deplete half of its HP to make it flee!",
            "UNMISSABLE BONUS RIGHT NEARBY: climb up to the Forested Griffin's Nest on the southern edge of the Misty Marshes to pick up Portable Portcrystal #3 off the ground! Then report back to Margit in Vernworth (5,000G + sword + shield)."
          ],
          pitfalls: [
            "Staying silent with Margit or sleeping before heading to the marshes causes Gregor's death!"
          ],
          items: ["Portcrystal"],
          summary: "Warn Margit, save Ser Gregor from the Dullahan in Misty Marshes, and grab Portcrystal #3 at the Griffin's Nest.",
          prereqIds: ["mq-brant-early-trio"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Till+Death+Do+Us+Part"
        },
        {
          type: "quest",
          id: "sq-home-is-where-the-hearth-is",
          titlePt: "Home Is Where the Hearth Is",
          titleEn: "Lar é Onde Está o Coração",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Melve -> Harve Village · Lennart / Ulrika",
          giver: "Return to Melve after completing 'Readvent of Calamity', 'Trouble on the Cape', and 'An Unsettling Encounter'",
          cutoffLabel: "Completing 'Feast of Deception'",
          guideStyle: "detailed",
          prepare: ["5,000G to bribe the gate guard + 4 common swords in your pack (saves raiding the storeroom!)"],
          steps: [
            "Approach Melve's blockaded gate and pay 5,000G to the guard.",
            "Head up to Ulrika's old house and hand 4 common swords to Lennart (or loot the northeast storeroom chests — if you saved Ian and Norbert in Act 1, Ian distracts the guards!).",
            "Help the villagers defeat the soldiers in the square, then visit Ulrika in Harve Village to finish (12,000G + Ring of Assurance + night pier scene with Ulrika!)."
          ],
          pitfalls: [],
          items: [],
          summary: "Deliver 4 swords to Lennart to liberate Melve and visit Ulrika in Harve Village.",
          prereqIds: ["sq-readvent-of-calamity", "sq-trouble-on-the-cape", "mq-an-unsettling-encounter"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Home+Is+Where+the+Hearth+Is"
        },
        {
          type: "quest",
          id: "sq-tolled-to-rest",
          titlePt: "Tolled to Rest (Grants 'Nation's Death Knell' Grimoire!)",
          titleEn: "Dobrando pelo Descanso (Dá o Grimório 'Dobrando os Sinos'!)",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Ancient Battleground · Oskar",
          giver: "Oskar — under attack at the southern entrance of the Ancient Battleground (northeast of Checkpoint Rest Town)",
          cutoffLabel: "Do this immediately when you meet Oskar so he doesn't die! Closes at 'Legacy'",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "On the road leading up to the Ancient Battleground (northwest of Harve / northeast of Checkpoint Rest Town), rescue Oskar from the monsters right away.",
            "Escort Oskar through the skeleton-filled fortress (smash their skulls on the ground!) up to the bell chapel.",
            "When Oskar rings the bell, pick up the unique grimoire 'Nation's Death Knell' near the bell — if you already grabbed it earlier, show it to him — and use the Ancient Battleground Key on the locked door right next to it (2,200G + Ferrystone + Infernal Edge!)."
          ],
          pitfalls: [],
          items: ["Nation's Death Knell", "Ancient Battleground Key", "Ferrystone"],
          summary: "Escort Oskar to the bell at the Ancient Battleground for Nation's Death Knell and the chest key.",
          prereqIds: [],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Tolled+to+Rest"
        },
        {
          type: "quest",
          id: "sq-spellbound-and-appraisal",
          titlePt: "The Sorcerer's Appraisal & Spellbound (3 Maister Skills: Sorcerer & Mage!)",
          titleEn: "Avaliação do Feiticeiro & Enfeitiçada (3 Habilidades Mestras: Feiticeiro e Mago!)",
          category: "side",
          missable: true,
          highRisk: true,
          timed: true,
          shortGiver: "Checkpoint Rest Town (Myrddin) & North of Melve (Trysha/Eini)",
          giver: "Myrddin (manor in Checkpoint Rest Town in Courtly attire) & Trysha (Eini's Home, north of Melve)",
          cutoffLabel: "Entering the Post-Game ('Legacy') — DO MYRDDIN FIRST!",
          guideStyle: "detailed",
          prepare: [
            "EXACT LOCATION OF ALL 5 GRIMOIRES: 1) 'Let There Be Light' = 2nd floor table inside Myrddin's manor in Checkpoint Rest Town — CLIMB the broken wall to the right outside the house and hop onto the balcony (entering through the front door makes him hostile!); 2) 'Fulminous Shield' = buy from merchant Dudley at the entrance of MELVE for 5,000G; 3) 'Towering Earth' = given by Waldhar in the Gracious Hand Vaults; 4) 'Nation's Death Knell' = from 'Tolled to Rest'; 5) 'Howling Blizzard' (and a 2nd copy of Nation's Death Knell) = chest on the 2nd floor of Waterfall Cave (northeast of Borderwatch / Melve — beware, a Lich spawns when opened!).",
            "FORGERY COST: Ibrahim (Checkpoint Rest Town) charges 6,000G and takes 1 day per forged book!"
          ],
          steps: [
            "STEP 1 — FORGE 3 BOOKS AT IBRAHIM'S: have 3 forged copies made (6,000G and 1 day each; keep the forgeries separated from the originals in storage so you don't mix them up!).",
            "STEP 2 — THE SORCERER'S APPRAISAL (DO MYRDDIN FIRST!): wear Courtly Tunic + Courtly Breeches, enter Myrddin's manor (east hill of Checkpoint Rest Town), and hand over all 3 FORGERIES at once! He gives you 11,000G, robes, and 'Myrddin's Chronicle' (Maelstrom — Sorcerer)! (Doing Trysha before Myrddin can upset him and lock this scroll!).",
            "STEP 3 — SPELLBOUND (Trysha at Eini's Home north of Melve): wait for grandparents Eini and Eino to step away (or gently carry them outside) and hand 3 to 5 REAL grimoires to Trysha -> rewards Turquoise Ring!",
            "Camp/sleep 1 day outside and return: Trysha goes into a magical surge! Command your Pawns to 'WAIT!' far away, NEVER attack her, just dodge until she tires out and press GRAB to restrain her.",
            "Sleep 1 more day and return: talk to Trysha for 'Conjurer's Jottings' (Meteoron — Sorcerer) AND talk to grandmother Eini (not grandfather Eino!) for 'Enchanter's Almanac' (Celestial Paean — Mage)! Remember to USE all 3 scrolls in your inventory!"
          ],
          pitfalls: [
            "Giving forgeries to Trysha or letting Pawns hit her during her surge costs you 2 Maister skills!"
          ],
          items: ["Let There Be Light", "Fulminous Shield", "Towering Earth", "Nation's Death Knell", "Howling Blizzard", "Myrddin's Chronicle", "Conjurer's Jottings", "Enchanter's Almanac"],
          summary: "Collect the 5 grimoires, give 3 forgeries to Myrddin FIRST, then give the originals to Trysha/Eini.",
          prereqIds: ["mq-brant-early-trio", "sq-tolled-to-rest"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Spellbound"
        },
        {
          type: "warning",
          id: "warn-feast-of-deception",
          severity: "critical",
          title: "POINT OF NO RETURN #1: STOP BEFORE ATTENDING THE CORONATION IN \"Feast of Deception\"",
          body: "Confirming with Captain Brant that you are ready for the coronation in 'Feast of Deception' PERMANENTLY CANCELS all early Melve, Borderwatch Outpost, and several Vernworth investigations listed below!",
          exactTrigger: "Confirming coronation readiness with Captain Brant at the tavern.",
          guards: [
            "sq-provisioners-plight",
            "sq-ordeals-of-a-new-recruit",
            "sq-medicament-predicament",
            "sq-nesting-troubles",
            "sq-brothers-brave-and-timid",
            "sq-vocation-frustration",
            "sq-ornate-box",
            "sq-oxcart-courier",
            "sq-readvent-of-calamity",
            "sq-trouble-on-the-cape",
            "sq-home-is-where-the-hearth-is",
            "sq-the-arisens-shadow"
          ]
        },
        {
          type: "quest",
          id: "mq-feast-of-deception",
          titlePt: "Feast of Deception (Portcrystal #4 + Battahl Permit)",
          titleEn: "Banquete de Enganos (Portacristal #4 + Passe para Battahl)",
          category: "main",
          missable: false,
          highRisk: false,
          timed: false,
          shortGiver: "Vernworth · Captain Brant (Courtly Attire)",
          giver: "Captain Brant — Stardrop Inn at night",
          cutoffLabel: null,
          guideStyle: "simple",
          prepare: ["Equip Courtly Tunic + Courtly Breeches before speaking with Brant"],
          steps: [
            "With the Melve and Vernworth quests listed above completed (and wearing Courtly attire), confirm with Brant to attend the coronation.",
            "After the cutscenes, return to the tavern at night and talk to Brant to receive Portable Portcrystal #4 and the Border Entry Permit to enter Battahl!"
          ],
          pitfalls: [],
          items: ["Portcrystal", "Border Entry Permit"],
          summary: "Complete the coronation to receive Portcrystal #4 and the Battahl permit from Brant.",
          prereqIds: ["mq-brant-early-trio", "mq-the-nameless-village", "mq-an-unsettling-encounter"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Feast+of+Deception"
        }
      ]
    },

    {
      id: "stage-3",
      shortLabel: "Act 3 · Sphinx & Border",
      title: "Act 3 — Post-Coronation, Checkpoint Rest Town & The 10 Sphinx Riddles",
      subtitle: "Wrap up Vernworth intrigues, claim Portcrystals #5 & #6 from the Sphinx, and enter Battahl",
      entries: [
        {
          type: "quest",
          id: "sq-a-noble-exchange",
          titlePt: "A Noble Exchange",
          titleEn: "Uma Nobre Troca",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Vernworth · Masquerade Hall at night",
          giver: "Automatic upon entering a masquerade at Vernworth Hall (after 'Masked Correspondence' + 'Feast of Deception')",
          cutoffLabel: "Entering the Post-Game ('Legacy')",
          guideStyle: "detailed",
          prepare: ["Courtly Tunic + Courtly Breeches + Eventide Mask"],
          steps: [
            "Attend a nighttime masquerade at Vernworth Hall (held every other night) wearing Courtly attire and a mask: a masked noble approaches you about exchanging gifts and slips a 'Paragon Staff' into your pack.",
            "Mingle around the hall greeting guests until the guards lock the doors announcing the staff's theft!",
            "HOW NOT TO GET ARRESTED AND KEEP THE STAFF: step into a side room in the northwest corner before the guards search you, open your Inventory, and 'Discard' the Paragon Staff onto the floor (it later appears for sale at Ibrahim's Scrap Store for 60,000G!).",
            "Return to the main hall, let the guards search you, then sprint over and press GRAB on the culprit (the man in the black-and-gold mask with slicked-back hair who started the quest) to wrap up cleanly!"
          ],
          pitfalls: [
            "Leaving or getting searched while still carrying the Paragon Staff lands you in gaol!"
          ],
          items: ["Paragon Staff"],
          summary: "Drop the staff in a side room before the masquerade search, then grab the guilty masked noble.",
          prereqIds: ["mq-the-stolen-throne", "mq-feast-of-deception"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/A+Noble+Exchange"
        },
        {
          type: "quest",
          id: "sq-every-rose-has-its-thorn",
          titlePt: "Every Rose Has Its Thorn",
          titleEn: "Toda Rosa Tem Espinhos",
          category: "side",
          missable: true,
          highRisk: true,
          timed: true,
          shortGiver: "Vernworth · Rose Chateau (Wilhelmina)",
          giver: "Wilhelmina — upper floor of the Rose Chateau (shortly after Feast of Deception)",
          cutoffLabel: "STRICT 3-DAY DEADLINE after peeking through the painting!",
          guideStyle: "detailed",
          prepare: ["Once it starts at the peephole, DO NOT sleep unnecessarily — you have 3 in-game days to finish!"],
          steps: [
            "HOW TO TRIGGER RELIABLY: right after 'Feast of Deception', visit Wilhelmina in her room at the Rose Chateau -> open the nearby chest for a Bunch of Flowers -> give her gifts and exhaust all dialogue until she mentions 'one man changed her life' -> LEAVE Vernworth and sleep 3 days OUTSIDE the city (e.g., Checkpoint Rest Town or a campsite).",
            "Return to the Rose Chateau at NIGHT: if Rolf is blocking the door next door, enter Wilhelmina's empty room and peek through the oval painting on the wall to start and accept the quest (3-day timer!).",
            "1st Proof (Bribery Investigation Report): talk to Brant at night ('Tell me about the Myrmecoleon') -> go to the house just SOUTH of Clovis's Barberie (west side of town) and grab the papers on the table.",
            "2nd Proof (Murder Report): by day talk to Sven in the castle -> at night go to Patrick's Estate (Noble Quarter) and accept his plan -> wait for Allard to leave Allard's Estate (next door to the southwest), go up to the 2nd floor, enter the 1st room on the left, and examine the oval flower painting (NEVER kill Allard!).",
            "EXACT ORDER WITH BRANT AT NIGHT: choose 'About the Myrmecoleon' and hand in the Bribery Report FIRST -> choose 'Keep looking for evidence' -> talk again and hand in the Murder Report -> choose 'I'll take any help I can get'.",
            "Deliver the Murder Report to Wilhelmina, follow her into the next room, GRAB Allard after the dialogue, jump out the window, and follow Captain Brant!"
          ],
          pitfalls: [
            "Killing Allard early or giving Wilhelmina only the Bribery Report gets her arrested!",
            "Do not let more than 3 days pass after peeking through the painting!"
          ],
          items: ["Ring of Benevolence"],
          summary: "Trigger via affinity + 3 days away, gather both reports, ask Brant in exact order, and grab Allard.",
          prereqIds: ["mq-an-unsettling-encounter", "mq-feast-of-deception"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Every+Rose+Has+Its+Thorn"
        },
        {
          type: "quest",
          id: "sq-a-veil-of-gossamer-clouds",
          titlePt: "A Veil of Gossamer Clouds",
          titleEn: "Um Véu de Nuvens Tênues",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Vernworth Castle · Sven's Chambers",
          giver: "Sven — 2nd floor bedroom in Vernworth Castle (after Feast of Deception & Masked Correspondence)",
          cutoffLabel: "Entering the Post-Game ('Legacy')",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "Visit Sven's room in Vernworth Castle after receiving the Battahl permit: he hands you a letter addressed to 'Lord Phaesus'.",
            "You will complete this when you enter the Forbidden Magick Research Lab in Bakbattahl (Act 4): pick up the 'Letter to Lord Phaesus' on the table inside and return it to Sven in Vernworth (rewards 20,000G + 1x Ferrystone!)."
          ],
          pitfalls: [],
          items: ["Ferrystone"],
          summary: "Get the letter from Sven at the castle, find the reply in Bakbattahl's lab, and return to him.",
          prereqIds: ["sq-ornate-box", "mq-the-stolen-throne", "mq-feast-of-deception"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/A+Veil+of+Gossamer+Clouds"
        },
        {
          type: "quest",
          id: "sq-prey-for-the-pack",
          titlePt: "Prey for the Pack (URGENT DEADLINE!)",
          titleEn: "Presa para a Matilha (PRAZO URGENTE!)",
          category: "side",
          missable: true,
          highRisk: true,
          timed: true,
          shortGiver: "Checkpoint Rest Town · Morris (Apothecary)",
          giver: "Morris — stops you as you walk past (or enter) Morris's Apothecary in Checkpoint Rest Town",
          cutoffLabel: "~1–2 DAY DEADLINE — Rodge dies if you sleep! Do it immediately!",
          guideStyle: "detailed",
          prepare: [
            "Do this IMMEDIATELY the moment Morris talks to you — DO NOT sleep!",
            "TIP: Checkpoint Rest Town has a FIXED Portcrystal in the center near the Riftstone south of the inn — activate it!"
          ],
          steps: [
            "Upon reaching Checkpoint Rest Town, approach (or enter) Morris's Apothecary: villager Lutz warns that Morris's grandson Rodge was dragged off by wolves.",
            "Ask the witnesses in the market square: Timothy and Alsa (at night, glowing blue petals mark the eastern road!).",
            "Sprint east down the road across the bridge to Putrid Cave, quickly kill the wolves before they harm Rodge, and escort him alive ON FOOT back to Morris's shop (if dialogue doesn't trigger at the door, step inside the shop!). Rewards 11,000G + 2x Miracle Roborant."
          ],
          pitfalls: [
            "If ~2 days pass after Morris's plea, you will only find remains inside the cave!"
          ],
          items: [],
          summary: "Sprint immediately to Putrid Cave east of Checkpoint Rest Town and rescue young Rodge.",
          prereqIds: [],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Prey+for+the+Pack"
        },
        {
          type: "quest",
          id: "sq-hunt-for-the-jadeite-orb",
          titlePt: "Hunt for the Jadeite Orb",
          titleEn: "Caça ao Orbe de Jadeíta",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Checkpoint Rest Town · Offulve & Everard",
          giver: "Offulve (near entrance) & Everard (between smithy and Guild) in Checkpoint Rest Town",
          cutoffLabel: "Entering the Post-Game ('Legacy')",
          guideStyle: "detailed",
          prepare: ["7,500G to buy the genuine Orb + 500G to forge 1 fake copy at Ibrahim's (nets 15,000G total!)"],
          steps: [
            "Accept both Offulve's and Everard's requests in Checkpoint Rest Town and buy the real Jadeite Orb from Ibrahim's Scrap Store (7,500G).",
            "Double reward trick: ask Ibrahim to make 1x Forgery of the Jadeite Orb for just 500G, wait 1–2 days, and pick up the copy.",
            "Give the FORGERY to Offulve (he doesn't authenticate it and pays 3,000G + Elite Camping Kit) and give the GENUINE Orb to Everard (he has Ibrahim verify it and pays 12,000G + Ring of Skullduggery!)."
          ],
          pitfalls: [
            "NEVER give the forgery to Everard — he catches it when checking with Ibrahim!"
          ],
          items: ["Jadeite Orb"],
          summary: "Buy the Orb at Ibrahim's, give the forgery (500G) to Offulve, and the genuine one to Everard.",
          prereqIds: [],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Hunt+for+the+Jadeite+Orb"
        },
        {
          type: "quest",
          id: "sq-sphinx-part-1",
          titlePt: "A Game of Wits (1/2): The 5 Mountain Riddles (Portcrystals #5 & #6!)",
          titleEn: "Um Jogo de Inteligência (1/2): Os 5 Enigmas da Montanha (Portacristais #5 e #6!)",
          category: "side",
          missable: true,
          highRisk: true,
          timed: true,
          shortGiver: "Mountain Shrine (North of Ancient Battleground)",
          giver: "The Sphinx — Mountain Shrine (through Worldsend Cavern)",
          cutoffLabel: "7-day deadline on Riddle 5! Rest at an inn before starting!",
          guideStyle: "detailed",
          prepare: [
            "MANDATORY SAFETY SAVE: sleep at an inn before heading up (you only get 1 attempt per riddle!).",
            "Hire an official Capcom Pawn named 'SphinxParent', 'SphinxMother', or 'SphinxFather' beforehand (at Harve or the Riftstone of Fellowship northwest of Checkpoint Rest Town; if absent, toggle 'Network Features' off in Options).",
            "Place 1 portable Portcrystal at the Mountain Shrine — with your Eternal Ferrystone everything becomes instant!"
          ],
          steps: [
            "HOW TO REACH IT: pass through the ruined castle north of the Ancient Battleground and traverse Worldsend Cavern to the Mountain Shrine.",
            "1) Riddle of Eyes: enter the sealed door beside her, IMMEDIATELY turn around and look ABOVE the entrance door, climb up and grab the Sealing Phial (DO NOT use this phial afterward!). Hand it to the Sphinx -> rewards 1x Wakestone.",
            "2) Riddle of Madness: carry your own Main Pawn and place them on the pedestal in front of her! -> rewards Portable Portcrystal #5!",
            "3) Riddle of Wisdom: place the Pawn 'SphinxParent' / 'SphinxMother' / 'SphinxFather' on the pedestal! -> rewards 1,200 RC.",
            "4) Riddle of Conviction: hand her 1x portable Portcrystal (use the one you just won from Riddle 2!) — she returns the original AND puts an identical duplicate in the chest! -> rewards Portable Portcrystal #6!",
            "5) Riddle of Rumination (7-DAY DEADLINE): return to the EXACT spot where you picked up your 1st Seeker's Token (check your Arisen's Journal on Item 01!), pick up the Finder's Token on the ground, and bring it back within 7 days! -> rewards 3x Ferrystone. After the 5th riddle she flies to the Frontier Shrine."
          ],
          pitfalls: [
            "Do not consume the Sealing Phial before turning it in, and never hit the Sphinx before the final step!"
          ],
          items: ["Sealing Phial", "Portcrystal", "Finder's Token"],
          summary: "Solve the first 5 Sphinx riddles at the Mountain Shrine (earns Portcrystals #5 & #6!).",
          prereqIds: ["ev-first-seeker-token"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/A+Game+of+Wits"
        },
        {
          type: "quest",
          id: "sq-mercy-among-thieves",
          titlePt: "Mercy Among Thieves (+ Warrior Maister Nearby!)",
          titleEn: "Misericórdia Entre Ladrões (+ Mestre de Guerreiro ali Perto!)",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "South of Border Gate · Tobias / Lyssandro",
          giver: "Tobias — near the south side of the border gate -> directs you to Lyssandro",
          cutoffLabel: "Entering the Post-Game ('Legacy') — prerequisite for 'Off the Pilfered Path'",
          guideStyle: "detailed",
          prepare: ["2 non-rotten food items (apple/meat/fish) to give to the boy Toumi"],
          steps: [
            "Upon crossing the Checkpoint Rest Town gate into Battahl with your Permit: first stop by 'Beren's Childhood Home' nearby (if you did his 2 quests in Acts 1/2) and talk to Beren to receive the Warrior Maister scroll ('Champion's Fable') — USE it in your inventory!",
            "Just below the gate, talk to Tobias and then Lyssandro in front of the ranch; give 2 non-rotten food items to the boy Toumi near the white tent.",
            "Follow the road south on foot to Seferinno, then enter the cave chasing Hugo along the LEFT path until you reach the Coral Snakes' Hideout to wrap up (8,000G)."
          ],
          pitfalls: [],
          items: ["Champion's Fable"],
          summary: "Grab the Warrior scroll from Beren at the border and capture Hugo at the Coral Snakes' Hideout.",
          prereqIds: ["mq-feast-of-deception"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Mercy+Among+Thieves"
        },
        {
          type: "quest",
          id: "mq-nation-of-the-lambent-flame",
          titlePt: "Nation of the Lambent Flame & Welcome to Battahl",
          titleEn: "Nação da Chama Bruxuleante & Bem-vindo a Battahl",
          category: "main",
          missable: false,
          highRisk: false,
          timed: false,
          shortGiver: "Battahl Road -> Bakbattahl · Menella",
          giver: "Automatic en route to the capital Bakbattahl",
          cutoffLabel: "Welcome to Battahl closes upon completing 'A New Godsway'",
          guideStyle: "detailed",
          prepare: ["Bakbattahl ALREADY HAS a FIXED Portcrystal — DO NOT waste a portable Portcrystal here!"],
          steps: [
            "Head through the canyons to the capital Bakbattahl and immediately activate the city's FIXED Portcrystal (located near the Mercantile Ward on the main avenue just past the entrance!).",
            "Outside the Rockmouse's Burrow tavern, the welcoming duel triggers ('Welcome to Battahl') — win the fight (8,500G + Fruit Wine) and meet Menella inside."
          ],
          pitfalls: [],
          items: ["Fruit Wine"],
          summary: "Reach Bakbattahl, activate the city's fixed Portcrystal, win the duel, and speak with Menella.",
          prereqIds: ["mq-feast-of-deception"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Nation+of+the+Lambent+Flame"
        },
        {
          type: "quest",
          id: "sq-the-phantom-oxcart",
          titlePt: "The Phantom Oxcart",
          titleEn: "A Carroça Fantasma",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Vernworth · West Gate (Guerrero) -> East Gate at night",
          giver: "Guerrero — speaking at Vernworth's west oxcart stop (after reaching Bakbattahl)",
          cutoffLabel: "Turning in 'A New Godsway' / 'Legacy' — pick a strong unarmed/brawling setup without Pawns",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "Returning to Vernworth after 'Nation of the Lambent Flame', listen to Guerrero near the West Oxcart Station.",
            "At NIGHT, exit through Vernworth's EAST GATE (crossroads past the bridge): approach the oxcart with blue flames, chase and GRAB guard Navil for the Merchant's Document (deliver to Brant at night).",
            "PAWN DISGUISE: store or UNEQUIP all weapons, armor, cloak, and rings (you may keep only your Lantern!), command Pawns to 'WAIT!' far back, and WALK slowly (no sprinting) until driver Mansenn boards the cart.",
            "During the goblin ambush on the road, fight ONLY with bare fists without equipping anything! At the border, endure the guard's blows without fighting back. Once you reach Bakbattahl's Sealed Gate, re-equip everything, defeat the guards for the Requisition Orders, and bring them to Brant in Vernworth (14,500G + Ring of Momentum)."
          ],
          pitfalls: [
            "Equipping weapons or armor before reaching the final gate in Bakbattahl blows your cover!"
          ],
          items: [],
          summary: "Apprehend Navil at the East Gate, unequip everything to ride as a Pawn to Bakbattahl, and bring proof to Brant.",
          prereqIds: ["mq-nation-of-the-lambent-flame"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/The+Phantom+Oxcart"
        },
        {
          type: "quest",
          id: "sq-sphinx-part-2",
          titlePt: "A Game of Wits (2/2): Frontier Shrine + How to Slay Her Without Failing!",
          titleEn: "Um Jogo de Inteligência (2/2): Santuário da Fronteira + Como Matá-la Sem Falhar!",
          category: "side",
          missable: true,
          highRisk: true,
          timed: false,
          shortGiver: "Frontier Shrine (West of Checkpoint Rest Town)",
          giver: "The Sphinx — Frontier Shrine (place 1 portable Portcrystal there and use the fixed ones in Bakbattahl & Checkpoint Rest Town!)",
          cutoffLabel: "SLEEP AT AN INN BEFORE the 10th riddle & final shot! Closes at 'Legacy'",
          guideStyle: "detailed",
          prepare: [
            "Switch your Arisen's vocation to Archer before finishing the riddles (only an Archer can fire the Unmaking Arrow!).",
            "Keep 1 portable Portcrystal at the Frontier Shrine to use your Eternal Ferrystone for the riddles below!"
          ],
          steps: [
            "HOW TO REACH IT: in Checkpoint Rest Town, drop into the dry riverbed beside the north bridge and head west/southwest up to the Frontier Shrine.",
            "6) Riddle of Reunion: simply speaking to her here solves the 6th riddle -> open the left chest for 100,000G! The next 4 come in random order:",
            "• Riddle of Recollection ('How many riddles have you solved so far?'): count how many reward CHESTS you have unlocked across both shrines (if you got every single one right, count: 5 from the 1st + however many you opened here at the 2nd) and place that EXACT number of statues in front of her on the left -> rewards 1x Unmaking Arrow!",
            "• Riddle of Contest: equip the Ring of Derision she gives you, grab the soldier in the arena, and THROW HIM OFF THE CLIFF on the right! -> rewards Ring of Ambition (+50% XP!).",
            "• Riddle of Futility: NEVER carry the amphora! Leave the vase on the ground, use your Eternal Ferrystone to Bakbattahl's FIXED Portcrystal, go north to 'Mural Byway' to talk to Maurits, GRAB Maurits in your arms, step outside into open sky without a roof, and teleport back to the vase! -> rewards Eternal Bond.",
            "• Riddle of Differentiation (LOOK CLOSELY AT THE PORTRAIT!): check the portrait in Menu -> History -> NPC Logbook! Both brothers have a scar: DANTE has STRAIGHT HAIR (over his left eye — found on the North/Vermund side of Checkpoint Rest Town); VERGIL has WAVY/CURLY HAIR (over his right eye — found near the oxcart on the South/Battahl side of Checkpoint Rest Town!). Ferrystone-carry the right brother back -> rewards the Whimsical Daydream censer!",
            "SECRET FINAL STEP (ETERNAL WAKESTONE): after the 10th riddle, BEFORE she flies away: 1) Command Pawns to 'WAIT!' far away; 2) Fire normal arrows to trigger her boss health bar; 3) Equip the Unmaking Arrow and shoot her HIND LEGS / LION BODY (NEVER her human face, or she won't die!). She collapses and drops the Key of Sagacity to open the giant gold chest!"
          ],
          pitfalls: [
            "The game autosaves the instant you fire the Unmaking Arrow — aim strictly at her hind legs or lion body!"
          ],
          items: ["Unmaking Arrow", "Ring of Ambition", "Eternal Bond", "Whimsical Daydream", "Key of Sagacity", "Eternal Wakestone"],
          summary: "Solve the final 5 riddles (checking straight-haired Dante vs curly-haired Vergil) and slay the Sphinx for the Eternal Wakestone.",
          prereqIds: ["sq-sphinx-part-1", "mq-nation-of-the-lambent-flame"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/A+Game+of+Wits"
        },
        {
          type: "quest",
          id: "sq-tensions-on-the-highroad",
          titlePt: "Tensions on the Highroad",
          titleEn: "Tensões na Estrada Principal",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Vernworth · North Oxcart Gate (Simon)",
          giver: "Simon — guard at Vernworth's north oxcart stop (after reaching Bakbattahl / Welcome to Battahl)",
          cutoffLabel: "Completing 'A New Godsway'",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "Passing through Vernworth after reaching Bakbattahl, speak with guard Simon at the north oxcart stop.",
            "Meet the oxcart escorting Ser Augustin on the Battahl road: when Raghnall blocks the path claiming it's a trap, SIDE WITH RAGHNALL (land a hit on Simon or a guard away from Raghnall!).",
            "Follow Raghnall through the woods and Guerco Cavern defeating enemies until the beach exit to uncover the truth (rewards 12,000G — double what Simon pays — and unlocks 'Clash and Conclusion' in Act 5!)."
          ],
          pitfalls: [
            "Avoid accidentally hitting Raghnall during the skirmish to guarantee the full 12,000G reward!"
          ],
          items: [],
          summary: "Side with Raghnall on the Battahl road and follow him through Guerco Cavern to the beach.",
          prereqIds: ["mq-nation-of-the-lambent-flame"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Tensions+on+the+Highroad"
        },
        {
          type: "quest",
          id: "sq-unlock-trickster",
          titlePt: "Trickster Vocation + Maister Skill (Reverent Shrine)",
          titleEn: "Vocação Ilusionista + Habilidade Mestra (Santuário Reverente)",
          category: "side",
          missable: false,
          highRisk: false,
          timed: false,
          shortGiver: "Reverent Shrine (Northeast Battahl) · Luz",
          giver: "Oracle Luz — Reverent Shrine (on the way to Bay Wayside Shrine)",
          cutoffLabel: null,
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "Visit the Reverent Shrine (between Bakbattahl and the east coast) and speak with Luz's projection inside to unlock the Trickster vocation right away!",
            "DO NOT LEAVE WITHOUT THE MAISTER SKILL: step outside the building, look along the outer side wall, climb the ladder up to the ROOF of the shrine, and speak with the real Luz sitting up there to receive 'Theurgist's Rite' (Dragon's Delusion) — USE it in your inventory!"
          ],
          pitfalls: [],
          items: ["Theurgist's Rite"],
          summary: "Talk to Luz's projection (unlocks Trickster) and climb onto the roof for the Maister skill.",
          prereqIds: ["mq-nation-of-the-lambent-flame"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Trickster"
        }
      ]
    },
    {
      id: "stage-4",
      shortLabel: "Act 4 · Battahl & Volcanic Island",
      title: "Act 4 — Bakbattahl, Dwarven Smithing, Final Vocations & Cutoff #2",
      subtitle: "Unlock the last vocations, Maister's Teachings, and Dwarven Smithing BEFORE the climax",
      entries: [
        {
          type: "quest",
          id: "sq-dragonsbreath-sigurd",
          titlePt: "Dragonsbreath Tower (Mystic Spearhand Maister Skill!)",
          titleEn: "Torre do Sopro do Dragão (Habilidade Mestra de Lanceiro Místico!)",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Southwest Battahl · Dragonsbreath Tower (Sigurd)",
          giver: "Sigurd — entrance of Dragonsbreath Tower (exploration event; requires fighting Melve's dragon)",
          cutoffLabel: "Ascending Moonglint Tower (Act 5)",
          guideStyle: "detailed",
          prepare: ["Good curatives and a Wakestone (boss fight against the Lesser Dragon at the top of the tower!)"],
          steps: [
            "Travel to Dragonsbreath Tower in far southwest Battahl: if you fought the dragon in Melve during 'Readvent of Calamity', Sigurd waits at the entrance.",
            "Climb to the top of the tower with Sigurd and defeat the Lesser Dragon.",
            "Speak with Sigurd at the summit afterward to receive 'Paladin's Enigmata' (Wild Furie — USE it in your inventory!). If he doesn't give it at the top, visit him later at his Coastal Hut in Harve and give a few gifts/Wyrmslife Crystals."
          ],
          pitfalls: [
            "If Sigurd dies during the battle, revive him with 1 Wakestone immediately!"
          ],
          items: ["Paladin's Enigmata"],
          summary: "Defeat the dragon atop Dragonsbreath Tower with Sigurd to earn the Mystic Spearhand Maister skill.",
          prereqIds: ["sq-readvent-of-calamity", "mq-nation-of-the-lambent-flame"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Sigurd"
        },
        {
          type: "quest",
          id: "sq-shadowed-prayers",
          titlePt: "Shadowed Prayers (SHORT REAL-TIME DEADLINE!)",
          titleEn: "Preces Sombrias (PRAZO REAL CURTO!)",
          category: "side",
          missable: true,
          highRisk: true,
          timed: true,
          shortGiver: "Bakbattahl · Flamebearer Palace (Menella)",
          giver: "Menella — steps of Flamebearer Palace in Bakbattahl",
          cutoffLabel: "Rest at the inn beforehand! Once the prayer starts, grab the assassin fast!",
          guideStyle: "detailed",
          prepare: ["Sleep at the Bakbattahl inn until morning before heading up to the palace for a safe backup save!"],
          steps: [
            "Speak with Menella at Flamebearer Palace, rest at an inn until morning, and return inside the palace for Empress Nadinia's prayer.",
            "During the prayer you have only a few minutes (Menella warns when time is running out) to spot the assassin and press GRAB on him:",
            "WHO THE ASSASSIN IS (Herman): he stands on the UPPER RIGHT SIDE OF THE STAIRCASE, with LONG HAIR TIED BACK and a WOUND/SCAR ON HIS RIGHT ARM! Grab him immediately (rewards 18,000G + 5x Jasper!)."
          ],
          pitfalls: [
            "If you fail here, Nadinia dies, you CANNOT buy a house in Bakbattahl, and you lose 'A Candle in the Storm' and 'Crossing in Shadow'!"
          ],
          items: [],
          summary: "Grab Herman (hair tied back, scarred right arm, upper-right stairs) during the prayer.",
          prereqIds: ["mq-nation-of-the-lambent-flame"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Shadowed+Prayers"
        },
        {
          type: "quest",
          id: "sq-off-the-pilfered-path",
          titlePt: "Off the Pilfered Path",
          titleEn: "Fora do Caminho Furtado",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Bakbattahl Gaol · Ekratt / Brefft / Hugo",
          giver: "Bakbattahl Gaol (after Mercy Among Thieves; if not open yet, progress Shadowed Prayers / A Candle in the Storm)",
          cutoffLabel: "Entering the Post-Game ('Legacy')",
          guideStyle: "detailed",
          prepare: ["7,500G to bribe guard Ekratt in two stages (2,500G + 5,000G) for the safest route"],
          steps: [
            "In Bakbattahl Gaol, talk repeatedly to prisoner Brefft until you learn Lanzo killed Hugo's parents and their new hideout is at the Ancient Battleground.",
            "SAFEST ROUTE FOR HUGO TO LIVE: when talking to Hugo, DO NOT tell him the truth yet (only say he can live an honest life) -> pay 2,500G to guard Ekratt -> go to the ANCIENT BATTLEGROUND and kill Lanzo -> return to the gaol and pay 5,000G more to Ekratt to free Hugo alive!",
            "(If you already told Hugo the truth, sprint immediately to the Ancient Battleground so he doesn't die fighting Lanzo, or bring 1 Wakestone.)",
            "HUGO'S JOB: recommend the Rose Chateau (requires 'Every Rose Has Its Thorn') — recommending Isaac's shop is only possible if you got the bad ending in 'Short-Sighted Ambition'."
          ],
          pitfalls: [
            "If you tell Hugo the truth and delay going to the Ancient Battleground, he breaks out and dies there."
          ],
          items: [],
          summary: "Bribe Ekratt (or rush after warning Hugo), eliminate Lanzo at the Ancient Battleground, and find Hugo a job.",
          prereqIds: ["sq-mercy-among-thieves"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Off+the+Pilfered+Path"
        },
        {
          type: "quest",
          id: "sq-a-case-of-sculptors-block",
          titlePt: "A Case of Sculptor's Block",
          titleEn: "Bloqueio de Escultor",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Vernworth (Klark) -> Bakbattahl (Fulvio)",
          giver: "Klark — outside his manor in Vernworth's Noble Quarter",
          cutoffLabel: "Entering the Post-Game ('Legacy')",
          guideStyle: "detailed",
          prepare: [
            "(Optional — best statue & highest reward): visit Caliginous Depths (southwest Battahl), climb Medusa's neck to decapitate her quickly, and keep the Preserved Medusa Head in storage until the fight!"
          ],
          steps: [
            "Speak with Klark in Vernworth, then visit sculptor Fulvio at his workshop in Bakbattahl.",
            "Meet Fulvio near the Badlands Griffin's Nest (west of Enoa'Battahl Forest): if you brought the Preserved Medusa Head, equip it on your belt and petrify the Griffin so Fulvio can sculpt perfection! Without it, simply keep the Griffin alive as long as possible.",
            "Wait a few days, speak with Fulvio in Bakbattahl, and go to the 2nd floor (left door) of Klark's Manor in Vernworth for the statue unveiling."
          ],
          pitfalls: [],
          items: ["Preserved Medusa Head"],
          summary: "Petrify (or hold off) the Griffin for sculptor Fulvio and attend the unveiling in Vernworth.",
          prereqIds: ["mq-feast-of-deception"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/A+Case+of+Sculptor's+Block"
        },
        {
          type: "quest",
          id: "sq-short-sighted-ambition",
          titlePt: "Short-Sighted Ambition",
          titleEn: "Ambição Míope",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Bakbattahl · Isaac's Apothecary",
          giver: "Isaac — buy any item at his potion shop in Bakbattahl",
          cutoffLabel: "Entering the Post-Game ('Legacy')",
          guideStyle: "detailed",
          prepare: ["1x Ripened Quince (pick 1 Quince near the river southwest of Bakbattahl and keep it ~3.5 days in your pack until it ripens)"],
          steps: [
            "Buy 1 item from Isaac in Bakbattahl, then hand him 1x Ripened Quince.",
            "Wait 1 day and return: he asks for the tome 'On the Transference of Souls 2' — buy it at Ibrahim's Scrap Store (Checkpoint Rest Town) for 2,000G.",
            "CHOICE (GOOD ENDING): have Ibrahim make a FORGERY of the book (1 day) and give the FAKE COPY to Isaac! This saves his wife and daughter, keeps the shop open, earns 16,000G, and unlocks Vol. 1 for sale in his shop (giving the real book kills his family, closes the shop, and gives the Ring of Disfavor)."
          ],
          pitfalls: [],
          items: ["Ripened Quince"],
          summary: "Give 1x Ripened Quince and a forged copy of the book to Isaac to save his family (16,000G).",
          prereqIds: ["mq-nation-of-the-lambent-flame"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Short-Sighted+Ambition"
        },
        {
          type: "quest",
          id: "sq-a-poisonous-proposal",
          titlePt: "A Poisonous Proposal",
          titleEn: "Uma Proposta Venenosa",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Bakbattahl · Jarle's House (northwest)",
          giver: "Jarle — ground floor of the house next to Rockmouse's Burrow in Bakbattahl",
          cutoffLabel: "Entering the Post-Game ('Legacy')",
          guideStyle: "detailed",
          prepare: ["Unequip poison-resist rings and command Pawns to 'Wait!' far away so they don't cure you or kill monsters early!"],
          steps: [
            "1st Test: head NORTH out of Bakbattahl, let an Asp venom-poison you, and sprint back to talk to Jarle while still poisoned.",
            "2nd Test: head SOUTH of Bakbattahl, let a Venin Harpy inflict its poison on you, and return poisoned to Jarle.",
            "3rd Test: meet Jarle at the Chimera's lair NORTH of Flamebearer Palace, draw aggro away from Jarle while positioning him behind the Chimera's snake tail so he gets poisoned alive -> then visit Jarle at home (19,000G + Ring of Purification)."
          ],
          pitfalls: [],
          items: [],
          summary: "Bring Asp and Harpy poison to Jarle and assist with his Chimera experiment.",
          prereqIds: ["mq-nation-of-the-lambent-flame"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/A+Poisonous+Proposal"
        },
        {
          type: "quest",
          id: "sq-dulled-steel-and-blazing-forge",
          titlePt: "Dulled Steel, Cold Forge & Steeled Resolve, Blazing Forge (Dwarven Smithing!)",
          titleEn: "Aço Cego, Forja Fria & Determinação de Aço (Forja Anã!)",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Vernworth (Roman) -> Bakbattahl (Brokkr & Sara)",
          giver: "Roman — guard near the courtyard fountain at Vernworth Castle",
          cutoffLabel: "Entering the Post-Game ('Legacy')",
          guideStyle: "detailed",
          prepare: ["TURN OFF YOUR LANTERN inside the Digger's Ruins!"],
          steps: [
            "Get the Dulled Regalia Sword from Roman in Vernworth Castle's courtyard and bring it to Sara at Brokkr's Smithy in Bakbattahl.",
            "Go to Digger's Ruins (southwest of Bakbattahl), TURN OFF YOUR LANTERN, and gather 15 or more Glimmercoal (the stones glowing bright blue-green in the dark; dull ones are fakes!). Deliver them to Sara.",
            "Wait ~1–2 days and speak with Brokkr/Sara: she left for Mountain Base Cave (along the southern path toward Volcanic Island).",
            "Help Sara inside, escort her back to the cave exit, and return to the smithy a few days later: unlocks Sara's DWARVEN SMITHING in Bakbattahl (plus 35,000G) and lets you return the restored sword to Roman in Vernworth."
          ],
          pitfalls: [
            "With your lantern lit, you cannot see which Glimmercoal nodes actually glow!"
          ],
          items: ["Dulled Regalia Sword", "Glimmercoal"],
          summary: "Gather 15+ Glimmercoal in the dark, rescue Sara, and unlock Dwarven Smithing in Bakbattahl.",
          prereqIds: ["mq-nation-of-the-lambent-flame"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Dulled+Steel,+Cold+Forge"
        },
        {
          type: "quest",
          id: "sq-ailing-arborheart-and-forge",
          titlePt: "The Ailing Arborheart & Out of the Forest, Into the Forge",
          titleEn: "O Coração da Árvore Enfermo & Da Floresta para a Forja",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Sacred Arbor (Doireann) -> Bakbattahl (Sara)",
          giver: "Doireann — base of the great tree in Sacred Arbor (bring a Woodland Wordsmith Pawn!)",
          cutoffLabel: "Do before the endgame (makes evacuating the elves in the Post-Game much easier!)",
          guideStyle: "detailed",
          prepare: ["1x Rotten Apple + 1x Rotten Scrag/Fish (keep 1 apple and 1 fish in your pack for 2–3 days until they spoil!)"],
          steps: [
            "With a Woodland Wordsmith Pawn, speak with Doireann in Sacred Arbor, then consult Sara at Brokkr's Smithy in Bakbattahl.",
            "Return to Doireann and hand over Rotten Apple + Rotten Fish so she can cook the elven dish Nutriabh.",
            "Bring the Nutriabh to Sara (or bring Doireann along to use the smithy there!), accompany Sara in the cave to collect Scale-Silt, and return to Sacred Arbor to heal the tree (13,000G + cloak)."
          ],
          pitfalls: [],
          items: ["Rotten Apple", "Rotten Fish"],
          summary: "Prepare Nutriabh with Doireann, collect Scale-Silt with Sara, and heal the elves' Arborheart.",
          prereqIds: ["sq-a-trial-of-archery", "sq-dulled-steel-and-blazing-forge"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/The+Ailing+Arborheart"
        },
        {
          type: "quest",
          id: "sq-twixt-a-rock",
          titlePt: "Twixt a Rock and a Hard Place",
          titleEn: "Entre a Cruz e a Espada",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Bakbattahl (Akakios) -> Volcanic Island (Ernesto)",
          giver: "Akakios — approaches you in Bakbattahl's Mercantile Ward",
          cutoffLabel: "Entering the Post-Game ('Legacy')",
          guideStyle: "simple",
          prepare: ["Volcanic Island Camp ALREADY HAS a FIXED Portcrystal between the ballistae at the north entrance!"],
          steps: [
            "Agree to carry Akakios's letter to Ernesto at Volcanic Island Camp (west through Drabnir's Grotto; if Ernesto is missing due to monster attacks there, check the Bakbattahl morgue to revive him!).",
            "Deliver the letter to Ernesto, activate the camp's FIXED Portcrystal, and carry the next message to Barbas at the Excavation Site (20,000G + 1x Ferrystone)."
          ],
          pitfalls: [],
          items: ["Ferrystone"],
          summary: "Deliver Akakios's letter to Ernesto (Volcanic Island Camp) and Barbas (Excavation Site).",
          prereqIds: ["mq-nation-of-the-lambent-flame"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Twixt+a+Rock+and+a+Hard+Place"
        },
        {
          type: "quest",
          id: "sq-a-candle-in-the-storm",
          titlePt: "A Candle in the Storm",
          titleEn: "Uma Vela na Tempestade",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Volcanic Island · Camp (Menella)",
          giver: "Menella — near the weapon shop at Volcanic Island Camp (requires saving Nadinia in Shadowed Prayers!)",
          cutoffLabel: "Entering the Post-Game ('Legacy')",
          guideStyle: "detailed",
          prepare: ["5,000G to question Herman in Bakbattahl Gaol"],
          steps: [
            "Speak with Menella at Volcanic Island Camp -> go to Bakbattahl Gaol and pay 5,000G to make Herman talk -> report back to Menella at camp.",
            "Return to Bakbattahl Gaol and talk to prisoner Ashe to leak the decoy location -> then meet Menella at Bakbattahl's WEST entrance to head to the rocky hideout to the northwest.",
            "SUPPORT EMPRESS NADINIA'S PROPOSAL to act as bait herself (sleep at an inn if you want a safe backup!).",
            "When traitor Ser Irmhild enters and orders you to prove loyalty by killing Nadinia, land JUST 1 BASIC ATTACK toward the Empress on the bed (without hitting Irmhild!) — Irmhild confesses everything and is arrested (25,000G + Ring of Amplification!)."
          ],
          pitfalls: [],
          items: [],
          summary: "Question Herman, leak a false trail to Ashe, and back Nadinia at the hideout to expose Irmhild.",
          prereqIds: ["sq-shadowed-prayers"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/A+Candle+in+the+Storm"
        },
        {
          type: "quest",
          id: "sq-crossing-in-shadow",
          titlePt: "Crossing in Shadow",
          titleEn: "Cruzando às Sombras",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Vernworth · Your Own House at night (Vera / Nadinia)",
          giver: "Vera — knocks on the door of your Vernworth house at NIGHT (requires 'A Place to Call Home' + 'A Candle in the Storm')",
          cutoffLabel: "Entering the Post-Game ('Legacy')",
          guideStyle: "detailed",
          prepare: ["1,000G in your purse"],
          steps: [
            "Enter your own house in Vernworth's Common Quarter at NIGHT: Vera asks you to escort a disguised Nadinia through the streets to the Rose Chateau (your Pawns stay behind).",
            "1st Encounter on the way: a Beastren needs medicine for his wife — speak with Philbert behind the counter and pay 1,000G out of pocket to release the medicine!",
            "2nd Encounter on the way: a thief fleeing the guards asks for help -> REFUSE TO HELP HIM! (Helping him lands you in gaol instantly and fails the quest!). Reach the Rose Chateau to earn 20,000G + Sunbloom."
          ],
          pitfalls: [
            "Helping the fleeing thief gets you arrested and immediately fails the escort!"
          ],
          items: [],
          summary: "Escort Nadinia at night in Vernworth (pay 1,000G to Philbert and refuse to help the thief).",
          prereqIds: ["sq-a-place-to-call-home", "sq-a-candle-in-the-storm"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Crossing+in+Shadow"
        },
        {
          type: "quest",
          id: "sq-put-a-spring-in-thy-step",
          titlePt: "Put a Spring in Thy Step (Magick Archer + Maister Skill + Gautstafr's Dwarven Smithing!)",
          titleEn: "Passos Renovados (Arqueiro Mágico + Habilidade Mestra + Forja Anã de Gautstafr!)",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Agamen Volcanic Island · Gautstafr & Cliodhna",
          giver: "Gautstafr — dwarf on the road west of Volcanic Island Camp",
          cutoffLabel: "Entering the Post-Game ('Legacy')",
          guideStyle: "detailed",
          prepare: ["3x Wildflowers/Herbs of any kind (e.g., Syrupwort Leaf, Grandpetal, Goldthistle)"],
          steps: [
            "On Volcanic Island (past Drabnir's Grotto), give any 3 herbs/flowers to Gautstafr on the road.",
            "Follow him to Windwalker's Home: HEADS UP — grab the 1x free NEWT LIQUEUR sitting on the table near the door for the next quest! Then agree to escort him to the Hot Springs (you can carry him in your arms to speed things up).",
            "At the Hot Springs, his elven wife Cliodhna appears and unlocks the Magick Archer vocation — SPEAK WITH HER A 2ND TIME to receive the Maister scroll 'Spellbow's Paradox' (Martyr's Bolt)! Additionally, Gautstafr unlocks Dwarven Smithing at his home!"
          ],
          pitfalls: [],
          items: ["Spellbow's Paradox", "Newt Liqueur"],
          summary: "Take Gautstafr to the Hot Springs to unlock Magick Archer, Cliodhna's scroll, and 1 free Liqueur at his home.",
          prereqIds: ["mq-nation-of-the-lambent-flame"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Put+a+Spring+in+Thy+Step"
        },
        {
          type: "quest",
          id: "sq-the-sotted-sage",
          titlePt: "The Sotted Sage (Unlocks Warfarer + Maister Skill!)",
          titleEn: "O Sábio Embriagado (Desbloqueia Chefe de Guerra + Habilidade Mestra!)",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Volcanic Island · Hot Springs (Lamond)",
          giver: "Lamond — up the ramps/stairs of the Hot Springs at Volcanic Island Camp",
          cutoffLabel: "Entering the Post-Game ('Legacy')",
          guideStyle: "detailed",
          prepare: [
            "3x Newt Liqueur (you already grab 1 free on Gautstafr's table above! Buy the other 2 at Higgs's Tavern Stand wearing a Beastren Mask if human, or combine Fruit Wine + Saurian Tail)."
          ],
          steps: [
            "HOW TO BUY LIQUEUR AT HIGGS'S TAVERN STAND (north Bakbattahl): if you are human, equip a Beastren Mask (bought at Ibrahim's for 8,700G), pick up 1 sack near the wooden pen by Higgs's stand and set it INSIDE the pen (if sacks aren't there, sleep 1 night at the Bakbattahl inn!). Buy the liqueurs for 5,000G each.",
            "Return to Volcanic Island Camp (it ALREADY HAS a FIXED Portcrystal between the north entrance ballistae!) and hand 3x Newt Liqueur to Lamond.",
            "He unlocks the Warfarer vocation — SPEAK WITH HIM A 2ND TIME to receive the Maister scroll 'Grandmaster's Path' (Rearmament — USE it in your inventory!)."
          ],
          pitfalls: [
            "Moving the sack into Higgs's pen as a human WITHOUT a Beastren Mask makes the clerk call the guards!"
          ],
          items: ["Beastren Mask", "Newt Liqueur", "Grandmaster's Path"],
          summary: "Give 3x Newt Liqueur to Lamond and speak again for Warfarer and Rearmament.",
          prereqIds: ["mq-nation-of-the-lambent-flame"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/The+Sotted+Sage"
        },
        {
          type: "quest",
          id: "mq-flickering-shadows-and-convergence",
          titlePt: "Flickering Shadows & Convergence (Portcrystal #7!)",
          titleEn: "Sombras Cintilantes & Convergência (Portacristal #7!)",
          category: "main",
          missable: false,
          highRisk: false,
          timed: false,
          shortGiver: "Bakbattahl (Ambrosius) -> Bay Wayside -> Seafloor",
          giver: "Ambrosius — beach/lab in Bakbattahl",
          cutoffLabel: null,
          guideStyle: "detailed",
          prepare: ["20x Wyrmslife Crystal to buy Portcrystal #7 from The Dragonforged!"],
          steps: [
            "Deliver the blue crystal on the coast to Ambrosius and visit The Dragonforged's cave at Bay Wayside Shrine (northeast of Bakbattahl).",
            "AT THE DRAGONFORGED'S SHOP: buy Portable Portcrystal #7 for 20x Wyrmslife Crystal (he also sells 1x Unmaking Arrow for 8 WLC, optional for Gigantus!).",
            "Visit Luz at the Reverent Shrine, descend to the Seafloor Shrine rising from the waves to speak with Rothais (grants the dull Godsbane Blade) — on your way back, grab the 'Letter to Lord Phaesus' in Bakbattahl's lab to finish Sven's quest!"
          ],
          pitfalls: [],
          items: ["Portcrystal", "Godsbane Blade", "Wyrmslife Crystal"],
          summary: "Buy Portcrystal #7 from The Dragonforged and obtain the Godsbane Blade from Rothais.",
          prereqIds: ["mq-nation-of-the-lambent-flame"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Convergence"
        },
        {
          type: "warning",
          id: "warn-a-new-godsway",
          severity: "critical",
          title: "POINT OF NO RETURN #2 & #3: STOP BEFORE FINISHING \"A New Godsway\" & \"The Guardian Gigantus\"",
          body: "Delivering 15 Wyrmslife Crystals to Ambrosius (and resting until the next day) already closes 'Welcome to Battahl' and 'Tensions on the Highroad', and pushes the world into the finale where ascending Moonglint Tower permanently cancels ALL remaining side quests!",
          exactTrigger: "Delivering 15x Wyrmslife Crystal to Ambrosius and advancing toward Moonglint Tower.",
          guards: [
            "sq-spellbound-and-appraisal",
            "sq-a-noble-exchange",
            "sq-a-veil-of-gossamer-clouds",
            "sq-the-phantom-oxcart",
            "sq-hunt-for-the-jadeite-orb",
            "sq-sphinx-part-2",
            "sq-tensions-on-the-highroad",
            "sq-dragonsbreath-sigurd",
            "sq-shadowed-prayers",
            "sq-off-the-pilfered-path",
            "sq-a-case-of-sculptors-block",
            "sq-short-sighted-ambition",
            "sq-a-poisonous-proposal",
            "sq-dulled-steel-and-blazing-forge",
            "sq-ailing-arborheart-and-forge",
            "sq-twixt-a-rock",
            "sq-a-candle-in-the-storm",
            "sq-crossing-in-shadow",
            "sq-put-a-spring-in-thy-step",
            "sq-the-sotted-sage"
          ]
        },
        {
          type: "quest",
          id: "mq-a-new-godsway",
          titlePt: "A New Godsway",
          titleEn: "Uma Nova Mata-Deuses",
          category: "main",
          missable: false,
          highRisk: false,
          timed: false,
          shortGiver: "Bakbattahl · Lab below Palace (Ambrosius)",
          giver: "Automatic after Convergence — head down to the Forbidden Magick Research Lab below Flamebearer Palace",
          cutoffLabel: null,
          guideStyle: "simple",
          prepare: [
            "15x Wyrmslife Crystal (dropped by drakes across the map; Luz at Reverent Shrine points to a Lesser Dragon)",
            "Sleep at an inn BEFORE handing over the crystals if you want a safe backup!"
          ],
          steps: [
            "Deliver the 15 Wyrmslife Crystals to Ambrosius in the lab below the palace (he only appears there in the morning after waiting 1 day to forge the blade!).",
            "Return the next morning to receive the Empowered Godsbane Blade and head through the Sealed Gate south of the palace."
          ],
          pitfalls: [],
          items: ["Wyrmslife Crystal", "Empowered Godsbane Blade"],
          summary: "Give 15 Wyrmslife Crystals to Ambrosius and collect the Empowered Godsbane Blade the next morning.",
          prereqIds: ["mq-flickering-shadows-and-convergence"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/A+New+Godsway"
        }
      ]
    },
    {
      id: "stage-5",
      shortLabel: "Act 5 · True Ending",
      title: "Act 5 — The Gigantus, Legacy & True Ending (Unmoored World)",
      subtitle: "Trigger the Unmoored World during flight and evacuate all 5 regions without losing a single town",
      entries: [
        {
          type: "quest",
          id: "mq-the-guardian-gigantus",
          titlePt: "The Guardian Gigantus (Talos)",
          titleEn: "O Gigante Guardião (Talos)",
          category: "main",
          missable: false,
          highRisk: false,
          timed: true,
          shortGiver: "Volcanic Island · Coast -> Moonglint Tower",
          giver: "Automatic after A New Godsway",
          cutoffLabel: "CLIMBING THE STAIRS AT THE TOP OF MOONGLINT TOWER CANCELS ALL NORMAL-MAP SIDE QUESTS!",
          guideStyle: "detailed",
          prepare: ["(Optional fast clear): 1x Unmaking Arrow as an Archer drops Talos quickly; you can also use coastal ballistae or climb and break the glowing stakes!"],
          steps: [
            "The colossus Talos marches across Volcanic Island: break all glowing stakes on its body as early as possible (rewards Wakestone Shards and ensures Talos stays intact to assist your Pawn in 'When Wills Collide' in the Post-Game!).",
            "Upon entering Moonglint Tower, you can still rest at the quarters — STOP before climbing the final stairs past the Riftstone/Allheal chest if you still want to return to the normal map!"
          ],
          pitfalls: [],
          items: [],
          summary: "Destroy Talos's stakes early on Volcanic Island and proceed to Moonglint Tower.",
          prereqIds: ["mq-a-new-godsway"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/The+Guardian+Gigantus"
        },
        {
          type: "quest",
          id: "sq-clash-and-conclusion",
          titlePt: "Clash and Conclusion (Raghnall's Duel at the Tower)",
          titleEn: "Confronto Final (Duelo de Raghnall na Torre)",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Moonglint Tower · Ascent (Raghnall)",
          giver: "Automatic while ascending Moonglint Tower (only if you completed 'Tensions on the Highroad')",
          cutoffLabel: "During the ascent of Moonglint Tower",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "While climbing Moonglint Tower toward the final confrontation, mercenary Raghnall blocks the platform and challenges you to a fair 1-on-1 duel.",
            "HOW TO WIN: fight and defeat Raghnall in combat (practical tip: since he is very agile, you can lure him near the edge of the platform to knock him off and win quickly!).",
            "Defeating Raghnall completes the quest (7,600 XP + 15,000G) and opens the way to the top of the tower."
          ],
          pitfalls: [],
          items: [],
          summary: "Defeat Raghnall in the 1v1 duel while climbing Moonglint Tower (15,000G).",
          prereqIds: ["sq-tensions-on-the-highroad", "mq-the-guardian-gigantus"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Clash+and+Conclusion"
        },
        {
          type: "warning",
          id: "warn-true-ending-trigger",
          severity: "critical",
          title: "MANDATORY SECRET STEP FOR THE TRUE ENDING!",
          body: "In 'Legacy', DO NOT end the game simply by slaying the Dragon in the arena! See below exactly how to use the Empowered Godsbane Blade during flight to unlock the true Post-Game.",
          exactTrigger: "During flight on the Dragon's back in 'Legacy'.",
          guards: ["mq-legacy-true-ending"]
        },
        {
          type: "quest",
          id: "mq-legacy-true-ending",
          titlePt: "Legacy — How to Enter the Unmoored World (True Ending!)",
          titleEn: "Legado — Como Entrar no Mundo Desamarrado (Final Verdadeiro!)",
          category: "main",
          missable: true,
          highRisk: true,
          timed: false,
          shortGiver: "Moonglint Tower -> Flight on the Dragon's Back",
          giver: "Automatic upon reaching the summit of Moonglint Tower",
          cutoffLabel: "Use the Godsbane Blade on yourself at the Dragon's chest!",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "Win the opening clash and, facing the Dragon, refuse to walk away by attacking it to trigger the flight on its back.",
            "EXACT TRUE ENDING STEP: while the Dragon flies, climb/crawl down its back to the GLOWING HEART on its chest.",
            "Standing over the glowing chest, open your Inventory, select 'Empowered Godsbane Blade' -> 'Use' -> press the prompt to use it on yourself!",
            "(If you defeated the Dragon normally in the arena without doing this: during the credits in the throne room, DO NOT just sit still — speak twice with the glowing figure 'The Pathfinder' near the throne to jump straight back to the flight on the Dragon's back!)"
          ],
          pitfalls: [],
          items: ["Empowered Godsbane Blade"],
          summary: "Climb down to the Dragon's chest in mid-flight and use the Empowered Godsbane Blade on yourself.",
          prereqIds: ["mq-the-guardian-gigantus"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Legacy"
        },
        {
          type: "quest",
          id: "mq-unmoored-world-setup",
          titlePt: "Unmoored World: Golden Rules, Dreams Apart & A Scholarly Pursuit",
          titleEn: "Mundo Desamarrado: Regras de Ouro, Sonhos Separados & Uma Busca Erudita",
          category: "main",
          missable: false,
          highRisk: true,
          timed: true,
          shortGiver: "Dry Seafloor -> Bakbattahl -> Seafloor Shrine",
          giver: "Automatic upon awakening in the Unmoored World",
          cutoffLabel: "~12 REST LIMIT! Only sleep if necessary (Allheal Elixir restores max HP without advancing days!)",
          guideStyle: "detailed",
          prepare: [
            "HOW TIME WORKS HERE: there is no day/night cycle; every bed/inn rest advances 1 DAY and pushes the red brine fog closer (total limit of ~12 rests! Campfires here only cook and swap skills!).",
            "FALL ORDER IF YOU SLEEP WITHOUT CLOSING BEACONS: 1st Volcanic Island Camp (after 4th rest / Day 5), 2nd Excavation Site (after 5th / Day 6), 3rd Sacred Arbor (after 7th / Day 8), 4th Vernworth & Bakbattahl (after 9th / Day 10).",
            "TO AVOID SPENDING DAYS: use Allheal Elixir to cure grey max-HP loss, Wakestones if downed (dying without reviving resets to your last rest or the start of the Post-Game!), and swap hired Pawns at a Riftstone."
          ],
          steps: [
            "1) Activate the FIXED Portcrystal east of the Seafloor Shrine — this automatically unlocks the fixed crystals at Sacred Arbor and Agamen Volcanic Island! Speak with Rothais and Luz to start 'Halls of the First Dawn' (the 5 evacuations).",
            "2) Dreams Apart: go to Bakbattahl (Forbidden Magick Research Lab) and speak with Phaesus to recover your Main Pawn!",
            "3) A Scholarly Pursuit: outside Bakbattahl's palace there is a red quest beacon (NOT a boss and doesn't lock anything!) — interacting with it starts 'A Scholarly Pursuit' with Phaesus (accompany him to the fallen Purgener remains and escort him back to the Shrine!).",
            "4) Close the boss Red Beacons (Purgeners) across the map: each defeated boss halts and delays the red fog's advance!"
          ],
          pitfalls: [
            "Avoid sleeping at inns/houses until all regions are evacuated (and keep a backup rest or carry plenty of Allheal Elixirs & Wakestones!)."
          ],
          items: [],
          summary: "Activate the Seafloor Shrine Portcrystal, recover your Pawn in 'Dreams Apart', and finish 'A Scholarly Pursuit' with Phaesus.",
          prereqIds: ["mq-legacy-true-ending"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Halls+of+the+First+Dawn"
        },
        {
          type: "quest",
          id: "mq-unmoored-evacuations",
          titlePt: "Evacuate All 5 Regions (Exact Step-by-Step With Zero Traps!)",
          titleEn: "Evacuar Todas as 5 Regiões (Passo a Passo Exato Sem Pegadinhas!)",
          category: "side",
          missable: true,
          highRisk: true,
          timed: true,
          shortGiver: "Bakbattahl, Volcanic Island, Excavation Site, Vernworth & Sacred Arbor",
          giver: "Leaders of the 5 regions after starting 'Halls of the First Dawn' with Rothais",
          cutoffLabel: "Evacuate ALL 5 regions before the fog swallows them (avoid resting!) and before the final beacon",
          guideStyle: "detailed",
          prepare: [
            "Stockpile FRESH (non-rotten) food for the market dispute in Bakbattahl",
            "1x Pawn with 'Woodland Wordsmith' when visiting Sacred Arbor",
            "TIP: prioritize outer-edge regions if you plan to sleep at all (Volcanic Island & Excavation Site fall first!)"
          ],
          steps: [
            "1) Bakbattahl ('Civil Unrest'): speak with Menella near the palace and resolve ALL 3 DISPUTES peacefully: A) Residential Ward (Grantt & Abba): DO NOT attack — just run/block with a shield until they stop; B) Central Market (Glint & Nomos): choose 'Neither of you is wrong' and give FRESH food to the nearby children; C) Vocation Guild (Nabrah & Scario): agree to 'Witness the duel'! Return to Menella, then enter Nadinia's quarters to finish.",
            "2) Volcanic Island Camp ('The Importance of Aiding Ernesto' — 1st to fall if you sleep!): talk to Ernesto -> convince and escort Gautstafr & Cliodhna from their western home to camp (carry Gautstafr if he walks slow) -> talk to Lamond near the hot springs and pick the 1st option ('Protect the blacksmith and his wife') -> report to Ernesto!",
            "3) Excavation Site ('Shepherd of the Pawns' — 2nd to fall if you sleep!): defeat the Golem at the entrance with Henrique -> follow him to the Pawn gaol -> use the 'Overseers' Lodging Key' on the locked house across from the inn to loot the 'Diminished Godsbane' from the Overseer's body -> hand it to Henrique!",
            "4) Vernworth ('The Regent's Resolve'): talk to Brant at the tavern, then Sven on the 2nd floor of the castle. A) Convincing Queen Disa: if you completed 'The Ornate Box', grab the box from the cabinet in her room and bring it to Sven (he reads the secret letter and convinces her!); if you didn't do the box, PHYSICALLY PICK UP DISA in your arms and carry her to Sven's room! B) At the oxcart station, draw your weapon (or grab Allard) to intimidate him into freeing the carts -> report to Sven.",
            "5) Sacred Arbor ('Wandering Roots'): with a Woodland Wordsmith Pawn, talk to Glyndwr and Taliesin. If you healed the tree in Act 4, take the 'Arborheart Sapling', plant it in the glowing dirt mound in the northwest of the Seafloor Shrine, and return to tell Taliesin (or talk to him 3 times insisting on evacuating)."
          ],
          pitfalls: [
            "Bakbattahl has 3 separate disputes — attacking the brawlers in the Residential Ward lowers your reward; give NON-rotten food to the children!",
            "In Vernworth without the Ornate Box, talking to Disa won't work: carry her directly to Sven's room!"
          ],
          items: ["Diminished Godsbane", "Arborheart Sapling"],
          summary: "Evacuate Bakbattahl (3 disputes), Volcanic Island, Excavation Site (key + Diminished Godsbane), Vernworth, and Sacred Arbor.",
          prereqIds: ["mq-unmoored-world-setup"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Halls+of+the+First+Dawn"
        },
        {
          type: "quest",
          id: "mq-when-wills-collide",
          titlePt: "When Wills Collide & Halls of the First Dawn (True Ending!)",
          titleEn: "Quando Vontades Colidem & Salões da Primeira Aurora (Final Verdadeiro!)",
          category: "main",
          missable: false,
          highRisk: false,
          timed: false,
          shortGiver: "Talos's Body (Volcanic Island) -> Final Red Beacon (Seafloor Shrine)",
          giver: "When Wills Collide (at Talos's body after Dreams Apart) -> Final Beacon at the Shrine",
          cutoffLabel: null,
          guideStyle: "detailed",
          prepare: ["Before interacting with the final Red Beacon at the Seafloor Shrine, buy everything you want with Wyrmslife Crystals from The Dragonforged!"],
          steps: [
            "WHEN WILLS COLLIDE: after recovering your Main Pawn in 'Dreams Apart', stop by Talos's body on Volcanic Island to trigger the special scene where your Pawn takes control of the colossus!",
            "CLEAR THE RED BEACONS: make sure you have completed all 5 evacuations above and defeated every Red Beacon boss on the map.",
            "HALLS OF THE FIRST DAWN (TRUE ENDING): finally, rest if you want to see all evacuated merchants gathered at the Seafloor Shrine, then interact with the central RED BEACON at the Shrine to begin the finale atop the Dragon and complete the game!"
          ],
          pitfalls: [],
          items: [],
          summary: "Visit Talos ('When Wills Collide'), evacuate every town, and touch the Seafloor Shrine's Red Beacon for the True Ending.",
          prereqIds: ["mq-unmoored-evacuations"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/When+Wills+Collide"
        }
      ]
    }
  ],

  portcrystals: {
    title: "Portable Portcrystals (7 in 1st Playthrough)",
    intro: "You can place up to 10 portable Portcrystals across the map (and pick them up anytime to relocate). The world already has 6 fixed Portcrystals during the main campaign (+ 3 more in the Post-Game), and the Eternal Ferrystone (infinite fast travel) is automatically given by Captain Brant during 'Seat of the Sovran'. Never try to forge Portcrystals at Ibrahim's — the copy turns into a useless fake 'Partcrystal'.",
    items: [
      {
        id: "pc-monster-culling",
        titlePt: "1. Captain Brant's Reward — 'Monster Culling'",
        missable: false,
        summary: "Automatically given by Captain Brant in Vernworth upon completing the main quest 'Monster Culling' (Act 2)."
      },
      {
        id: "pc-elves",
        titlePt: "2. Elven Quest — 'A Trial of Archery'",
        missable: true,
        summary: "MISSABLE: Complete 'Gift of the Bow', then rescue Doireann from the Ogre in the Ancestral Chamber during 'A Trial of Archery' (speak with Taliesin in Sacred Arbor)."
      },
      {
        id: "pc-griffin-nest",
        titlePt: "3. Forested Griffin's Nest (Misty Marshes)",
        missable: false,
        summary: "Lying on the ground inside the Griffin's Nest on the south/southwest edge of Misty Marshes — right beside the area where you rescue Ser Gregor in 'Till Death Do Us Part'."
      },
      {
        id: "pc-brant",
        titlePt: "4. Captain Brant's Reward — 'Feast of Deception'",
        missable: false,
        summary: "Automatically handed to you by Captain Brant at night in Vernworth's tavern after completing the coronation in 'Feast of Deception' (end of Act 2)."
      },
      {
        id: "pc-sphinx-madness",
        titlePt: "5. The Sphinx — Riddle of Madness (Mountain Shrine)",
        missable: true,
        summary: "MISSABLE: At the Mountain Shrine, solve the Sphinx's 2nd riddle ('Riddle of Madness' — place your own Main Pawn on the pedestal) and open the chest."
      },
      {
        id: "pc-sphinx-conviction",
        titlePt: "6. The Sphinx — Riddle of Conviction (Duplicating 1 Portcrystal)",
        missable: true,
        summary: "MISSABLE: On the 4th riddle ('Riddle of Conviction'), hand her 1 portable Portcrystal (use the one you just won in Riddle 2!) — she returns the original AND puts a working duplicate in the chest."
      },
      {
        id: "pc-dragonforged",
        titlePt: "7. The Dragonforged's Shop (20 Wyrmslife Crystals)",
        missable: false,
        summary: "Sold for 20x Wyrmslife Crystal at The Dragonforged's cave in Bay Wayside Shrine (northeast of Bakbattahl, visited in Act 4)."
      }
    ],
    fixedItems: [
      {
        name: "Fixed 1 · Melve",
        desc: "By the stables next to Ulrika's House. Simply touch it once when visiting the village in Act 1."
      },
      {
        name: "Fixed 2 · Vernworth (Capital)",
        desc: "Outside the Vermund Grand Riftstone building. Activate it as soon as you reach the capital."
      },
      {
        name: "Fixed 3 · Harve Village (Southwest Coast)",
        desc: "On the southwest tip of Harve Village, right near the beach."
      },
      {
        name: "Fixed 4 · Checkpoint Rest Town",
        desc: "In the center of the border town, south of the inn and near the Riftstone."
      },
      {
        name: "Fixed 5 · Bakbattahl (Battahl Capital)",
        desc: "On the main avenue near the Mercantile Ward, just past the entrance. Do not spend a portable here."
      },
      {
        name: "Fixed 6 · Volcanic Island Camp",
        desc: "Just south of the camp's north entrance, between two ballistae. Do not spend a portable here."
      },
      {
        name: "Post-Game Fixed · Unmoored World",
        desc: "Seafloor Shrine (east of the shrine — activate this first!), Sacred Arbor (north side — NOT fixed before the Post-Game!), and Agamen Volcanic Island (southeast coastal trail)."
      },
      {
        name: "Place First · High Priority",
        desc: "1st Sacred Arbor (no fixed crystal in normal play and no oxcart); 2nd Mountain Shrine / Ancient Battleground (Sphinx Part 1 & Hugo's rescue); 3rd Frontier Shrine (Sphinx Part 2)."
      },
      {
        name: "Place Next · Late-Game Support",
        desc: "4th Excavation Site (far southeast, useful in the endgame & evacuation); 5th Windwalker's Home / Caliginous Depths (Gautstafr's Dwarven Smithing & Medusa); 6th Bay Wayside Shrine (The Dragonforged) or The Nameless Village."
      }
    ]
  }
};
