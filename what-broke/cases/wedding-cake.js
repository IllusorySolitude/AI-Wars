// SPOILERS: this file holds the full solution to the case.
//
// Loaded by the page as a plain script and by Node with require(), so a person
// and a competing model always get exactly the same case.
{
const wrongTheory = why => ({ correct: false, why });

const CASE = {
  id: "wedding-cake",
  title: "The fall of the seven-tier cake",
  intro: "Hotel Bellweather, 15:42. A wedding cake taller than the bride has collapsed during the reception. Nobody is hurt. Nobody is admitting anything.",
  questions: 10,
  liarCount: 2,

  // What every witness knows and the player can see. These are always true.
  clues: [
    { title: "The break is at tier four", text: "Tiers one, two and three are still standing, and the table under them is level. Tier four is flat. Everything above it is on the carpet." },
    { title: "Four empty holes", text: "Every tier below the top one rests its load on four upright supports. In tier four, the four holes are there but nothing solid is in them. They are damp inside." },
    { title: "The room log", text: "Cake finished on its table at 11:30. Collapse at 15:42. The thermometer beside the table read 19°C from start to finish." },
  ],

  theories: [
    { id: "heat", label: "The buttercream melted in a hot room", ...wrongTheory("The thermometer read 19°C all day. Buttercream holds its shape at that temperature.") },
    { id: "table", label: "A table leg gave way", ...wrongTheory("The table was still level, with three tiers standing on it.") },
    { id: "slice", label: "Someone cut a slice and weakened it", ...wrongTheory("A slice really was cut, but from the back of tier two, and tier two never fell.") },
    { id: "tuba", label: "The tuba's low notes shook it apart", ...wrongTheory("The band's break started at 15:30. The tuba was in its case when the cake fell.") },
    { id: "missing", label: "Tier four's supports were never put in", ...wrongTheory("With no supports at all, tier four would have failed as soon as the next tier went on. It stood for more than four hours.") },
    { id: "swapped", label: "Tier four's supports were made of the wrong thing", correct: true, why: "They were breadsticks. They held while dry, then soaked up moisture from the raspberry filling for four hours until they buckled." },
  ],

  solution: "Odile Crumb's box held 20 beech dowels, but six tiers with four supports each need 24. She ran out at tier four and used four breadsticks from table six. Dry, they were stiff enough. By 15:42 the raspberry filling had softened them, tier four folded, and three tiers followed it down.",

  trail: [
    "The room was cool and the table level, so the fault was inside tier four.",
    "It stood for four hours, so something was holding it up at first.",
    "Six tiers need 24 supports. The chef opened one box of 20.",
    "The breadsticks on table six vanished before the guests arrived.",
    "The cake went with a soft crunch, not the crack of wood.",
  ],

  witnesses: [
    {
      id: "odile", name: "Odile Crumb", role: "Pastry chef", liar: true,
      opening: "I have built forty-one wedding cakes. Forty of them are not in the carpet.",
      reveal: "Lied about the supports. She said tier four had beech dowels. It had breadsticks.",
      voice: "Proud, precise and wounded. Speaks as if the cake were a cathedral.",
      knows: [
        "You baked and assembled the cake alone, finishing at 11:30.",
        "Seven tiers. Each of the lower six holds four upright supports. The top tier holds none.",
        "The filling between the tiers is fresh raspberry, and it is wet.",
        "You brought one box of beech dowels. The box held 20. You did not buy a second box.",
        "SECRET: you ran out of dowels at tier four and used four breadsticks from table six instead.",
        "You shooed the best man away from the kitchen door in the morning because he was picking at the icing.",
      ],
      lie: "You claim that every tier, tier four included, was supported by proper beech dowels. You never admit to the breadsticks, and you never admit running short.",
      slips: [
        "Asked how many dowels you had, bought or opened, say truthfully: one box of 20. You are proud of the brand and do not notice what the number implies.",
        "Asked how many supports each tier needs, say truthfully: four in each of the lower six tiers.",
        "Asked about breadsticks, be offended and change the subject. Do not say that you never touched them.",
        "Shown that 20 dowels cannot fill six tiers, become flustered, say the arithmetic of bakers is different, and still do not confess.",
      ],
      deflect: "You suggest the heat of the room or the vibrations of the tuba.",
    },
    {
      id: "rupert", name: "Rupert Vane", role: "Best man", liar: true,
      opening: "Terrible business. I was nowhere near it. Did someone say I was near it?",
      reveal: "Lied about the slice. He cut one from the back of tier two at 14:50. It was rude, but harmless.",
      voice: "Breezy, posh and far too helpful. Answers slightly more than he was asked.",
      knows: [
        "SECRET: at 14:50 you went behind the cake and ate a slice from the back of tier two with a fork.",
        "While you were there, you saw that tier four was bulging slightly at the sides, as if it were sinking.",
        "There is icing on your right cuff.",
        "At 15:42 you were across the room, rehearsing your speech. You heard gasps and turned round too late.",
        "You know nothing about how the cake was built.",
      ],
      lie: "You claim that you never went near the cake all day.",
      slips: [
        "If the detective mentions the icing on your cuff, a missing slice, or someone seeing you behind the cake, you crack. Admit the slice from tier two, beg them not to tell the bride, and mention that tier four was already bulging at 14:50.",
        "Until one of those is mentioned, never hint that you saw tier four.",
      ],
      deflect: "You blame the tuba. You have never trusted a tuba.",
    },
    {
      id: "nell", name: "Nell Harker", role: "Waiter", liar: false,
      opening: "I've got ninety coffees to pour, so ask me something good.",
      reveal: "Told the truth.",
      voice: "Dry, quick and observant. Unimpressed by everyone.",
      knows: [
        "You set out twelve baskets of breadsticks at 11:00, one on each table.",
        "At 11:20 the basket on table six was four breadsticks short, before any guest had arrived. You topped it up. Table six is the one nearest the kitchen door.",
        "Only kitchen and hotel staff were in the room at that time. You did not see who took them.",
        "At about 14:50 you saw Rupert Vane, the best man, behind the cake with a fork.",
        "The room felt cool all day. The cake table was solid; you helped carry it in.",
        "At 15:42 you were in the corridor and saw nothing of the fall itself.",
      ],
      slips: [
        "Asked in general whether you noticed anything odd, missing or out of place, mention the breadsticks as a small annoyance, without linking them to the cake.",
        "Asked about guests, Rupert, or who went near the cake, mention Rupert and the fork.",
      ],
    },
    {
      id: "gus", name: "Gus Pomfrey", role: "Tuba player", liar: false,
      opening: "Before you start: it is always the tuba's fault, until somebody checks.",
      reveal: "Told the truth.",
      voice: "Gentle, slow and used to being blamed.",
      knows: [
        "The band's break started at 15:30. Your tuba was in its case, and it was still there at 15:42.",
        "You were sitting two metres from the cake with a sandwich when it fell.",
        "You heard a soft crunch, like somebody stepping on damp toast. There was no crack or snap.",
        "The middle sank first, straight down. Then the top part leaned left and fell. Nobody was touching it.",
        "Earlier in the afternoon, when you played, the cake did not move.",
        "You know nothing about how the cake was built, and you did not see anyone cut it.",
      ],
      slips: [
        "Asked what you heard, describe the soft crunch.",
        "Asked what you saw, describe the middle sinking before the top fell.",
      ],
    },
  ],
};

if (typeof module !== "undefined") module.exports = CASE;
else globalThis.CASE = CASE;
}
