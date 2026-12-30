// Static game data. Loaded by index.html before its main script.

// ---- KARAK ----
const KARAK_HEROES = [
  "Horan the Warrior",
  "Aderyn the Thief",
  "Argentus the Wizard",
  "Taia the Oracle",
  "Victorius the Swordsman",
  "Lord Xanros the Warlock"
];

const HERO_IMAGES = {
  "Horan the Warrior": "images/karak/horan.jpeg",
  "Aderyn the Thief": "images/karak/aderyn.jpeg",
  "Argentus the Wizard": "images/karak/argentus.jpeg",
  "Taia the Oracle": "images/karak/taia.jpeg",
  "Victorius the Swordsman": "images/karak/victorius.jpeg",
  "Lord Xanros the Warlock": "images/karak/xanros.jpeg"
};

// Fallback SVG emblems for Karak heroes
const HERO_GRAPHICS = {
  "Horan the Warrior": {
    bg: "#3b1d1d", border: "#d95f5f",
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#f6c2b8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <path d="M32 6L52 14V30C52 43 43 52 32 58C21 52 12 43 12 30V14L32 6Z" fill="#5c2626"/>
            <path d="M32 16V44M22 26H42" stroke="#ffd9c8" stroke-width="3.5"/>
          </svg>`
  },
  "Aderyn the Thief": {
    bg: "#1b2e26", border: "#4d9e6b",
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#b9f0cc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 48L44 18M38 14L50 26L46 30L34 18L38 14Z" fill="#2c543e"/>
            <path d="M14 48L10 54L16 50" fill="#b9f0cc"/>
            <circle cx="24" cy="24" r="6" stroke="#7bd99c"/>
          </svg>`
  },
  "Argentus the Wizard": {
    bg: "#1b2538", border: "#5b9bd5",
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#c2e0ff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <path d="M10 48L32 10L54 48H10Z" fill="#243a5e"/>
            <ellipse cx="32" cy="48" rx="26" ry="6" fill="#2f4b78"/>
            <circle cx="32" cy="28" r="4" fill="#ffe082" stroke="#ffe082"/>
          </svg>`
  },
  "Taia the Oracle": {
    bg: "#332a17", border: "#d4a34a",
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#ffe8a3" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <path d="M8 32C15 19 24 14 32 14C40 14 49 19 56 32C49 45 40 50 32 50C24 50 15 45 8 32Z" fill="#4f3e1d"/>
            <circle cx="32" cy="32" r="8" fill="#d4a34a" stroke="#fff3c4"/>
            <circle cx="32" cy="32" r="3" fill="#241b0b"/>
          </svg>`
  },
  "Victorius the Swordsman": {
    bg: "#2b2927", border: "#c7b9a5",
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#f0e6d2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 50L48 16M50 50L16 16" stroke="#f5ebd6" stroke-width="3.5"/>
            <path d="M18 38L26 46M38 46L46 38" stroke="#d4a34a" stroke-width="4"/>
          </svg>`
  },
  "Lord Xanros the Warlock": {
    bg: "#2b1936", border: "#a66dd4",
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#e4c2ff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 22C12 16 12 10 18 8C20 14 24 18 28 20M46 22C52 16 52 10 46 8C44 14 40 18 36 20" stroke="#c892f5"/>
            <circle cx="32" cy="34" r="15" fill="#432357"/>
            <circle cx="26" cy="32" r="3" fill="#ff9ef0" stroke="none"/>
            <circle cx="38" cy="32" r="3" fill="#ff9ef0" stroke="none"/>
            <path d="M26 42H38" stroke="#e4c2ff"/>
          </svg>`
  }
};

// ---- GLOOMHAVEN ----
const GH_GRAPHICS = {
  hero: {
    bg: "#1f2e3b", border: "#5b9bd5",
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#cbe6ff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <path d="M16 30C16 18 23 12 32 12C41 12 48 18 48 30V48L32 54L16 48V30Z" fill="#2c4459"/>
            <path d="M22 30H42M32 30V48" stroke="#ffd166" stroke-width="3"/>
          </svg>`
  },
  monster: {
    bg: "#3b1b1b", border: "#d95f5f",
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#ffc2c2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="32" cy="28" r="16" fill="#592323"/>
            <path d="M24 44V52H40V44" fill="#592323"/>
            <circle cx="26" cy="26" r="3.5" fill="#12100e" stroke="none"/>
            <circle cx="38" cy="26" r="3.5" fill="#12100e" stroke="none"/>
            <path d="M28 38H36" stroke="#ffc2c2"/>
          </svg>`
  },
  // Jaws of the Lion characters
  red_guard: {
    bg: "#3b1a16", border: "#d9604a",
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#ffc9b8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <path d="M32 8L52 15V31C52 43 43 51 32 57C21 51 12 43 12 31V15L32 8Z" fill="#6b2a20"/>
            <circle cx="32" cy="31" r="8" fill="#d9604a"/>
          </svg>`
  },
  hatchet: {
    bg: "#1a2b38", border: "#5fa3c7",
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#c8e9fa" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 54L40 14" stroke-width="4"/>
            <path d="M36 12C46 10 54 18 54 30C46 30 38 28 31 24L36 12Z" fill="#2f5b75"/>
          </svg>`
  },
  voidwarden: {
    bg: "#251b38", border: "#9b7fd1",
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#dccbff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="32" cy="32" r="21" fill="#3d2b5e"/>
            <path d="M40 18C30 20 25 26 25 33C25 40 31 46 40 46C28 52 16 44 16 32C16 20 28 12 40 18Z" fill="#9b7fd1"/>
          </svg>`
  },
  demolitionist: {
    bg: "#38280f", border: "#dd9a3c",
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="#ffe0ad" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="28" cy="38" r="17" fill="#5e431a"/>
            <path d="M40 26L46 20C49 17 53 18 54 22"/>
            <path d="M54 10V14M60 20H57M48 12L50 15" stroke="#ffb03b"/>
          </svg>`
  }
};

// Total XP needed for levels 1-9
const XP_LEVELS = [0, 45, 95, 150, 210, 275, 345, 420, 500];

// Max HP at levels 1-9
const HP_HIGH = [10, 12, 14, 16, 18, 20, 22, 24, 26];
const HP_MID = [8, 9, 11, 12, 14, 15, 17, 18, 20];
const HP_LOW = [6, 7, 8, 9, 10, 11, 12, 13, 14];

const GH_CLASSES = [
  { key: "hero", label: "Generic Hero", img: "images/gloomhaven/gh-hero.jpeg" },
  { key: "bruiser", label: "Bruiser (Inox)", img: "images/gloomhaven/gh-bruiser.jpeg", hp: HP_HIGH },
  { key: "silent_knife", label: "Silent Knife (Human)", img: "images/gloomhaven/gh-silent-knife.jpeg", hp: HP_MID },
  { key: "spellweaver", label: "Spellweaver (Orchid)", img: "images/gloomhaven/gh-spellweaver.jpeg", hp: HP_LOW },
  { key: "tinkerer", label: "Tinkerer (Quatryl)", img: "images/gloomhaven/gh-tinkerer.jpeg", hp: HP_MID },
  { key: "cragheart", label: "Cragheart (Savvas)", img: "images/gloomhaven/gh-cragheart.jpeg", hp: HP_HIGH },
  { key: "mindthief", label: "Mindthief (Vermling)", img: "images/gloomhaven/gh-mindthief.jpeg", hp: HP_LOW },
  { key: "monster", label: "Monster / Enemy", img: "images/gloomhaven/gh-monster.jpeg" }
];

const GH_ELEMENTS = ["Fire", "Ice", "Air", "Earth", "Light", "Dark"];
const GH_CONDITIONS = [
  "Poison", "Wound", "Stun", "Muddle", "Immobilize",
  "Disarm", "Regenerate", "Strengthen", "Invisible"
];

// ---- GLOOMHAVEN: JAWS OF THE LION ----
const JOTL_CLASSES = [
  { key: "hero", label: "Generic Hero", img: "images/gloomhaven/gh-hero.jpeg" },
  { key: "red_guard", label: "Red Guard (Valrath)", img: "images/jotl/jotl-red-guard.jpeg", hp: HP_HIGH },
  { key: "hatchet", label: "Hatchet (Inox)", img: "images/jotl/jotl-hatchet.jpeg", hp: HP_MID },
  { key: "voidwarden", label: "Voidwarden (Human)", img: "images/jotl/jotl-voidwarden.jpeg", hp: HP_LOW },
  { key: "demolitionist", label: "Demolitionist (Quatryl)", img: "images/jotl/jotl-demolitionist.jpeg", hp: HP_MID },
  { key: "monster", label: "Monster / Enemy", img: "images/gloomhaven/gh-monster.jpeg" }
];
// Same as Gloomhaven 2e, but without Regenerate
const JOTL_CONDITIONS = GH_CONDITIONS.filter(c => c !== "Regenerate");

// ---- ARKHAM HORROR 2E ----
// skills: highest value of each skill. A slider has 4 stops: the first skill
// rises to its highest while the paired one falls from its highest.
const ARKHAM_INVESTIGATORS = [
  { key: "amanda-sharpe", name: "Amanda Sharpe", role: "Student", sanity: 5, stamina: 5, focus: 3, money: 1, clues: 1,
    skills: { speed: 4, sneak: 4, fight: 4, will: 4, lore: 4, luck: 4 },
    ability: "Studious: when drawing Skills, draw one extra, then discard one of them." },
  { key: "ashcan-pete", name: "\"Ashcan\" Pete", role: "Drifter", sanity: 4, stamina: 6, focus: 1, money: 1, clues: 3,
    skills: { speed: 3, sneak: 6, fight: 5, will: 5, lore: 3, luck: 3 },
    ability: "Scrounge: when drawing Common Items, Unique Items or Spells, you may draw from the top or bottom of the deck. You may look at the bottom card of those decks at any time." },
  { key: "bob-jenkins", name: "Bob Jenkins", role: "Salesman", sanity: 4, stamina: 6, focus: 1, money: 9, clues: 0,
    skills: { speed: 5, sneak: 3, fight: 4, will: 6, lore: 3, luck: 4 },
    ability: "Shrewd Dealer: when drawing Common Items, draw one extra, then discard one of them." },
  { key: "carolyn-fern", name: "Carolyn Fern", role: "Psychologist", sanity: 6, stamina: 4, focus: 2, money: 7, clues: 1,
    skills: { speed: 3, sneak: 3, fight: 4, will: 4, lore: 5, luck: 5 },
    ability: "Psychology: in Upkeep, restore 1 Sanity to yourself or someone in your location (not above their maximum)." },
  { key: "darrell-simmons", name: "Darrell Simmons", role: "Photographer", sanity: 4, stamina: 6, focus: 2, money: 4, clues: 1, status: ["Retainer"],
    skills: { speed: 5, sneak: 3, fight: 5, will: 4, lore: 3, luck: 4 },
    ability: "Hometown Advantage: for Arkham location encounters, draw 2 cards and choose one. Doesn't work in Other Worlds." },
  { key: "dexter-drake", name: "Dexter Drake", role: "Magician", sanity: 5, stamina: 5, focus: 2, money: 5, clues: 0,
    skills: { speed: 5, sneak: 4, fight: 4, will: 3, lore: 5, luck: 3 },
    ability: "Magical Gift: when drawing Spells, draw one extra, then discard one of them." },
  { key: "gloria-goldberg", name: "Gloria Goldberg", role: "Author", sanity: 6, stamina: 4, focus: 2, money: 7, clues: 2,
    skills: { speed: 4, sneak: 3, fight: 3, will: 5, lore: 4, luck: 5 },
    ability: "Psychic Sensitivity: for Other World encounters, draw 2 matching cards and choose one. Doesn't work in Arkham." },
  { key: "harvey-walters", name: "Harvey Walters", role: "Professor", sanity: 7, stamina: 3, focus: 2, money: 5, clues: 1,
    skills: { speed: 3, sneak: 5, fight: 3, will: 3, lore: 6, luck: 4 },
    ability: "Strong Mind: reduce every Sanity loss by 1 (minimum 0)." },
  { key: "jenny-barnes", name: "Jenny Barnes", role: "Dilettante", sanity: 6, stamina: 4, focus: 1, money: 10, clues: 0,
    skills: { speed: 3, sneak: 4, fight: 4, will: 5, lore: 4, luck: 5 },
    ability: "Trust Fund: gain $1 every Upkeep." },
  { key: "joe-diamond", name: "Joe Diamond", role: "Private Eye", sanity: 4, stamina: 6, focus: 3, money: 8, clues: 3,
    skills: { speed: 6, sneak: 4, fight: 5, will: 3, lore: 3, luck: 3 },
    ability: "Hunches: roll 1 extra bonus die whenever you spend a Clue to add to a roll." },
  { key: "kate-winthrop", name: "Kate Winthrop", role: "Scientist", sanity: 6, stamina: 4, focus: 1, money: 7, clues: 2,
    skills: { speed: 4, sneak: 5, fight: 4, will: 3, lore: 5, luck: 4 },
    ability: "Science!: gates and monsters can't appear in your location. Ones already there stay, and monsters can still move in." },
  { key: "mandy-thompson", name: "Mandy Thompson", role: "Researcher", sanity: 5, stamina: 5, focus: 2, money: 6, clues: 4,
    skills: { speed: 4, sneak: 5, fight: 3, will: 5, lore: 4, luck: 3 },
    ability: "Research: once per turn, after anyone makes a skill check, they re-roll all the dice that weren't successes." },
  { key: "michael-mcglen", name: "Michael McGlen", role: "Gangster", sanity: 3, stamina: 7, focus: 1, money: 8, clues: 0,
    skills: { speed: 5, sneak: 4, fight: 6, will: 4, lore: 3, luck: 3 },
    ability: "Strong Body: reduce every Stamina loss by 1 (minimum 0)." },
  { key: "monterey-jack", name: "Monterey Jack", role: "Archaeologist", sanity: 3, stamina: 7, focus: 2, money: 7, clues: 0,
    skills: { speed: 4, sneak: 3, fight: 5, will: 3, lore: 4, luck: 5 },
    ability: "Archaeology: when drawing Unique Items, draw one extra, then discard one of them." },
  { key: "sister-mary", name: "Sister Mary", role: "Nun", sanity: 7, stamina: 3, focus: 1, money: 0, clues: 0, status: ["Blessed"],
    skills: { speed: 4, sneak: 4, fight: 3, will: 4, lore: 4, luck: 6 },
    ability: "Guardian Angel: never Lost in Time and Space. Go to the Asylum if Sanity is 0, the Hospital if Stamina is 0, or South Church otherwise." },
  { key: "vincent-lee", name: "Vincent Lee", role: "Doctor", sanity: 5, stamina: 5, focus: 2, money: 9, clues: 1,
    skills: { speed: 3, sneak: 5, fight: 3, will: 4, lore: 5, luck: 4 },
    ability: "Physician: in Upkeep, restore 1 Stamina to yourself or someone in your location (not above their maximum)." }
];
// Doom track lengths. The max is also editable on screen.
const ARKHAM_ANCIENT_ONES = {
  "Azathoth": 14, "Cthulhu": 13, "Hastur": 13, "Ithaqua": 11,
  "Nyarlathotep": 11, "Shub-Niggurath": 12, "Yig": 10, "Yog-Sothoth": 12
};
const ARKHAM_SKILL_PAIRS = [["speed", "sneak"], ["fight", "will"], ["lore", "luck"]];
const ARKHAM_STATUSES = ["Delayed", "Blessed", "Cursed", "Retainer", "Deputy"];
const ARKHAM_MAX_PLAYERS = 8;
const ARKHAM_TERROR_EVENTS = [
  { at: 3, text: "General Store closed" },
  { at: 6, text: "Curiositie Shoppe closed" },
  { at: 9, text: "Ye Olde Magick Shoppe closed" },
  { at: 10, text: "Monster limit removed!" }
];
// Limits for a number of players
function arkhamLimits(players) {
  const n = Math.min(ARKHAM_MAX_PLAYERS, Math.max(1, players));
  return { monsters: n + 3, outskirts: 8 - n, gates: 9 - Math.ceil(n / 2) };
}

// ---- D&D: DRAGONS OF STORMWRECK ISLE ----
// hp: max HP at levels 1-3, using average rolls when leveling up.
// resources: max is per level; dots are tapped on and off, a pool is a number.
// reset: "short" comes back on a short or long rest, "long" only on a long rest.
const FULL_CASTER_SLOTS = [
  { key: "slot1", label: "1st-Level Slots", max: [2, 3, 4], reset: "long" },
  { key: "slot2", label: "2nd-Level Slots", max: [0, 0, 2], reset: "long" }
];
const STORM_HEROES = [
  { key: "cleric", name: "Hill Dwarf Cleric", hp: [11, 19, 27], ac: 18, speed: 25, die: "d8",
    resources: [...FULL_CASTER_SLOTS, { key: "channel", label: "Channel Divinity", max: [0, 1, 1], reset: "short" }],
    abilities: [
      [1, "Cure Wounds (action, touch): heal 1d8 + your Wisdom modifier."],
      [1, "Healing Word (bonus action, 60 ft): heal 1d4 + your Wisdom modifier."],
      [1, "Guiding Bolt (action, 120 ft): spell attack for 4d6 radiant. The next attack against the target has advantage."],
      [1, "Dwarf: resistance to poison damage and advantage on saves against poison. Heavy armor doesn't slow you down."],
      [2, "Channel Divinity, Turn Undead (action): undead within 30 ft that fail a Wisdom save must flee from you for 1 minute."]
    ] },
  { key: "fighter", name: "Wood Elf Fighter", hp: [12, 20, 28], ac: 14, speed: 35, die: "d10",
    resources: [
      { key: "secondWind", label: "Second Wind", max: [1, 1, 1], reset: "short" },
      { key: "actionSurge", label: "Action Surge", max: [0, 1, 1], reset: "short" }
    ],
    abilities: [
      [1, "Second Wind (bonus action): heal 1d10 + your level."],
      [1, "Archery: +2 to hit with ranged weapons."],
      [1, "Elf: advantage on saves against being charmed, and magic can't put you to sleep."],
      [2, "Action Surge: take one extra action on your turn."]
    ] },
  { key: "paladin", name: "Human Paladin", hp: [12, 20, 28], ac: 18, speed: 30, die: "d10",
    resources: [
      { key: "slot1", label: "1st-Level Slots", max: [0, 2, 3], reset: "long" },
      { key: "layOnHands", label: "Lay on Hands", max: [5, 10, 15], reset: "long", pool: true },
      { key: "channel", label: "Channel Divinity", max: [0, 0, 1], reset: "short" }
    ],
    abilities: [
      [1, "Lay on Hands (action, touch): heal any amount from your pool, or spend 5 points to cure one disease or poison."],
      [1, "Divine Sense (action): sense celestials, fiends and undead within 60 ft."],
      [2, "Divine Smite: when you hit in melee, spend a spell slot for +2d8 radiant damage (+3d8 against undead or fiends)."],
      [3, "Channel Divinity: use it if your sheet includes a Sacred Oath."]
    ] },
  { key: "rogue", name: "Lightfoot Halfling Rogue", hp: [9, 15, 21], ac: 14, speed: 25, die: "d8",
    resources: [],
    abilities: [
      [1, "Sneak Attack: once per turn, +1d6 damage (+2d6 at level 3) with a finesse or ranged weapon if you have advantage, or if an ally is within 5 ft of the target and you don't have disadvantage."],
      [1, "Lucky: when you roll a 1 on an attack, check or save, reroll it and use the new roll."],
      [2, "Cunning Action (bonus action): Dash, Disengage or Hide."]
    ] },
  { key: "wizard", name: "High Elf Wizard", hp: [8, 14, 20], ac: 12, speed: 30, die: "d6",
    resources: [...FULL_CASTER_SLOTS, { key: "arcaneRecovery", label: "Arcane Recovery", max: [1, 1, 1], reset: "long" }],
    abilities: [
      [1, "Magic Missile (action, 120 ft): 3 darts that always hit, 1d4 + 1 force each."],
      [1, "Sleep (action, 90 ft): roll 5d8. Creatures with the lowest HP fall asleep first, up to that total."],
      [1, "Shield (reaction): +5 AC until your next turn, including against the attack that triggered it. Blocks Magic Missile."],
      [1, "Arcane Recovery: once per day after a short rest, recover spell slots adding up to half your level (rounded up)."],
      [1, "Elf: advantage on saves against being charmed, and magic can't put you to sleep."]
    ] }
];
const STORM_MAX_LEVEL = 3;
const STORM_MAX_HEROES = 8;
const STORM_PLACES = ["Dragon's Rest", "Seagrow Caves", "Cursed Shipwreck", "Clifftop Observatory"];
// [AC, HP] filled in when one of these names is picked; both can be changed
const STORM_MONSTERS = {
  "Zombie": [8, 22], "Kobold": [12, 5], "Winged Kobold": [13, 7], "Stirge": [14, 2],
  "Ghoul": [12, 22], "Harpy": [11, 38], "Myconid Sprout": [10, 7], "Myconid Adult": [12, 22],
  "Sparkrender": [17, 52]
};

// ---- GAME LIST ----
// Keys are stored as game_type in saved sessions, so don't rename them.
const GAMES = {
  karak: { label: "Karak", short: "Karak", panel: "panel-karak" },
  gloomhaven_2e: {
    label: "Gloomhaven 2e", short: "GH2e", panel: "panel-gloomhaven",
    classes: GH_CLASSES, conditions: GH_CONDITIONS
  },
  gloomhaven_jotl: {
    label: "Gloomhaven: Jaws of the Lion", short: "JotL", panel: "panel-gloomhaven",
    classes: JOTL_CLASSES, conditions: JOTL_CONDITIONS
  },
  arkham_2e: { label: "Arkham Horror 2e", short: "AH2e", panel: "panel-arkham" },
  stormwreck_isle: { label: "D&D: Dragons of Stormwreck Isle", short: "D&D", panel: "panel-stormwreck" },
  tiny_epic_dungeons: { label: "Tiny Epic Dungeons", short: "TED", panel: "panel-tinyepic" }
};
