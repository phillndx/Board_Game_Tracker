// Tiny Epic Dungeons: card data, torch rules and display.
// Loaded by index.html before its main script.

const TED_MAX_HEROES = 4;

// dice: Strength, Agility, Intellect
const TED_HEROES = [
  { key: "ethairna", name: "Ethairna", role: "Elf Sorceress", hp: 6, focus: 8, speed: 4, def: 3, dice: [1, 2, 3], abilities: [
    "Seeking Bolt: Intellect 5. Spend 2 focus to deal 1 damage within 4 rooms, any path.",
    "Dagger: melee attack with Strength, -1.",
    "Research (free): spend 4 focus to discover a spell from the deck or discard row."] },
  { key: "gerrund", name: "Gerrund the Blue", role: "Ancient Wizard", hp: 5, focus: 8, speed: 3, def: 4, dice: [1, 2, 3], abilities: [
    "Magic Arrow: Intellect 6. Spend 2 focus to deal 2 damage within 2 rooms, any path.",
    "Dagger: melee attack with Strength, -1.",
    "Research (free): spend 4 focus to discover a spell from the deck or discard row."] },
  { key: "grok", name: "Grok U'll", role: "Half-Orc Barbarian", hp: 8, focus: 4, speed: 3, def: 2, dice: [3, 2, 1], abilities: [
    "Battle Rage: on a melee or missile attack, spend 3 focus for +2.",
    "Axe: melee attack with Strength, +1.",
    "Sprint (free): spend 1 focus for +1 Speed this turn."] },
  { key: "moonblade", name: "Moonblade", role: "Wood Elf Rogue", hp: 6, focus: 5, speed: 5, def: 3, dice: [2, 3, 1], abilities: [
    "Shadow Walk: Agility 6. Spend 3 focus to move up to your Speed ignoring enemies, then deal 1 damage to all enemies where you stop.",
    "Dagger: melee attack with Strength, -1.",
    "Lockpick (free): spend 2 focus to do a Disarm a Trap action."] },
  { key: "lanon", name: "Sir Lanon", role: "Human Paladin", hp: 8, focus: 5, speed: 3, def: 5, dice: [3, 1, 2], abilities: [
    "Divine Might: Intellect 4. Spend 2 focus to make a melee attack with +2.",
    "Hammer: melee attack with Strength.",
    "Healing Hands (free): spend 2 focus to heal 2 health on a hero within 1 room, or yourself."] },
  { key: "thordin", name: "Thordin Firebraid", role: "Dwarf Fighter", hp: 7, focus: 5, speed: 3, def: 4, dice: [3, 2, 1], abilities: [
    "Stone Stance: on a melee attack, spend 2 focus for +2 Defense, even after the Enemy Die roll.",
    "Hammer: melee attack with Strength.",
    "Shield Bash (free): spend 5 focus to kill 1 goblin in your room."] },
  { key: "uliessa", name: "Uliessa", role: "Dwarf Cleric", hp: 6, focus: 7, speed: 4, def: 5, dice: [2, 1, 3], abilities: [
    "Heal: when you cast a spell, you may also spend 2 focus to heal 4 health on a hero within 3 rooms, or yourself.",
    "Hammer: melee attack with Strength.",
    "Research (free): spend 4 focus to discover a spell from the deck or discard row."] },
  { key: "wyn", name: "Wyn Keleas", role: "Elf Ranger", hp: 7, focus: 5, speed: 4, def: 3, dice: [2, 3, 1], abilities: [
    "Stealth (free): spend 2 focus to move through enemies.",
    "Dagger: melee attack with Strength, -1.",
    "Bow: missile attack with Agility, -1, up to 2 rooms in a straight line, not your own room."] }
];

// Loot: slot, what it does, constant bonuses (def, speed, or dice for a skill), legendary set
const TED_LOOT = {
  "Amethyst Figurine": { slot: "trinket", text: "+1 die on Intellect checks.", int: 1 },
  "Claw of the Panther": { slot: "hand", set: "Panther", text: "Melee with Agility, +1." },
  "Cloak of the Panther": { slot: "garb", set: "Panther", text: "Stealth: move through enemies." },
  "Crossbow": { slot: "hand", text: "Missile with Agility, +1, up to 3 rooms straight. Gain 1 focus on every missile attack." },
  "Cursed Dragonscale": { slot: "garb", text: "-1 Defense, but +1 on every skill check.", def: -1 },
  "Elven Chain": { slot: "garb", text: "+1 Defense and +1 Speed.", def: 1, speed: 1 },
  "Glove of the Panther": { slot: "trinket", set: "Panther", text: "+1 on Agility checks." },
  "Great Axe of the Bear": { slot: "hand", set: "Bear", text: "Melee with Strength, +2. -1 Speed.", speed: -1 },
  "Great Staff of the Phoenix": { slot: "hand", set: "Phoenix", text: "Missile with Intellect, up to 3 rooms straight." },
  "Greaves of the Lion": { slot: "trinket", set: "Lion", text: "+1 Speed.", speed: 1 },
  "Hook Shot": { slot: "hand", text: "Melee with Strength, +1, or missile with Agility, +1, 1 room away." },
  "Jade Figurine": { slot: "trinket", text: "+1 die on Agility checks.", agi: 1 },
  "Long Bow of the Panther": { slot: "hand", set: "Panther", text: "Missile with Agility, up to 4 rooms straight. Or spend 3 focus to hit all enemies within 1 room." },
  "Long Sword of the Lion": { slot: "hand", set: "Lion", text: "Melee with Strength, +1. On any melee attack, spend 2 focus for +1." },
  "Platemail of the Lion": { slot: "garb", set: "Lion", text: "+1 Defense.", def: 1 },
  "Ring of the Phoenix": { slot: "trinket", set: "Phoenix", text: "Damage spells deal 1 extra damage to one target." },
  "Robes of the Phoenix": { slot: "garb", set: "Phoenix", text: "Free: spend 2 focus to teleport to any revealed room, but not onto the Boss Mat." },
  "Ruby Figurine": { slot: "trinket", text: "+1 die on Strength checks.", str: 1 },
  "Shield of the Lion": { slot: "hand", set: "Lion", text: "On melee attacks: +1 Defense and reroll one Hero Die." },
  "Spell Tome of the Phoenix": { slot: "hand", set: "Phoenix", text: "+1 on Intellect checks." },
  "Spiked Buckler": { slot: "hand", text: "On melee attacks: +1 Defense, and +1 if you use Strength." },
  "Studded Jerkin of the Bear": { slot: "garb", set: "Bear", text: "+1 Defense on melee attacks." },
  "Sun Hammer": { slot: "hand", text: "Melee with Strength, +1. Gain 1 focus on every melee attack." },
  "Throwing Axes of the Bear": { slot: "hand", set: "Bear", text: "Missile with Strength, +2, 2 rooms away in a straight line." },
  "Violet Cape": { slot: "garb", text: "+1 Defense on missile attacks and spells. +1 on Intellect checks." },
  "War Horn of the Bear": { slot: "trinket", set: "Bear", text: "Free: spend 2 focus to move all enemies within 4 rooms up to 2 rooms each." }
};
// Bonus for wearing 2, 3 or 4 pieces is +1, +2 or +3
const TED_SETS = {
  Bear: n => `+${n} on melee attacks`,
  Lion: n => `heal ${n} on every melee attack`,
  Panther: n => `+${n} on missile attacks`,
  Phoenix: n => `gain ${n} focus whenever you cast a spell`
};
const TED_SPELLS = {
  "Chain Lightning": "Intellect 6. Spend 3 focus: 1 damage to up to 2 different targets within 2 rooms.",
  "Claw of Darkness": "Intellect 6. Spend 4 focus: 3 damage within 2 rooms. Fail: torch down 1.",
  "Cloud of Death": "Intellect 6. Spend 4 focus: 2 damage to all enemies within 1 room.",
  "Conjurer's Gambit": "Intellect 7. Spend 5 focus: 4 damage within 3 rooms. Fail: add a goblin to your room.",
  "Dark Bargain": "Intellect 7. Spend 4 focus: heroes within 2 rooms, and you, heal to full. Add a goblin to your room.",
  "Delver's Luck": "Any skill 7. Spend 4 focus: take another action, with +3 on its check.",
  "Dungeon Scry": "Any skill 5. Spend 2 focus: reveal any unexplored room, then move again or take another Heroic Action.",
  "Eagle's Swiftness": "Intellect 3. Spend 3 focus: make a missile attack with +3.",
  "Elemental Charge": "Any skill 5. Spend 2 focus: move up to your Speed, then 2 damage to all enemies where you stop.",
  "Fireball": "Intellect 7. Spend 6 focus: 4 damage within 2 rooms.",
  "Giant's Strength": "Intellect 3. Spend 3 focus: make a melee attack with +3.",
  "Holy Abundance": "Intellect 5. Spend 4 focus: heroes within 4 rooms, and you, heal 3 and gain 2 focus. Heroes in your room pick up a discarded loot or spell.",
  "Invisibility": "Any skill 5. Spend 2 focus: move up to your Speed ignoring enemies and encounter damage, then take another Heroic Action.",
  "Tempest of Arrows": "Intellect 6. Spend 5 focus: 1 damage to all enemies within 1 room, and 2 damage to one enemy within 3 rooms."
};
const TED_SLOTS = [["hand1", "Hand"], ["hand2", "Hand"], ["garb", "Garb"], ["trinket1", "Trinket"], ["trinket2", "Trinket"], ["spell1", "Spell"], ["spell2", "Spell"]];

// melee/ranged: added to the Enemy Die when they strike back
const TED_MINIONS = {
  "Dire Serpent": { hp: 6, speed: 3, def: 5, melee: "+4 (Defense +1)", ranged: "+2", act: "Move 3, then heroes in its room lose 3 health." },
  "Dungeon Crawler": { hp: 7, speed: 2, def: 5, melee: "+3", ranged: "+2", act: "Move 2, then heroes within 1 room lose 2 health and 2 focus." },
  "Minotaur": { hp: 6, speed: 5, def: 4, melee: "+3 (Defense +2)", ranged: "+1", act: "Move 5, then heroes in its room lose 3 health." },
  "Ogre": { hp: 6, speed: 4, def: 5, melee: "+2 (Defense +2)", ranged: "+2", act: "Move 4, then heroes in its room lose 2 health." },
  "Ooze": { hp: 8, speed: 2, def: 4, melee: "+3", ranged: "+1 (Defense +2)", act: "Move 2, then heroes within 1 room lose 1 health and discard 1 loot." },
  "Skeleton": { hp: 8, speed: 3, def: 4, melee: "+2", ranged: "+3", act: "Move 3, then heroes in its room lose 2 health and 3 focus." },
  "Troglodyte": { hp: 7, speed: 1, def: 5, melee: "+2", ranged: "+3", act: "Move 1, then heroes within 1 room lose 2 health and 2 focus." },
  "Troll": { hp: 7, speed: 4, def: 4, melee: "+3", ranged: "+2", act: "Move 4, then heroes in its room lose 1 health. Add a goblin to its room." }
};

// altars: spaces on the health track that block damage until dispelled
// spaces: what each Hero Space does, left to right
const TED_BOSSES = {
  "The Dragon": { altars: [3], speed: 3, def: 8, melee: "+4", missile: "+3", spell: "lose 2 focus after casting",
    act: "Inferno: move 3, then heroes within 4 rooms lose 2 health.", torch: "Scorch: heroes within 1 room lose 2 health.",
    spaces: ["Any check +3", "Agility +2", "Strength +2", "Lose 1 health", "Entrance: lose 2 health", "Gain 2 focus"] },
  "The Goblin King": { altars: [2], speed: 1, def: 6, melee: "+4", missile: "+2", spell: "+1",
    act: "Get Over 'ere: add a goblin to the Entrance, and heal 2 on one marker.", torch: "Give 'em the Stick: heroes within 2 rooms of a goblin lose 1 health, for each goblin.",
    spaces: ["Any check +2", "Any check +1", "Gain 1 focus", "Add a goblin to the Entrance", "Entrance: add a goblin to the Entrance", "Gain 1 focus"] },
  "The Gorgon": { altars: [4], speed: 2, def: 6, melee: "+4", missile: "+3", spell: "+2",
    act: "Choke Hold: move 2, then heroes within 3 rooms lose 2 health.", torch: "Stone Gaze: heroes within 3 rooms lose 3 focus, and heal 1 on one marker.",
    spaces: ["Agility +2", "Intellect +2", "Gain 2 focus", "Strength +2", "1 fewer die", "Entrance: 1 fewer die"] },
  "The Hydra": { altars: [6, 4, 2], speed: 2, def: 6, melee: "+4", missile: "+2", spell: "+1",
    act: "Bite: move 2, then heroes within 1 room lose 2 health.", torch: "Regrowth: heal 2 on one marker.",
    spaces: ["Full health and focus", "Lose 1 health", "Lose 1 health", "Move again", "Lose 1 health", "Entrance: checks -2"] },
  "The Pharaoh": { altars: [4, 2], speed: 2, def: 7, melee: "+3", missile: "+2", spell: "lose 2 focus after casting",
    act: "Plague: move 2, then heroes within 2 rooms lose 2 health.", torch: "Sacrifice: heroes within 3 rooms lose 3 focus or discard a spell from the game.",
    spaces: ["Entrance: lose 2 focus", "Lose 1 focus", "Intellect +2", "Agility +2", "Strength +2", "Gain 2 focus"] },
  "The Seer": { altars: [4, 1], speed: 3, def: 6, melee: "+3", missile: "+4", spell: "lose 3 focus after casting",
    act: "Mind Blade: move 3, then heroes within 1 room lose 2 health and 1 focus.", torch: "Cosmic Shift: return to the Boss Mat, and heal 2 on one marker.",
    spaces: ["Entrance: lose 3 focus", "Lose 2 focus", "Gain 1 focus", "Any check +1", "Gain 1 focus", "Any check +2"] }
};

// The torch track on each side of the mat, from the 4-hero start to the skull:
// G adds a goblin, E triggers enemy actions, S ends the game
const TED_TRACK = { 1: "....GE.GEGE.GE.GE.GES", 2: "..EGE.EG.EGE.EGE.EEES" };
const TED_START = { 2: 7, 3: 4, 4: 0 };
const TED_SKULL = 20;

// ---- RULES ----
function newTedHero(name, key) {
  const h = TED_HEROES.find(x => x.key === key) || TED_HEROES[0];
  return { name, hero: h.key, hp: h.hp, focus: h.focus, gear: {} };
}

function newTedBoard(heroes) {
  return { act: 1, torch: TED_START[heroes], turnIndex: 0, goblins: 0, killed: 0, minions: [], boss: "", bossHp: [8, 8, 8, 8], altars: 0, event: "" };
}

function defaultTedState() {
  return { ...newTedBoard(2), notes: "", players: [newTedHero("Player 1", TED_HEROES[0].key), newTedHero("Player 2", TED_HEROES[5].key)] };
}

const tedCount = st => Math.min(TED_MAX_HEROES, Math.max(2, st.players.length));
const tedHero = p => TED_HEROES.find(h => h.key === p.hero) || TED_HEROES[0];
const tedOwn = (table, key) => (typeof key === "string" && Object.prototype.hasOwnProperty.call(table, key) ? table[key] : null);

// The cards a hero is holding, by slot, ignoring anything that doesn't belong there
function tedGear(p) {
  const gear = isPlainObject(p.gear) ? p.gear : {};
  const out = {};
  TED_SLOTS.forEach(([slot, type]) => {
    const card = tedOwn(type === "Spell" ? TED_SPELLS : TED_LOOT, gear[slot]);
    if (card && (type === "Spell" || card.slot === type.toLowerCase())) out[slot] = gear[slot];
  });
  return out;
}

// Stats with the constant bonuses from loot, and any legendary set bonuses
function tedStats(p) {
  const hero = tedHero(p);
  const loot = Object.values(tedGear(p)).map(n => tedOwn(TED_LOOT, n)).filter(Boolean);
  const sum = key => loot.reduce((n, l) => n + (l[key] || 0), 0);
  const sets = Object.keys(TED_SETS).map(name => [name, loot.filter(l => l.set === name).length]).filter(([, n]) => n > 1);
  return {
    def: hero.def + sum("def"), speed: Math.max(0, hero.speed + sum("speed")),
    dice: ["str", "agi", "int"].map((k, i) => Math.min(3, hero.dice[i] + sum(k))),
    sets: sets.map(([name, n]) => `${name} set (${n}): ${TED_SETS[name](n - 1)}`)
  };
}

function tedAddGoblin(st) {
  st.goblins = Math.min(5, st.goblins + 1);
  return st.goblins > 4 ? "A fifth goblin had to be placed." : `Goblin: add one to the Entrance and draw its card (${st.goblins} of 4).`;
}

// Move the torch toward the skull, applying whatever space it lands on
function tedTorchDown(st) {
  if (st.torch >= TED_SKULL) return;
  st.torch++;
  const space = TED_TRACK[st.act === 2 ? 2 : 1][st.torch];
  st.event = space === "G" ? tedAddGoblin(st)
    : space === "E" ? `Enemy actions: goblins act in order 1 to 4, then ${st.act === 2 ? "the Boss" : "the minions, left to right"}.`
    : "";
}

function tedTorchUp(st, spaces) {
  st.torch = Math.max(Math.min(st.torch, TED_START[tedCount(st)]), st.torch - spaces);
  st.event = "";
}

// Lowest health space a Boss marker can reach until the next altar is dispelled
function tedFloor(st) {
  const blocked = (tedOwn(TED_BOSSES, st.boss) || { altars: [] }).altars.slice(st.altars);
  return blocked.length ? blocked[0] + 1 : 0;
}
const tedMarkers = st => Array.from({ length: tedCount(st) }, (_, i) => clampNum((st.bossHp || [])[i] ?? 8, 0, 8));

function tedResult(st) {
  if (st.act === 2 && tedMarkers(st).every(n => n === 0)) return "win";
  if (st.goblins > 4) return "A fifth goblin had to be placed. The heroes lose.";
  if (st.torch >= TED_SKULL) return "The torch has gone out. The heroes lose.";
  return "";
}

// ---- DISPLAY ----
const tedOpen = new Set();

function tedChange(fn) {
  fn(state.tiny_epic_dungeons);
  renderTed();
  scheduleSave();
}

function renderTedBoard(host) {
  const st = state.tiny_epic_dungeons;
  const goal = tedCount(st);
  const track = TED_TRACK[st.act === 2 ? 2 : 1];
  const start = TED_START[goal];
  const result = tedResult(st);
  const left = TED_SKULL - st.torch;
  const icon = { G: "👺", E: "⚔️", S: "💀", ".": "" }, label = { G: "Add a goblin", E: "Enemy actions", S: "Torch out", ".": "Empty" };
  const now = st.players[st.turnIndex];
  const btn = (act, text, cls = "", off = false) => (host ? `<button class="btn-sm ${cls}" data-ted="${act}" ${off ? "disabled" : ""}>${text}</button>` : "");
  const minions = (st.minions || []).filter(m => tedOwn(TED_MINIONS, m.type));

  document.getElementById("tedBoard").innerHTML = `
    <div class="card">
      <div class="card-header">
        <h2>Act ${st.act === 2 ? "2: The Final Battle" : "1: The Dungeon"}</h2>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          ${btn("endturn", "End Turn &rarr;", "btn-gold", Boolean(result))}
          ${btn("down", "Torch down 1", "", Boolean(result))}
          ${btn("up", "Torch up 1", "", st.torch <= start)}
        </div>
      </div>
      ${result ? `<p class="${result === "win" ? "ted-win" : "ark-alert"}" style="margin:0 0 8px;">${result === "win" ? "The Boss is defeated. The heroes win!" : result}</p>` : ""}
      <div class="ted-track">${[...track].map((s, i) =>
        `<span class="${i === st.torch ? "on" : i < st.torch || i < start ? "past" : ""} ${s === "S" ? "skull" : ""}" title="${label[s]}">${i === st.torch ? "🔥" : icon[s]}</span>`).join("")}</div>
      <p class="ark-note">${left} space${left === 1 ? "" : "s"} until the torch goes out. 👺 adds a goblin, ⚔️ triggers enemy actions.${now ? ` Current turn: <strong>${escapeHtml(now.name)}</strong>.` : ""}</p>
      ${!result && st.event ? `<p class="ark-alert" style="margin:6px 0 0;">${escapeHtml(st.event)}</p>` : ""}
    </div>

    <div class="ark-grid" style="margin-bottom:14px;">
      <div class="ark-tile ${st.goblins >= 4 ? "alert" : ""}"><div class="label">Goblins in the dungeon</div><div class="value">${st.goblins} / 4</div>
        ${host ? `<div class="stepper" style="justify-content:center;">${btn("goblin-", "&minus;", "", st.goblins <= 0)}${btn("goblin+", "+", "", st.goblins > 4)}</div>` : ""}
        <div class="ark-note">${st.goblins ? `Each strikes back with +${st.goblins}` : "A fifth goblin means defeat"}</div></div>
      <div class="ark-tile"><div class="label">Minions defeated</div><div class="value">${st.killed} / ${goal}</div>
        ${host && st.act !== 2 ? `<div class="stepper" style="justify-content:center;">${btn("killed-", "&minus;", "", st.killed <= 0)}${btn("killed+", "+", "", st.killed >= goal)}</div>` : ""}
        <div class="ark-note">${st.killed >= goal ? "The lair is unlocked" : "Defeat them all to unlock the lair"}</div></div>
    </div>

    ${minions.map(m => {
      const d = TED_MINIONS[m.type], hp = clampNum(m.hp, 0, d.hp);
      return `<div class="card ted-foe">
        <div class="card-header"><h2>${m.type}</h2>${hp ? "" : btn(`kill:${escapeHtml(m.id)}`, "Defeated: torch up 6", "btn-gold")}</div>
        <div class="hp-bar-wrap"><div class="hp-bar ${hp / d.hp <= 0.3 ? "low" : ""}" style="width:${(hp / d.hp) * 100}%"></div></div>
        <div class="stat-row"><span>Health</span><div class="stepper">${btn(`mhp-:${escapeHtml(m.id)}`, "&minus;", "", !hp)}<span>${hp} / ${d.hp}</span>${btn(`mhp+:${escapeHtml(m.id)}`, "+", "", hp >= d.hp)}${btn(`mdel:${escapeHtml(m.id)}`, "&#10005;", "btn-danger")}</div></div>
        <p class="ark-note">Defense ${d.def}, Speed ${d.speed}. Strikes back: melee ${d.melee}, missile or spell ${d.ranged}.<br>Enemy action: ${d.act}</p>
      </div>`;
    }).join("")}

    ${st.act === 2 ? tedBossHtml(st, host, btn) : host ? `
    <div class="card">
      <div class="stat-row" style="border-top:0;"><span>Minion found</span><div class="stepper" style="flex-wrap:wrap; justify-content:flex-end;">
        <select id="tedMinion" aria-label="Minion">${Object.keys(TED_MINIONS).map(n => `<option>${n}</option>`).join("")}</select>
        ${btn("minion", "Add", "", st.killed + minions.length >= goal)}</div></div>
      <div class="stat-row"><span>Enter the Boss's Lair</span><div class="stepper" style="flex-wrap:wrap; justify-content:flex-end;">
        <select id="tedBoss" aria-label="Boss">${Object.keys(TED_BOSSES).map(n => `<option>${n}</option>`).join("")}</select>
        ${btn("lair", "Start Act 2", "btn-gold", st.killed < goal || Boolean(result))}</div></div>
      <p class="ark-note">Find the Lair Door and defeat ${goal} minions first. Flip the Boss Mat to see which Boss it is.</p>
    </div>` : ""}`;
}

function tedBossHtml(st, host, btn) {
  const b = tedOwn(TED_BOSSES, st.boss);
  if (!b) return "";
  const floor = tedFloor(st);
  return `<div class="card ted-foe">
    <div class="card-header"><h2>${st.boss}</h2></div>
    ${tedMarkers(st).map((n, i) => `
      <div class="stat-row"><span>Health marker ${i + 1}</span><div class="stepper">
        ${btn(`bhp-:${i}`, "&minus;", "", n <= floor)}<span>${n} / 8</span>${btn(`bhp+:${i}`, "+", "", n >= 8)}</div></div>`).join("")}
    <div class="stat-row"><span>Altars dispelled</span><div class="stepper">
      ${btn("altar-", "&minus;", "", st.altars <= 0)}<span>${Math.min(st.altars, b.altars.length)} / ${b.altars.length}</span>${btn("altar+", "+", "", st.altars >= b.altars.length)}</div></div>
    ${floor ? `<p class="ark-alert" style="margin:6px 0 0;">Markers stop at ${floor} until the altar on space ${floor - 1} is dispelled. Lure the Boss onto an Altar.</p>` : ""}
    <p class="ark-note">Defense ${b.def}, Speed ${b.speed}. Strikes back: melee ${b.melee}, missile ${b.missile}, spell ${b.spell}.<br>
      Enemy action: ${b.act}<br>Torch on the Enemy Die: ${b.torch}<br>
      Taunt (free): spend 2 focus to move the Boss toward you, up to its Speed.<br>
      Hero Spaces, left to right: ${b.spaces.join("; ")}.</p>
  </div>`;
}

function tedHeroCard(p, idx, host) {
  const st = state.tiny_epic_dungeons;
  const hero = tedHero(p), stats = tedStats(p), gear = tedGear(p);
  const hp = clampNum(p.hp, 0, hero.hp), focus = clampNum(p.focus, 0, hero.focus);
  const taken = new Set(st.players.filter(x => x !== p).flatMap(x => Object.values(tedGear(x))));
  const meter = (key, label, now, max) => `
    <div class="hp-bar-wrap"><div class="hp-bar ${key === "focus" ? "ted-focus" : now / max <= 0.3 ? "low" : ""}" style="width:${(now / max) * 100}%"></div></div>
    <div class="stat-row" style="border-top:0;"><span>${label}</span><div class="stepper">
      <button class="btn-sm" data-tstep="${key}" data-delta="-1" aria-label="Lose 1 ${label}" ${now <= 0 ? "disabled" : ""}>&minus;</button>
      <span>${now} / ${max}</span>
      <button class="btn-sm" data-tstep="${key}" data-delta="1" aria-label="Gain 1 ${label}" ${now >= max ? "disabled" : ""}>+</button></div></div>`;
  const card = document.createElement("div");
  card.className = `card entity-card ${idx === st.turnIndex ? "active-turn" : ""} ${hp <= 0 ? "unconscious" : ""}`;
  card.innerHTML = `
    <div class="hero-header-row">
      <div class="karak-portrait-wrap" title="${hero.name}">
        <img src="images/tinyepic/ted-${hero.key}.jpeg" alt="${hero.name}"
             onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
        <div class="karak-portrait-fallback" style="background:#2a1d47; color:#c8f07e; font-size:2.2rem; font-weight:700;">${hero.name.split(" ").map(w => w[0].toUpperCase()).slice(0, 2).join("")}</div>
      </div>
      <div style="flex:1; min-width:0;">
        <div style="display:flex; gap:6px; align-items:center; margin-bottom:6px;">
          <input type="text" value="${escapeHtml(p.name)}" data-tname aria-label="Name" style="font-weight:600; flex:1; min-width:90px;" ${host ? "" : "readonly"} />
          ${host ? `<button class="btn-sm btn-danger" data-tremove title="${st.players.length > 2 ? "Remove hero" : "The game needs at least 2 heroes"}" ${st.players.length > 2 ? "" : "disabled"}>&#10005;</button>` : ""}
        </div>
        <select data-thero aria-label="Hero" style="width:100%;">${TED_HEROES.map(h =>
          `<option value="${h.key}" ${h === hero ? "selected" : ""}>${h.name}, ${h.role}</option>`).join("")}</select>
      </div>
    </div>
    ${hp <= 0 ? `<div style="margin-bottom:6px;"><span class="badge badge-dead">Unconscious: Rest on your turn</span></div>` : ""}
    ${meter("hp", "Health", hp, hero.hp)}
    ${meter("focus", "Focus", focus, hero.focus)}
    <button class="btn-sm" data-trest style="width:100%; margin:4px 0 8px;">Rest (+3 health, +5 focus)</button>
    <div class="dnd-scores">${[["DEF", stats.def], ["SPEED", stats.speed], ["STR", stats.dice[0]], ["AGI", stats.dice[1]], ["INT", stats.dice[2]]].map(([l, v], i) =>
      `<div><span>${l}</span><strong>${v}</strong><span>${i < 2 ? "&nbsp;" : v === 1 ? "die" : "dice"}</span></div>`).join("")}</div>
    <details class="reminder" data-topen="gear" style="margin-top:10px;" ${tedOpen.has(`${p.id}/gear`) ? "open" : ""}>
      <summary>Loot &amp; Spells (${Object.keys(gear).length})</summary>
      ${TED_SLOTS.map(([slot, type]) => {
        const names = type === "Spell" ? Object.keys(TED_SPELLS) : Object.keys(TED_LOOT).filter(n => TED_LOOT[n].slot === type.toLowerCase());
        const mine = gear[slot], others = new Set(Object.entries(gear).filter(([s]) => s !== slot).map(([, n]) => n));
        return `<div class="ted-slot"><label><span>${type}</span><select data-tgear="${slot}"><option value="">Empty</option>${names.map(n =>
          `<option value="${n}" ${n === mine ? "selected" : taken.has(n) || others.has(n) ? "disabled" : ""}>${n}</option>`).join("")}</select></label>
          ${mine ? `<p class="ark-note">${type === "Spell" ? TED_SPELLS[mine] : TED_LOOT[mine].text}</p>` : ""}</div>`;
      }).join("")}
      ${stats.sets.map(s => `<p class="ted-win" style="margin:6px 0 0;">${s}</p>`).join("")}
    </details>
    <details class="reminder" data-topen="guide" style="margin-top:10px;" ${tedOpen.has(`${p.id}/guide`) ? "open" : ""}>
      <summary>Hero Abilities</summary>
      <ul>${hero.abilities.map(a => `<li>${a}</li>`).join("")}<li>Free: spend 2 focus to change one of your dice by 1.</li></ul>
      <p class="ark-note">Hand loot covers one of the abilities at the bottom of your Hero Mat.</p>
    </details>`;

  const find = sel => card.querySelector(sel), each = (sel, fn) => card.querySelectorAll(sel).forEach(fn);
  const done = () => { renderTed(); scheduleSave(); };
  if (host) {
    find("[data-tname]").addEventListener("input", e => {
      p.name = e.target.value;
      syncPlayerDropdown();
      scheduleSave();
    });
    find("[data-tremove]").addEventListener("click", () => {
      if (!confirm(`Remove ${p.name || "this hero"}?`)) return;
      tedResize(st, () => st.players.splice(idx, 1));
      if (idx < st.turnIndex) st.turnIndex--;
      if (st.turnIndex >= st.players.length) st.turnIndex = 0;
      syncPlayerDropdown();
      done();
    });
  }
  find("[data-thero]").addEventListener("change", e => {
    const fresh = key => ({ ...newTedHero(p.name, key), id: p.id });
    if (!sameState(p, fresh(p.hero)) && !confirm("Switch hero? This resets health, focus, loot and spells.")) {
      e.target.value = hero.key;
      return;
    }
    st.players[idx] = fresh(e.target.value);
    done();
  });
  each("[data-tstep]", b => b.addEventListener("click", () => {
    const key = b.dataset.tstep;
    p[key] = clampNum((key === "hp" ? hp : focus) + Number(b.dataset.delta), 0, hero[key]);
    done();
  }));
  find("[data-trest]").addEventListener("click", () => {
    p.hp = Math.min(hero.hp, hp + 3);
    p.focus = Math.min(hero.focus, focus + 5);
    done();
  });
  each("[data-tgear]", sel => sel.addEventListener("change", () => {
    p.gear = { ...gear, [sel.dataset.tgear]: sel.value };
    done();
  }));
  each("[data-topen]", el => el.addEventListener("toggle", () => {
    tedOpen[el.open ? "add" : "delete"](`${p.id}/${el.dataset.topen}`);
  }));
  return card;
}

// Changing the number of heroes moves the torch's starting space, if it hasn't moved yet
function tedResize(st, change) {
  const unmoved = st.torch === TED_START[tedCount(st)];
  change();
  if (unmoved) st.torch = TED_START[tedCount(st)];
}

function renderTed() {
  const st = state.tiny_epic_dungeons;
  const host = isHostView();
  if (st.turnIndex >= st.players.length) st.turnIndex = 0;
  renderTedBoard(host);
  document.getElementById("tedHostControls").classList.toggle("hidden", !host);
  document.getElementById("tedAddBtn").disabled = st.players.length >= TED_MAX_HEROES;
  document.getElementById("tedHeading").textContent = host ? "Heroes" : hasChosenPlayer() ? `${activePlayerFilter} — Your Hero` : "Your Hero";
  const notes = document.getElementById("tedNotes");
  notes.readOnly = !isHost;
  if (notes.value !== (st.notes || "")) notes.value = st.notes || "";
  const wrap = document.getElementById("tedPlayers");
  wrap.innerHTML = "";
  wrap.classList.toggle("single-view", !host);
  st.players.forEach((p, idx) => {
    if (host || p.name === activePlayerFilter) wrap.appendChild(tedHeroCard(p, idx, host));
  });
}

// Called once by index.html after the page is ready
function setupTinyEpic() {
  document.getElementById("tedBoard").addEventListener("click", e => {
    const b = e.target.closest("[data-ted]");
    if (!b || !isHostView()) return;
    const [act, id] = b.dataset.ted.split(":");
    const value = sel => document.getElementById(sel).value;
    if (act === "lair" && !confirm(`Start Act 2 against ${value("tedBoss")}?\n\nThe torch goes back to its starting space, and every Boss health marker starts at 8.`)) return;
    if (act === "mdel" && !confirm("Remove this minion without counting it as defeated?")) return;
    const pick = act === "minion" ? value("tedMinion") : act === "lair" ? value("tedBoss") : "";
    tedChange(st => {
      const m = (st.minions || []).find(x => x.id === id);
      const boss = delta => { st.bossHp = [0, 1, 2, 3].map(i => clampNum((st.bossHp || [])[i] ?? 8, 0, 8) + (i === Number(id) ? delta : 0)); };
      if (act === "endturn") {
        st.turnIndex = (st.turnIndex + 1) % st.players.length;
        tedTorchDown(st);
      } else if (act === "down") tedTorchDown(st);
      else if (act === "up") tedTorchUp(st, 1);
      else if (act === "goblin+") st.event = tedAddGoblin(st);
      else if (act === "goblin-") { st.goblins--; st.event = ""; }
      else if (act === "killed+") st.killed++;
      else if (act === "killed-") st.killed--;
      else if (act === "minion") st.minions = [...(st.minions || []), { id: newItemId(), type: pick, hp: TED_MINIONS[pick].hp }];
      else if (act === "mhp-" && m) m.hp--;
      else if (act === "mhp+" && m) m.hp++;
      else if ((act === "kill" || act === "mdel") && m) {
        st.minions = st.minions.filter(x => x !== m);
        if (act === "kill") {
          st.killed++;
          tedTorchUp(st, 6);
          st.event = "Minion defeated: the hero who did it takes 2 loot or spells, in any mix.";
        }
      } else if (act === "lair") {
        Object.assign(st, { act: 2, torch: TED_START[tedCount(st)], boss: pick, bossHp: [8, 8, 8, 8], altars: 0, minions: [],
          event: "Flip the Torch Mat to Act 2, and put an Altar Marker on each Minion Encounter card." });
      } else if (act === "bhp-") boss(-1);
      else if (act === "bhp+") boss(1);
      else if (act === "altar+") st.altars++;
      else if (act === "altar-") st.altars--;
    });
  });

  document.getElementById("tedAddBtn").addEventListener("click", () => {
    const st = state.tiny_epic_dungeons;
    if (st.players.length >= TED_MAX_HEROES) return;
    const free = TED_HEROES.find(h => !st.players.some(p => p.hero === h.key));
    let n = st.players.length + 1;
    while (st.players.some(p => p.name === `Player ${n}`)) n++;
    tedResize(st, () => st.players.push(newTedHero(`Player ${n}`, free.key)));
    syncPlayerDropdown();
    renderTed();
    scheduleSave();
  });
  document.getElementById("tedResetBtn").addEventListener("click", () => {
    if (!confirm("Start a new dungeon?\n\nPlayers keep their heroes. The torch, enemies, health, focus, loot and spells all reset.")) return;
    tedChange(st => {
      Object.assign(st, newTedBoard(tedCount(st)));
      st.players = st.players.map(p => ({ ...newTedHero(p.name, p.hero), id: p.id }));
    });
  });
  document.getElementById("tedNotes").addEventListener("input", e => {
    if (!isHost) return;
    state.tiny_epic_dungeons.notes = e.target.value;
    scheduleSave();
  });
}
