// D&D 5e (2014) character creator, levels 1-3, for Dragons of Stormwreck Isle.
// Rules data is from the System Reference Document 5.1 (CC BY 4.0), plus common
// races and backgrounds. Loaded by index.html before its main script.

const DND_ABILITIES = [["str", "Strength"], ["dex", "Dexterity"], ["con", "Constitution"],
  ["int", "Intelligence"], ["wis", "Wisdom"], ["cha", "Charisma"]];
const DND_SKILLS = {
  "Acrobatics": "dex", "Animal Handling": "wis", "Arcana": "int", "Athletics": "str", "Deception": "cha",
  "History": "int", "Insight": "wis", "Intimidation": "cha", "Investigation": "int", "Medicine": "wis",
  "Nature": "int", "Perception": "wis", "Performance": "cha", "Persuasion": "cha", "Religion": "int",
  "Sleight of Hand": "dex", "Stealth": "dex", "Survival": "wis"
};

const DWARF_TRAITS = ["Darkvision 60 ft.", "Resistance to poison damage and advantage on saves against poison.", "Heavy armor doesn't slow you down."];
const ELF_TRAITS = ["Darkvision 60 ft.", "Fey Ancestry: advantage on saves against being charmed, and magic can't put you to sleep."];
const HALFLING_TRAITS = ["Lucky: when you roll a 1 on an attack, check or save, reroll it and use the new roll.", "Brave: advantage on saves against being frightened.", "You can move through the space of larger creatures."];
const GNOME_TRAITS = ["Darkvision 60 ft.", "Gnome Cunning: advantage on Intelligence, Wisdom and Charisma saves against magic."];
const DWARF_WEAPONS = ["Battleaxe", "Handaxe", "Light Hammer", "Warhammer"];
const ELF_WEAPONS = ["Longsword", "Shortsword", "Shortbow", "Longbow"];
const DND_RACES = {
  "hill-dwarf": { name: "Hill Dwarf", speed: 25, bonus: { con: 2, wis: 1 }, hp: 1, weapons: DWARF_WEAPONS, traits: DWARF_TRAITS },
  "mountain-dwarf": { name: "Mountain Dwarf", speed: 25, bonus: { str: 2, con: 2 }, armor: ["light", "medium"], weapons: DWARF_WEAPONS, traits: DWARF_TRAITS },
  "high-elf": { name: "High Elf", speed: 30, bonus: { dex: 2, int: 1 }, skills: ["Perception"], weapons: ELF_WEAPONS, wizardCantrip: true, traits: ELF_TRAITS },
  "wood-elf": { name: "Wood Elf", speed: 35, bonus: { dex: 2, wis: 1 }, skills: ["Perception"], weapons: ELF_WEAPONS, traits: [...ELF_TRAITS, "Mask of the Wild: you can try to hide when only lightly obscured by nature."] },
  "lightfoot-halfling": { name: "Lightfoot Halfling", speed: 25, bonus: { dex: 2, cha: 1 }, traits: [...HALFLING_TRAITS, "Naturally Stealthy: you can hide behind creatures larger than you."] },
  "stout-halfling": { name: "Stout Halfling", speed: 25, bonus: { dex: 2, con: 1 }, traits: [...HALFLING_TRAITS, "Resistance to poison damage and advantage on saves against poison."] },
  "human": { name: "Human", speed: 30, bonus: { str: 1, dex: 1, con: 1, int: 1, wis: 1, cha: 1 }, traits: [] },
  "dragonborn": { name: "Dragonborn", speed: 30, bonus: { str: 2, cha: 1 }, resource: { key: "breath", label: "Breath Weapon", reset: "short" },
    traits: ["Breath Weapon (action): 2d6 damage of your dragon type, Dexterity or Constitution save for half.", "Resistance to your dragon type's damage."] },
  "forest-gnome": { name: "Forest Gnome", speed: 25, bonus: { int: 2, dex: 1 }, traits: [...GNOME_TRAITS, "You know the Minor Illusion cantrip and can share simple ideas with small beasts."] },
  "rock-gnome": { name: "Rock Gnome", speed: 25, bonus: { int: 2, con: 1 }, traits: [...GNOME_TRAITS, "Tinker: you can build tiny clockwork devices."] },
  "half-elf": { name: "Half-Elf", speed: 30, bonus: { cha: 2 }, flex: 2, anySkills: 2, traits: ELF_TRAITS },
  "half-orc": { name: "Half-Orc", speed: 30, bonus: { str: 2, con: 1 }, skills: ["Intimidation"], resource: { key: "relentless", label: "Relentless Endurance", reset: "long" },
    traits: ["Darkvision 60 ft.", "Relentless Endurance: when you drop to 0 HP, drop to 1 HP instead.", "Savage Attacks: roll one extra weapon die on a melee critical hit."] },
  "tiefling": { name: "Tiefling", speed: 30, bonus: { cha: 2, int: 1 }, traits: ["Darkvision 60 ft.", "Resistance to fire damage.", "You know the Thaumaturgy cantrip. From level 3 you can cast Hellish Rebuke once per long rest."] }
};
DND_RACES["dark-elf"] = { name: "Dark Elf (Drow)", speed: 30, bonus: { dex: 2, cha: 1 }, skills: ["Perception"], weapons: ["Rapier", "Shortsword", "Hand Crossbow"],
  traits: ["Darkvision 120 ft.", ELF_TRAITS[1], "Disadvantage on attacks and sight-based Perception in direct sunlight.", "You know the Dancing Lights cantrip. From level 3 you can cast Faerie Fire once per long rest."] };

const DND_BACKGROUNDS = {
  "Acolyte": [["Insight", "Religion"], 15], "Charlatan": [["Deception", "Sleight of Hand"], 15],
  "Criminal": [["Deception", "Stealth"], 15], "Entertainer": [["Acrobatics", "Performance"], 15],
  "Folk Hero": [["Animal Handling", "Survival"], 10], "Guild Artisan": [["Insight", "Persuasion"], 15],
  "Hermit": [["Medicine", "Religion"], 5], "Noble": [["History", "Persuasion"], 25],
  "Outlander": [["Athletics", "Survival"], 10], "Sage": [["Arcana", "History"], 10],
  "Sailor": [["Athletics", "Perception"], 10], "Soldier": [["Athletics", "Intimidation"], 10],
  "Urchin": [["Sleight of Hand", "Stealth"], 10], "Custom (any 2 skills)": [[], 10]
};

// [category, base AC, Dexterity limit, Strength needed]
const DND_ARMOR = {
  "Padded": ["light", 11, 99, 0], "Leather": ["light", 11, 99, 0], "Studded Leather": ["light", 12, 99, 0],
  "Hide": ["medium", 12, 2, 0], "Chain Shirt": ["medium", 13, 2, 0], "Scale Mail": ["medium", 14, 2, 0],
  "Breastplate": ["medium", 14, 2, 0], "Half Plate": ["medium", 15, 2, 0],
  "Ring Mail": ["heavy", 14, 0, 0], "Chain Mail": ["heavy", 16, 0, 13], "Splint": ["heavy", 17, 0, 15], "Plate": ["heavy", 18, 0, 15]
};

// [simple/martial + melee/ranged, damage, type, two-handed damage, tags: f finesse, 2 two-handed, t thrown, range]
const DND_WEAPONS = {
  "Club": ["SM", "1d4", "bludgeoning", "", ""], "Dagger": ["SM", "1d4", "piercing", "", "ft", 20],
  "Greatclub": ["SM", "1d8", "bludgeoning", "", "2"], "Handaxe": ["SM", "1d6", "slashing", "", "t", 20],
  "Javelin": ["SM", "1d6", "piercing", "", "t", 30], "Light Hammer": ["SM", "1d4", "bludgeoning", "", "t", 20],
  "Mace": ["SM", "1d6", "bludgeoning", "", ""], "Quarterstaff": ["SM", "1d6", "bludgeoning", "1d8", ""],
  "Sickle": ["SM", "1d4", "slashing", "", ""], "Spear": ["SM", "1d6", "piercing", "1d8", "t", 20],
  "Light Crossbow": ["SR", "1d8", "piercing", "", "2", 80], "Dart": ["SR", "1d4", "piercing", "", "ft", 20],
  "Shortbow": ["SR", "1d6", "piercing", "", "2", 80], "Sling": ["SR", "1d4", "bludgeoning", "", "", 30],
  "Battleaxe": ["MM", "1d8", "slashing", "1d10", ""], "Flail": ["MM", "1d8", "bludgeoning", "", ""],
  "Glaive": ["MM", "1d10", "slashing", "", "2"], "Greataxe": ["MM", "1d12", "slashing", "", "2"],
  "Greatsword": ["MM", "2d6", "slashing", "", "2"], "Halberd": ["MM", "1d10", "slashing", "", "2"],
  "Longsword": ["MM", "1d8", "slashing", "1d10", ""], "Maul": ["MM", "2d6", "bludgeoning", "", "2"],
  "Morningstar": ["MM", "1d8", "piercing", "", ""], "Pike": ["MM", "1d10", "piercing", "", "2"],
  "Rapier": ["MM", "1d8", "piercing", "", "f"], "Scimitar": ["MM", "1d6", "slashing", "", "f"],
  "Shortsword": ["MM", "1d6", "piercing", "", "f"], "Trident": ["MM", "1d6", "piercing", "1d8", "t", 20],
  "War Pick": ["MM", "1d8", "piercing", "", ""], "Warhammer": ["MM", "1d8", "bludgeoning", "1d10", ""],
  "Whip": ["MM", "1d4", "slashing", "", "f"], "Hand Crossbow": ["MR", "1d6", "piercing", "", "", 30],
  "Heavy Crossbow": ["MR", "1d10", "piercing", "", "2", 100], "Longbow": ["MR", "1d8", "piercing", "", "2", 150]
};

const DND_STYLES = {
  "Archery": "+2 to hit with ranged weapons (already included below).",
  "Defense": "+1 AC while wearing armor (already included).",
  "Dueling": "+2 damage with a one-handed melee weapon and no other weapon.",
  "Great Weapon Fighting": "reroll 1s and 2s on damage dice with two-handed melee weapons.",
  "Protection": "with a shield, use your reaction to give disadvantage on an attack against someone within 5 ft.",
  "Two-Weapon Fighting": "add your ability modifier to the damage of your off-hand attack."
};

const FULL_SLOTS = [[2, 3, 4], [0, 0, 2]];
const HALF_SLOTS = [[0, 2, 3], [0, 0, 0]];
const ROGUE_WEAPONS = ["Longsword", "Rapier", "Shortsword", "Hand Crossbow"];
const MAGE_WEAPONS = ["Dagger", "Dart", "Sling", "Quarterstaff", "Light Crossbow"];
// order: abilities from most to least useful, for suggested scores
// skills: [how many, from which]; expert/style: the level they start at
// spells: code in DND_SPELLS, ability, slots, cantrips known, spells known (or prepared)
const DND_CLASSES = {
  "barbarian": { name: "Barbarian", die: 12, saves: ["str", "con"], order: ["str", "con", "dex", "wis", "cha", "int"], armor: ["light", "medium", "shield"], simple: true, martial: true,
    skills: [2, ["Animal Handling", "Athletics", "Intimidation", "Nature", "Perception", "Survival"]],
    resources: [{ key: "rage", label: "Rage", max: () => [2, 2, 3], reset: "long" }],
    features: [[1, "Rage (bonus action): for 1 minute, +2 melee Strength damage, resistance to bludgeoning, piercing and slashing damage, and advantage on Strength checks and saves. Not in heavy armor."],
      [2, "Reckless Attack: attack with advantage using Strength this turn, but attacks against you also have advantage."], [2, "Danger Sense: advantage on Dexterity saves against things you can see."], [3, "Primal Path: choose your subclass."]] },
  "bard": { name: "Bard", die: 8, saves: ["dex", "cha"], order: ["cha", "dex", "con", "wis", "int", "str"], armor: ["light"], simple: true, weapons: ROGUE_WEAPONS,
    skills: [3, Object.keys(DND_SKILLS)], expert: 3,
    spells: { code: "b", ability: "cha", slots: FULL_SLOTS, cantrips: 2, known: [4, 5, 6] },
    resources: [{ key: "inspiration", label: "Bardic Inspiration", max: m => Array(3).fill(Math.max(1, m.cha)), reset: "long" }],
    features: [[1, "Bardic Inspiration (bonus action): an ally within 60 ft gets a d6 to add to one check, attack or save in the next 10 minutes."],
      [2, "Jack of All Trades: add +1 to ability checks you aren't proficient in."], [2, "Song of Rest: allies who spend Hit Dice in a short rest heal an extra 1d6."], [3, "Bard College: choose your subclass."]] },
  "cleric": { name: "Cleric", die: 8, saves: ["wis", "cha"], order: ["wis", "con", "str", "cha", "dex", "int"], armor: ["light", "medium", "heavy", "shield"], simple: true,
    armorNote: "Heavy armor needs a domain that allows it, such as Life.",
    skills: [2, ["History", "Insight", "Medicine", "Persuasion", "Religion"]],
    spells: { code: "c", ability: "wis", slots: FULL_SLOTS, cantrips: 3, prepared: (m, l) => m + l },
    resources: [{ key: "channel", label: "Channel Divinity", max: () => [0, 1, 1], reset: "short" }],
    features: [[1, "Divine Domain: choose your subclass. Its bonus spells are always prepared and don't count against your limit."], [2, "Channel Divinity, Turn Undead (action): undead within 30 ft that fail a Wisdom save must flee from you for 1 minute."]] },
  "druid": { name: "Druid", die: 8, saves: ["int", "wis"], order: ["wis", "con", "dex", "int", "cha", "str"], armor: ["light", "medium", "shield"], armorNote: "Druids don't wear metal armor or shields.",
    weapons: ["Club", "Dagger", "Dart", "Javelin", "Mace", "Quarterstaff", "Scimitar", "Sickle", "Sling", "Spear"],
    skills: [2, ["Animal Handling", "Arcana", "Insight", "Medicine", "Nature", "Perception", "Religion", "Survival"]],
    spells: { code: "d", ability: "wis", slots: FULL_SLOTS, cantrips: 2, prepared: (m, l) => m + l },
    resources: [{ key: "wildShape", label: "Wild Shape", max: () => [0, 2, 2], reset: "short" }],
    features: [[2, "Wild Shape (action): turn into a beast you have seen, up to challenge 1/4, that can't swim or fly."], [2, "Druid Circle: choose your subclass."]] },
  "fighter": { name: "Fighter", die: 10, saves: ["str", "con"], order: ["str", "con", "dex", "wis", "cha", "int"], armor: ["light", "medium", "heavy", "shield"], simple: true, martial: true,
    skills: [2, ["Acrobatics", "Animal Handling", "Athletics", "History", "Insight", "Intimidation", "Perception", "Survival"]], style: 1, styles: Object.keys(DND_STYLES),
    resources: [{ key: "secondWind", label: "Second Wind", max: () => [1, 1, 1], reset: "short" }, { key: "actionSurge", label: "Action Surge", max: () => [0, 1, 1], reset: "short" }],
    features: [[1, "Second Wind (bonus action): heal 1d10 + your level."], [2, "Action Surge: take one extra action on your turn."], [3, "Martial Archetype: choose your subclass."]] },
  "monk": { name: "Monk", die: 8, saves: ["str", "dex"], order: ["dex", "wis", "con", "str", "int", "cha"], armor: [], simple: true, weapons: ["Shortsword"],
    skills: [2, ["Acrobatics", "Athletics", "History", "Insight", "Religion", "Stealth"]],
    resources: [{ key: "ki", label: "Ki", max: () => [0, 2, 3], reset: "short", pool: true }],
    features: [[1, "Martial Arts: use Dexterity for monk weapons and unarmed strikes (1d4). After attacking with either, make one unarmed strike as a bonus action."],
      [2, "Ki (1 point, bonus action): Flurry of Blows (2 unarmed strikes), Patient Defense (Dodge), or Step of the Wind (Disengage or Dash)."], [3, "Deflect Missiles (reaction): reduce ranged weapon damage by 1d10 + Dexterity modifier + 3."], [3, "Monastic Tradition: choose your subclass."]] },
  "paladin": { name: "Paladin", die: 10, saves: ["wis", "cha"], order: ["str", "cha", "con", "wis", "dex", "int"], armor: ["light", "medium", "heavy", "shield"], simple: true, martial: true,
    skills: [2, ["Athletics", "Insight", "Intimidation", "Medicine", "Persuasion", "Religion"]], style: 2, styles: ["Defense", "Dueling", "Great Weapon Fighting", "Protection"],
    spells: { code: "p", ability: "cha", slots: HALF_SLOTS, cantrips: 0, prepared: (m, l) => (l < 2 ? 0 : m + Math.floor(l / 2)), from: 2 },
    resources: [{ key: "layOnHands", label: "Lay on Hands", max: () => [5, 10, 15], reset: "long", pool: true }, { key: "divineSense", label: "Divine Sense", max: m => Array(3).fill(Math.max(1, 1 + m.cha)), reset: "long" },
      { key: "channel", label: "Channel Divinity", max: () => [0, 0, 1], reset: "short" }],
    features: [[1, "Lay on Hands (action, touch): heal any amount from your pool, or spend 5 points to cure one disease or poison."], [1, "Divine Sense (action): sense celestials, fiends and undead within 60 ft."],
      [2, "Divine Smite: when you hit in melee, spend a spell slot for +2d8 radiant damage (+3d8 against undead or fiends)."], [3, "Sacred Oath: choose your subclass, which sets your Channel Divinity options."]] },
  "ranger": { name: "Ranger", die: 10, saves: ["str", "dex"], order: ["dex", "wis", "con", "str", "int", "cha"], armor: ["light", "medium", "shield"], simple: true, martial: true,
    skills: [3, ["Animal Handling", "Athletics", "Insight", "Investigation", "Nature", "Perception", "Stealth", "Survival"]], style: 2, styles: ["Archery", "Defense", "Dueling", "Two-Weapon Fighting"],
    spells: { code: "r", ability: "wis", slots: HALF_SLOTS, cantrips: 0, known: [0, 2, 3], from: 2 }, resources: [],
    features: [[1, "Favored Enemy: advantage on tracking and recalling facts about one type of enemy."], [1, "Natural Explorer: bonuses to travel and survival in one type of terrain."], [3, "Ranger Archetype: choose your subclass."]] },
  "rogue": { name: "Rogue", die: 8, saves: ["dex", "int"], order: ["dex", "con", "cha", "wis", "int", "str"], armor: ["light"], simple: true, weapons: ROGUE_WEAPONS,
    skills: [4, ["Acrobatics", "Athletics", "Deception", "Insight", "Intimidation", "Investigation", "Perception", "Performance", "Persuasion", "Sleight of Hand", "Stealth"]], expert: 1, resources: [],
    features: [[1, "Sneak Attack: once per turn, +1d6 damage (+2d6 at level 3) with a finesse or ranged weapon if you have advantage, or if an ally is within 5 ft of the target and you don't have disadvantage."],
      [2, "Cunning Action (bonus action): Dash, Disengage or Hide."], [3, "Roguish Archetype: choose your subclass."]] },
  "sorcerer": { name: "Sorcerer", die: 6, saves: ["con", "cha"], order: ["cha", "con", "dex", "wis", "int", "str"], armor: [], weapons: MAGE_WEAPONS,
    skills: [2, ["Arcana", "Deception", "Insight", "Intimidation", "Persuasion", "Religion"]],
    spells: { code: "s", ability: "cha", slots: FULL_SLOTS, cantrips: 4, known: [2, 3, 4] },
    resources: [{ key: "sorcery", label: "Sorcery Points", max: () => [0, 2, 3], reset: "long", pool: true }],
    features: [[1, "Sorcerous Origin: choose your subclass. Draconic Bloodline adds 1 HP per level and has its own AC, so adjust those on your card."], [2, "Font of Magic (bonus action): turn sorcery points into spell slots (2 points for 1st level, 3 for 2nd), or slots into points."], [3, "Metamagic: choose 2 ways to change your spells."]] },
  "warlock": { name: "Warlock", die: 8, saves: ["wis", "cha"], order: ["cha", "con", "dex", "wis", "int", "str"], armor: ["light"], simple: true,
    skills: [2, ["Arcana", "Deception", "History", "Intimidation", "Investigation", "Nature", "Religion"]],
    spells: { code: "l", ability: "cha", pact: true, cantrips: 2, known: [2, 3, 4] }, resources: [],
    features: [[1, "Otherworldly Patron: choose your subclass."], [1, "Pact Magic: your spell slots come back on a short rest."], [2, "Eldritch Invocations: choose 2."], [3, "Pact Boon: choose Blade, Chain or Tome."]] },
  "wizard": { name: "Wizard", die: 6, saves: ["int", "wis"], order: ["int", "con", "dex", "wis", "cha", "str"], armor: [], weapons: MAGE_WEAPONS,
    skills: [2, ["Arcana", "History", "Insight", "Investigation", "Medicine", "Religion"]],
    spells: { code: "w", ability: "int", slots: FULL_SLOTS, cantrips: 3, prepared: (m, l) => m + l, note: "These are your prepared spells. Your spellbook holds 6 at level 1, plus 2 per level: list the rest in your notes." },
    resources: [{ key: "arcaneRecovery", label: "Arcane Recovery", max: () => [1, 1, 1], reset: "long" }],
    features: [[1, "Arcane Recovery: once per day after a short rest, recover spell slots adding up to half your level (rounded up)."], [2, "Arcane Tradition: choose your subclass."]] }
};

// Spells by level, each with the classes that can take it:
// b bard, c cleric, d druid, p paladin, r ranger, s sorcerer, l warlock, w wizard
const DND_SPELLS = [
  "Acid Splash:sw|Chill Touch:slw|Dancing Lights:bsw|Druidcraft:d|Eldritch Blast:l|Fire Bolt:sw|Guidance:cd|Light:bcsw|Mage Hand:bslw|Mending:bcdsw|Message:bsw|Minor Illusion:bslw|Poison Spray:dslw|Prestidigitation:bslw|Produce Flame:d|Ray of Frost:sw|Resistance:cd|Sacred Flame:c|Shillelagh:d|Shocking Grasp:sw|Spare the Dying:c|Thaumaturgy:c|True Strike:bslw|Vicious Mockery:b",
  "Alarm:rw|Animal Friendship:bdr|Bane:bc|Bless:cp|Burning Hands:sw|Charm Person:bdslw|Color Spray:sw|Command:cp|Comprehend Languages:bslw|Create or Destroy Water:cd|Cure Wounds:bcdpr|Detect Evil and Good:cp|Detect Magic:bcdprsw|Detect Poison and Disease:cdpr|Disguise Self:bsw|Divine Favor:p|Entangle:d|Expeditious Retreat:slw|Faerie Fire:bd|False Life:sw|Feather Fall:bsw|Find Familiar:w|Floating Disk:w|Fog Cloud:drsw|Goodberry:dr|Grease:w|Guiding Bolt:c|Healing Word:bcd|Hellish Rebuke:l|Heroism:bp|Hideous Laughter:bw|Hunter's Mark:r|Identify:bw|Illusory Script:blw|Inflict Wounds:c|Jump:drsw|Longstrider:bdrw|Mage Armor:sw|Magic Missile:sw|Protection from Evil and Good:cplw|Purify Food and Drink:cdp|Sanctuary:c|Shield:sw|Shield of Faith:cp|Silent Image:bsw|Sleep:bsw|Speak with Animals:bdr|Thunderwave:bdsw|Unseen Servant:blw",
  "Acid Arrow:w|Aid:cp|Alter Self:sw|Animal Messenger:bdr|Arcane Lock:w|Arcanist's Magic Aura:w|Augury:c|Barkskin:dr|Blindness/Deafness:bcsw|Blur:sw|Branding Smite:p|Calm Emotions:bc|Continual Flame:cw|Darkness:slw|Darkvision:drsw|Detect Thoughts:bsw|Enhance Ability:bcds|Enlarge/Reduce:sw|Enthrall:bl|Find Steed:p|Find Traps:cdr|Flame Blade:d|Flaming Sphere:dw|Gentle Repose:cw|Gust of Wind:dsw|Heat Metal:bd|Hold Person:bcdslw|Invisibility:bslw|Knock:bsw|Lesser Restoration:bcdpr|Levitate:sw|Locate Animals or Plants:bdr|Locate Object:bcdprw|Magic Mouth:bw|Magic Weapon:pw|Mirror Image:slw|Misty Step:slw|Moonbeam:d|Pass Without Trace:dr|Prayer of Healing:c|Protection from Poison:cdpr|Ray of Enfeeblement:lw|Rope Trick:w|Scorching Ray:sw|See Invisibility:bsw|Shatter:bslw|Silence:bcr|Spider Climb:slw|Spike Growth:dr|Spiritual Weapon:c|Suggestion:bslw|Warding Bond:c|Web:sw|Zone of Truth:bcp"
].map(list => list.split("|").map(s => { const i = s.lastIndexOf(":"); return { name: s.slice(0, i), classes: s.slice(i + 1) }; }));

// ---- RULES ----
const DND_ARRAY = [15, 14, 13, 12, 10, 8];
const DND_POINT_COST = { 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 };
const dndMod = score => Math.floor((score - 10) / 2);
const dndSigned = n => (n < 0 ? `-${-n}` : `+${n}`);
const dndSuggest = cls => Object.fromEntries(DND_CLASSES[cls].order.map((a, i) => [a, DND_ARRAY[i]]));
const dndPointsLeft = base => 27 - DND_ABILITIES.reduce((sum, [a]) => sum + (DND_POINT_COST[base[a]] ?? 99), 0);

function newDndCharacter() {
  return { name: "", race: "human", cls: "fighter", bg: "Soldier", sub: "", method: "array", base: dndSuggest("fighter"),
    flex: [], skills: [], expert: [], armor: "Chain Mail", shield: false, style: "", weapons: [], cantrip: "", spells: [] };
}

// Work out a character's options, and drop any choice that isn't allowed.
// Everything shown on the page goes through this, so odd saved values can't get in.
function readDndCharacter(raw, level) {
  const own = (table, key) => typeof key === "string" && Object.prototype.hasOwnProperty.call(table, key);
  const list = v => (Array.isArray(v) ? [...new Set(v.filter(x => typeof x === "string"))] : []);
  const text = (v, max) => (typeof v === "string" ? v.slice(0, max) : "");
  const r = raw && typeof raw === "object" ? raw : {};
  const c = {
    name: text(r.name, 40), sub: text(r.sub, 200),
    race: own(DND_RACES, r.race) ? r.race : "human",
    cls: own(DND_CLASSES, r.cls) ? r.cls : "fighter",
    bg: own(DND_BACKGROUNDS, r.bg) ? r.bg : "Soldier",
    method: ["array", "points", "manual"].includes(r.method) ? r.method : "array"
  };
  const race = DND_RACES[c.race], cls = DND_CLASSES[c.cls];
  const base = r.base && typeof r.base === "object" ? r.base : {};
  c.base = Object.fromEntries(DND_ABILITIES.map(([a]) => [a, Math.min(20, Math.max(3, Math.round(Number(base[a])) || 10))]));
  c.flex = list(r.flex).filter(a => DND_ABILITIES.some(([x]) => x === a) && !race.bonus[a]).slice(0, race.flex || 0);

  const scores = {}, mods = {};
  DND_ABILITIES.forEach(([a]) => {
    scores[a] = c.base[a] + (race.bonus[a] || 0) + (c.flex.includes(a) ? 1 : 0);
    mods[a] = dndMod(scores[a]);
  });

  // Skills: some come free, some from the class list, and a few can be anything
  const bgSkills = DND_BACKGROUNDS[c.bg][0];
  const free = [...new Set([...(race.skills || []), ...bgSkills])];
  const repeats = (race.skills || []).length + bgSkills.length - free.length;
  const anyMax = (race.anySkills || 0) + (bgSkills.length ? 0 : 2) + repeats;
  const [classMax, classSkills] = cls.skills;
  c.skills = [];
  const outside = s => !classSkills.includes(s);
  const canAddSkill = s => own(DND_SKILLS, s) && !free.includes(s) && !c.skills.includes(s) &&
    c.skills.length < classMax + anyMax && (!outside(s) || c.skills.filter(outside).length < anyMax);
  list(r.skills).forEach(s => { if (canAddSkill(s)) c.skills.push(s); });
  const proficient = [...free, ...c.skills];
  const expertMax = cls.expert && level >= cls.expert ? 2 : 0;
  c.expert = list(r.expert).filter(s => proficient.includes(s)).slice(0, expertMax);

  // Armor, fighting style and weapons
  const armorTypes = [...cls.armor, ...(race.armor || [])];
  const armors = Object.keys(DND_ARMOR).filter(a => armorTypes.includes(DND_ARMOR[a][0]));
  const mageArmor = ["sorcerer", "wizard"].includes(c.cls);
  c.armor = armors.includes(r.armor) || (mageArmor && r.armor === "Mage Armor") ? r.armor : "";
  const canShield = armorTypes.includes("shield");
  c.shield = canShield && r.shield === true;
  const styles = cls.style && level >= cls.style ? cls.styles : [];
  c.style = styles.includes(r.style) ? r.style : "";
  const weapons = Object.keys(DND_WEAPONS).filter(w => (DND_WEAPONS[w][0][0] === "S" ? cls.simple : cls.martial) ||
    (cls.weapons || []).includes(w) || (race.weapons || []).includes(w));
  c.weapons = list(r.weapons).filter(w => weapons.includes(w)).slice(0, 4);

  // Spells
  const sp = cls.spells && level >= (cls.spells.from || 1) ? cls.spells : null;
  const maxLevel = !sp ? 0 : sp.slots === HALF_SLOTS ? 1 : level >= 3 ? 2 : 1;
  const spellLists = sp ? DND_SPELLS.map((l, i) => (i <= maxLevel ? l.filter(s => s.classes.includes(sp.code)).map(s => s.name) : [])) : [[], [], []];
  const cantripMax = sp ? sp.cantrips : 0;
  const spellMax = !sp ? 0 : sp.known ? sp.known[level - 1] : Math.max(1, sp.prepared(mods[sp.ability], level));
  const picked = list(r.spells);
  c.spells = [...picked.filter(s => spellLists[0].includes(s)).slice(0, cantripMax),
    ...picked.filter(s => spellLists[1].includes(s) || spellLists[2].includes(s)).slice(0, spellMax)];
  const wizardCantrips = race.wizardCantrip ? DND_SPELLS[0].filter(s => s.classes.includes("w")).map(s => s.name) : [];
  c.cantrip = wizardCantrips.includes(r.cantrip) ? r.cantrip : "";

  return { c, race, cls, scores, mods, free, classMax, anyMax, classSkills, canAddSkill, proficient, expertMax,
    armors, mageArmor, canShield, styles, weapons, sp, spellLists, cantripMax, spellMax, wizardCantrips };
}

// Turn a created character into the same shape as a pre-made one in STORM_HEROES
function buildDndHero(raw, level) {
  const d = readDndCharacter(raw, level);
  const { c, race, cls, mods } = d;
  const PROF = 2; // the same for levels 1-4

  const perLevel = mods.con + (race.hp || 0);
  const hp = [cls.die + perLevel];
  [1, 2].forEach(i => hp.push(hp[i - 1] + Math.max(1, cls.die / 2 + 1 + perLevel)));

  let ac = 10 + mods.dex;
  let speed = race.speed;
  if (c.armor === "Mage Armor") ac = 13 + mods.dex;
  else if (c.armor) {
    const [type, baseAc, dexMax, strength] = DND_ARMOR[c.armor];
    ac = baseAc + (type === "heavy" ? 0 : Math.min(dexMax, mods.dex)) + (c.style === "Defense" ? 1 : 0);
    if (d.scores.str < strength && !c.race.endsWith("dwarf")) speed -= 10;
  } else if (c.cls === "barbarian") ac += mods.con;
  else if (c.cls === "monk") ac += mods.wis;
  if (c.cls === "monk" && level >= 2 && !c.armor) speed += 10;
  if (c.shield) ac += 2;

  const attacks = c.weapons.map(name => {
    const [kind, damage, type, twoHanded, tags, range] = DND_WEAPONS[name];
    const ranged = kind[1] === "R";
    const monk = c.cls === "monk" && (name === "Shortsword" || (kind === "SM" && !tags.includes("2")));
    const mod = tags.includes("f") || monk ? Math.max(mods.str, mods.dex) : ranged ? mods.dex : mods.str;
    const plus = mod ? dndSigned(mod) : "";
    return `${name}: ${dndSigned(mod + PROF + (ranged && c.style === "Archery" ? 2 : 0))} to hit, ${damage}${plus} ${type}` +
      `${twoHanded ? ` (${twoHanded}${plus} two-handed)` : ""}${range ? `, ${ranged ? "range" : "thrown"} ${range} ft` : ""}`;
  });
  if (c.cls === "monk") {
    const mod = Math.max(mods.str, mods.dex);
    attacks.push(`Unarmed Strike: ${dndSigned(mod + PROF)} to hit, 1d4${mod ? dndSigned(mod) : ""} bludgeoning`);
  }

  const resources = [];
  if (d.cls.spells && d.cls.spells.pact) {
    resources.push({ key: "pact", label: `Pact Slots (${level >= 3 ? "2nd" : "1st"} level)`, max: [1, 2, 2], reset: "short" });
  } else if (d.cls.spells) {
    d.cls.spells.slots.forEach((max, i) => resources.push({ key: `slot${i + 1}`, label: `${i ? "2nd" : "1st"}-Level Slots`, max, reset: "long" }));
  }
  cls.resources.forEach(x => resources.push({ ...x, max: x.max(mods) }));
  if (race.resource) resources.push({ ...race.resource, max: [1, 1, 1] });

  const skillMod = s => mods[DND_SKILLS[s]] + (d.proficient.includes(s) ? PROF : 0) + (c.expert.includes(s) ? PROF : 0) +
    (c.cls === "bard" && level >= 2 && !d.proficient.includes(s) ? 1 : 0);
  return {
    key: "custom", name: `${race.name} ${cls.name}`, hp: hp.map(n => Math.max(1, n)), ac, speed, die: `d${cls.die}`, resources,
    gold: DND_BACKGROUNDS[c.bg][1],
    abilities: [...cls.features, ...(c.style ? [[1, `${c.style}: ${DND_STYLES[c.style]}`]] : []), ...race.traits.map(t => [1, t])],
    sheet: {
      todo: dndToDo(raw, level), name: c.name, background: c.bg.replace(/ \(.*/, ""), sub: c.sub, scores: d.scores, mods,
      saves: Object.fromEntries(DND_ABILITIES.map(([a]) => [a, mods[a] + (cls.saves.includes(a) ? PROF : 0)])), saveProf: cls.saves,
      skills: Object.keys(DND_SKILLS).map(s => ({ name: s, mod: skillMod(s), prof: d.proficient.includes(s), expert: c.expert.includes(s) })),
      passive: 10 + skillMod("Perception"), attacks,
      spell: d.sp ? { ability: d.sp.ability, dc: 8 + PROF + mods[d.sp.ability], attack: PROF + mods[d.sp.ability] } : null,
      spells: d.spellLists.map((l, i) => [...l.filter(s => c.spells.includes(s)), ...(i === 0 && c.cantrip && !c.spells.includes(c.cantrip) ? [c.cantrip] : [])])
    }
  };
}

// What still needs picking, as a list of short notes
function dndToDo(raw, level) {
  const d = readDndCharacter(raw, level);
  const { c } = d;
  const left = [];
  const need = (n, what) => { if (n > 0) left.push(`${n} ${what}${n === 1 ? "" : "s"}`); };
  need((d.race.flex || 0) - c.flex.length, "ability bonus" + ((d.race.flex || 0) - c.flex.length === 1 ? "" : "e"));
  need(d.classMax + d.anyMax - c.skills.length, "skill");
  need(d.expertMax - c.expert.length, "expertise pick");
  if (d.styles.length && !c.style) left.push("a fighting style");
  if (!c.weapons.length) left.push("a weapon");
  const cantrips = c.spells.filter(s => d.spellLists[0].includes(s)).length;
  need(d.cantripMax - cantrips, "cantrip");
  need(d.spellMax - (c.spells.length - cantrips), "spell");
  if (d.wizardCantrips.length && !c.cantrip) left.push("your High Elf cantrip");
  return left;
}

// ---- CARD: stats, skills and spells of a created character ----
function dndSheetHtml(hero) {
  const s = hero.sheet;
  if (!s) return "";
  const row = (label, value) => (value ? `<p style="margin-top:6px;"><strong>${label}:</strong> ${value}</p>` : "");
  return `
    ${s.todo.length ? `<p class="ark-note">Still to choose: ${s.todo.join(", ")}. Use Edit Character.</p>` : ""}
    <div class="dnd-scores">${DND_ABILITIES.map(([a]) => `<div><span>${a.toUpperCase()}</span><strong>${dndSigned(s.mods[a])}</strong><span>${s.scores[a]}</span></div>`).join("")}</div>
    ${row("Initiative", `d20 ${dndSigned(s.mods.dex)}`)}
    ${row("Attacks", s.attacks.join("<br>"))}
    ${row("Saving throws", DND_ABILITIES.map(([a]) => `${s.saveProf.includes(a) ? "<strong>" : ""}${a.toUpperCase()} ${dndSigned(s.saves[a])}${s.saveProf.includes(a) ? "</strong>" : ""}`).join(", "))}
    ${row("Skills", s.skills.map(k => (k.prof ? `<strong>${k.name} ${dndSigned(k.mod)}${k.expert ? " (expert)" : ""}</strong>` : `${k.name} ${dndSigned(k.mod)}`)).join(", "))}
    ${row("Passive Perception", String(s.passive))}
    ${s.spell ? row("Spellcasting", `${s.spell.ability.toUpperCase()}, save DC ${s.spell.dc}, ${dndSigned(s.spell.attack)} to hit`) : ""}
    ${["Cantrips", "1st-level spells", "2nd-level spells"].map((l, i) => row(l, s.spells[i].join(", "))).join("")}
    ${row("Background", s.background)}
    ${row("Subclass and other choices", escapeHtml(s.sub))}`;
}

// ---- CREATOR WINDOW ----
const dndCreator = { entId: null, sessionId: null, level: 1, draft: null, open: new Set(["skills"]) };

function openDndCreator(ent) {
  Object.assign(dndCreator, {
    entId: ent.id, sessionId: currentSessionId, level: stormLevel(ent),
    draft: ent.custom ? { ...newDndCharacter(), ...cloneState(ent.custom) } : newDndCharacter()
  });
  document.getElementById("creatorTitle").textContent = ent.custom ? "Edit Character" : "Create a Character";
  renderDndCreator();
  const modal = document.getElementById("creatorModal");
  modal.classList.add("open");
  modal.querySelector(".modal").scrollTop = 0;
}

function renderDndCreator() {
  const { draft, level, open } = dndCreator;
  const d = readDndCharacter(draft, level);
  Object.assign(draft, d.c); // keep only allowed choices
  const { c } = d;
  const hero = buildDndHero(draft, level);
  const option = (value, label, selected) => `<option value="${escapeHtml(value)}" ${selected ? "selected" : ""}>${escapeHtml(label)}</option>`;
  const select = (key, label, options) => `<div class="field"><label for="cc-${key}">${label}</label><select id="cc-${key}" data-cc="${key}">${options}</select></div>`;
  const checks = (key, items, chosen, canAdd, fixed = [], label = x => x) => `<div class="dnd-checks">${items.map(x => {
    const on = chosen.includes(x) || fixed.includes(x);
    return `<label class="${on ? "on" : ""}"><input type="checkbox" data-cclist="${key}" value="${escapeHtml(x)}" ${on ? "checked" : ""} ${fixed.includes(x) || (!on && !canAdd(x)) ? "disabled" : ""} /> ${escapeHtml(label(x))}</label>`;
  }).join("")}</div>`;
  const group = (key, title, body) => `<details class="dnd-group" data-ccgroup="${key}" ${open.has(key) ? "open" : ""}><summary>${title}</summary>${body}</details>`;

  const pointsLeft = dndPointsLeft(c.base);
  const scoreInput = a => c.method === "array"
    ? `<select data-ccbase="${a}" aria-label="${a} score">${DND_ARRAY.map(n => option(String(n), String(n), c.base[a] === n)).join("")}</select>`
    : `<input type="number" data-ccbase="${a}" aria-label="${a} score" value="${c.base[a]}" min="${c.method === "points" ? 8 : 3}" max="${c.method === "points" ? 15 : 18}" />`;
  const cantripsPicked = c.spells.filter(s => d.spellLists[0].includes(s)).length;
  const spellsPicked = c.spells.length - cantripsPicked;
  const todo = dndToDo(draft, level);

  document.getElementById("creatorBody").innerHTML = `
    <h3>1. Basics</h3>
    <div class="dnd-grid">
      <div class="field"><label for="cc-name">Character Name</label><input id="cc-name" type="text" data-cctext="name" maxlength="40" value="${escapeHtml(c.name)}" /></div>
      ${select("race", "Race", Object.entries(DND_RACES).map(([k, r]) => option(k, r.name, k === c.race)).join(""))}
      ${select("cls", "Class", Object.entries(DND_CLASSES).map(([k, x]) => option(k, x.name, k === c.cls)).join(""))}
      ${select("level", "Level", [1, 2, 3].map(n => option(String(n), String(n), n === level)).join(""))}
      ${select("bg", "Background", Object.entries(DND_BACKGROUNDS).map(([k, [skills]]) => option(k, skills.length ? `${k} (${skills.join(", ")})` : k, k === c.bg)).join(""))}
    </div>

    <h3>2. Ability Scores</h3>
    <div class="dnd-grid">
      ${select("method", "How to set them", [["array", "Standard array (15, 14, 13, 12, 10, 8)"], ["points", "Point buy (27 points)"], ["manual", "Roll or type them in"]].map(([k, l]) => option(k, l, k === c.method)).join(""))}
      <div class="field"><label>&nbsp;</label><div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
        <button type="button" class="btn-sm" data-ccact="suggest">Suggest for ${d.cls.name}</button>
        ${c.method === "manual" ? `<button type="button" class="btn-sm" data-ccact="roll">Roll 4d6 for each</button>` : ""}
        ${c.method === "points" ? `<span class="ark-note ${pointsLeft < 0 ? "ark-alert" : ""}" style="margin:0;">${pointsLeft < 0 ? `${-pointsLeft} points over` : `${pointsLeft} points left`}</span>` : ""}
      </div></div>
    </div>
    <div class="dnd-scores edit">${DND_ABILITIES.map(([a, name]) => {
      const bonus = d.scores[a] - c.base[a];
      return `<div><span title="${name}">${a.toUpperCase()}</span>${scoreInput(a)}<span>${bonus ? `${dndSigned(bonus)} race` : "&nbsp;"}</span><strong>${d.scores[a]} (${dndSigned(d.mods[a])})</strong></div>`;
    }).join("")}</div>
    ${d.race.flex ? `<p class="ark-note">Half-Elf: choose ${d.race.flex} abilities to raise by 1.</p>
      ${checks("flex", DND_ABILITIES.map(([a]) => a).filter(a => !d.race.bonus[a]), c.flex, () => c.flex.length < d.race.flex, [], a => a.toUpperCase())}` : ""}

    <h3>3. Skills</h3>
    ${group("skills", `Skills: ${c.skills.length} of ${d.classMax + d.anyMax} chosen`, `
      <p class="ark-note">Pick ${d.classMax} from the ${d.cls.name} list${d.anyMax ? `, plus ${d.anyMax} of any kind` : ""}. Locked ones come from your race or background.</p>
      ${checks("skills", Object.keys(DND_SKILLS), c.skills, d.canAddSkill, d.free, s => `${s} ${dndSigned(hero.sheet.skills.find(k => k.name === s).mod)}${d.classSkills.includes(s) || d.classSkills.length === 18 ? "" : " *"}`)}
      ${d.classSkills.length < 18 ? `<p class="ark-note">* Not on the ${d.cls.name} list.</p>` : ""}`)}
    ${d.expertMax ? `<p class="ark-note">Expertise: choose ${d.expertMax} of your skills to double your proficiency bonus.</p>
      ${checks("expert", d.proficient, c.expert, () => c.expert.length < d.expertMax)}` : ""}

    <h3>4. Armor and Weapons</h3>
    <div class="dnd-grid">
      ${select("armor", "Armor", option("", "None", !c.armor) + (d.mageArmor ? option("Mage Armor", "Mage Armor (spell)", c.armor === "Mage Armor") : "") + d.armors.map(a => option(a, a, a === c.armor)).join(""))}
      ${d.styles.length ? select("style", "Fighting Style", option("", "Choose one", !c.style) + d.styles.map(s => option(s, s, s === c.style)).join("")) : ""}
      ${d.canShield ? `<div class="field"><label>&nbsp;</label><div class="dnd-checks"><label class="${c.shield ? "on" : ""}"><input type="checkbox" data-ccflag="shield" ${c.shield ? "checked" : ""} /> Shield (+2 AC)</label></div></div>` : ""}
    </div>
    ${d.cls.armorNote ? `<p class="ark-note">${d.cls.armorNote}</p>` : ""}
    ${group("weapons", `Weapons: ${c.weapons.length} of up to 4 chosen`, checks("weapons", d.weapons, c.weapons, () => c.weapons.length < 4, [], w => `${w} (${DND_WEAPONS[w][1]})`))}

    ${d.sp || d.wizardCantrips.length ? "<h3>5. Spells</h3>" : ""}
    ${d.sp && d.sp.note ? `<p class="ark-note">${d.sp.note}</p>` : ""}
    ${d.wizardCantrips.length ? select("cantrip", "High Elf bonus cantrip", option("", "Choose one", !c.cantrip) + d.wizardCantrips.map(s => option(s, s, s === c.cantrip)).join("")) : ""}
    ${d.cantripMax ? group("cantrips", `Cantrips: ${cantripsPicked} of ${d.cantripMax} chosen`, checks("spells", d.spellLists[0], c.spells, () => cantripsPicked < d.cantripMax)) : ""}
    ${d.spellMax ? `<p class="ark-note">${d.sp.known ? "Spells known" : "Spells prepared"}: ${spellsPicked} of ${d.spellMax} chosen.</p>
      ${[1, 2].filter(i => d.spellLists[i].length).map(i => group(`spells${i}`, `${i === 1 ? "1st" : "2nd"}-level spells`, checks("spells", d.spellLists[i], c.spells, () => spellsPicked < d.spellMax))).join("")}` : ""}

    <div class="field" style="margin-top:14px;"><label for="cc-sub">Subclass and other choices (optional)</label>
      <input id="cc-sub" type="text" data-cctext="sub" maxlength="200" value="${escapeHtml(c.sub)}" placeholder="e.g. Life Domain, languages, tools" /></div>

    <div class="dnd-summary">
      <strong>${hero.name}, level ${level}:</strong> ${hero.hp[level - 1]} HP, AC ${hero.ac}, speed ${hero.speed} ft, passive Perception ${hero.sheet.passive}${hero.sheet.spell ? `, spell save DC ${hero.sheet.spell.dc}` : ""}
      <div class="ark-note">${todo.length ? `Still to choose: ${todo.join(", ")}. You can save now and finish later.` : "All choices made."}</div>
    </div>`;
  document.getElementById("creatorSave").disabled = c.method === "points" && pointsLeft < 0;
}

// Redraw without losing the scroll position or keyboard focus
function refreshDndCreator() {
  const box = document.querySelector("#creatorModal .modal");
  const fields = () => [...box.querySelectorAll("input, select")];
  const id = el => el && [el.dataset.cc, el.dataset.ccbase, el.dataset.cclist, el.dataset.ccflag, el.type === "checkbox" ? el.value : ""].join("/");
  const top = box.scrollTop, focused = fields().includes(document.activeElement) ? id(document.activeElement) : null;
  renderDndCreator();
  box.scrollTop = top;
  if (focused) fields().find(el => id(el) === focused)?.focus({ preventScroll: true });
}

// A brand new sheet for a pre-made or created character, keeping who it belongs to
function freshStormSheet(ent, key, level, custom = ent.custom) {
  const sheet = { ...newStormHero(ent.name, key, level), id: ent.id, init: ent.init };
  if (custom) sheet.custom = custom;
  if (key === "custom") {
    const hero = buildDndHero(custom, level);
    Object.assign(sheet, { hero: "custom", hp: hero.hp[level - 1], maxHp: hero.hp[level - 1], ac: hero.ac, speed: hero.speed, gold: hero.gold });
  }
  return sheet;
}

function saveDndCreator() {
  const { entId, sessionId, level, draft } = dndCreator;
  const list = activeGame === "stormwreck_isle" && sessionId === currentSessionId ? state.stormwreck_isle.entities : [];
  const idx = list.findIndex(e => e.id === entId);
  if (idx < 0) {
    alert("This hero is no longer in the current game, so the character can't be saved.");
    return;
  }
  const ent = list[idx];
  const custom = cloneState(readDndCharacter(draft, level).c);
  if (ent.hero !== "custom") {
    const changed = !sameState(ent, freshStormSheet(ent, ent.hero, stormLevel(ent)));
    if (changed && !confirm("Use this character? It replaces the current HP, resources, gold and notes.")) return;
    list[idx] = freshStormSheet(ent, "custom", level, custom);
  } else {
    // Editing: keep damage taken and any numbers adjusted by hand
    const before = stormHero(ent), after = buildDndHero(custom, level);
    const damage = Math.max(0, ent.maxHp - ent.hp);
    if (ent.custom.cls !== custom.cls) ent.used = {};
    ent.maxHp = Math.max(1, ent.maxHp + after.hp[level - 1] - before.hp[stormLevel(ent) - 1]);
    ent.hp = Math.max(0, ent.maxHp - damage);
    ent.ac += after.ac - before.ac;
    ent.speed = Math.max(0, ent.speed + after.speed - before.speed);
    ent.level = level;
    ent.custom = custom;
  }
  document.getElementById("creatorModal").classList.remove("open");
  renderStorm();
  scheduleSave();
}

// Called once by index.html after the page is ready
function setupDndCreator() {
  const body = document.getElementById("creatorBody");
  document.getElementById("creatorCancel").addEventListener("click", () => document.getElementById("creatorModal").classList.remove("open"));
  document.getElementById("creatorSave").addEventListener("click", saveDndCreator);

  body.addEventListener("input", e => {
    if (e.target.dataset.cctext) dndCreator.draft[e.target.dataset.cctext] = e.target.value;
  });
  body.addEventListener("toggle", e => {
    const key = e.target.dataset.ccgroup;
    if (key) dndCreator.open[e.target.open ? "add" : "delete"](key);
  }, true);
  body.addEventListener("change", e => {
    const el = e.target, { draft } = dndCreator, data = el.dataset;
    if (data.cc === "level") dndCreator.level = Number(el.value);
    else if (data.cc === "cls") {
      const suggested = sameState(draft.base, dndSuggest(draft.cls));
      draft.cls = el.value;
      if (suggested) draft.base = dndSuggest(draft.cls);
    } else if (data.cc === "method") {
      draft.method = el.value;
      const sorted = Object.values(draft.base).sort((a, b) => b - a);
      if (el.value === "array" && !sameState(sorted, DND_ARRAY)) draft.base = dndSuggest(draft.cls);
      if (el.value === "points") DND_ABILITIES.forEach(([a]) => { draft.base[a] = Math.min(15, Math.max(8, draft.base[a])); });
    } else if (data.cc) draft[data.cc] = el.value;
    else if (data.ccbase) {
      const a = data.ccbase, n = Math.round(Number(el.value)) || 0;
      if (draft.method === "array") {
        // Swap, so each number is used exactly once
        const other = DND_ABILITIES.map(([x]) => x).find(x => x !== a && draft.base[x] === n);
        if (other) draft.base[other] = draft.base[a];
        draft.base[a] = n;
      } else draft.base[a] = draft.method === "points" ? Math.min(15, Math.max(8, n)) : Math.min(18, Math.max(3, n));
    } else if (data.cclist) {
      const now = draft[data.cclist].filter(x => x !== el.value);
      draft[data.cclist] = el.checked ? [...now, el.value] : now;
    } else if (data.ccflag) draft[data.ccflag] = el.checked;
    else return;
    refreshDndCreator();
  });
  body.addEventListener("click", e => {
    const act = e.target.dataset.ccact;
    if (!act) return;
    const { draft } = dndCreator;
    if (act === "suggest") draft.base = dndSuggest(draft.cls);
    if (act === "roll") {
      const d6 = () => 1 + Math.floor(Math.random() * 6);
      const rolls = Array.from({ length: 6 }, () => {
        const dice = [d6(), d6(), d6(), d6()];
        return dice.reduce((x, y) => x + y) - Math.min(...dice);
      }).sort((x, y) => y - x);
      draft.base = Object.fromEntries(DND_CLASSES[draft.cls].order.map((a, i) => [a, rolls[i]]));
    }
    refreshDndCreator();
  });
}
