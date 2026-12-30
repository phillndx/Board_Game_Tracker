// Merging game state between devices. Loaded by index.html before its main script.
//
// mergeState(base, local, remote) combines two sets of changes made since `base`,
// the last state this device and the server agreed on. Different fields, players
// and monsters merge cleanly; if both changed the same value, local wins.

const cloneState = v => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)));
const isPlainObject = v => Boolean(v) && typeof v === "object" && !Array.isArray(v);

// Deep comparison that ignores key order (the database may reorder keys)
function sameState(a, b) {
  if (a === b) return true;
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((v, i) => sameState(v, b[i]));
  }
  if (isPlainObject(a) && isPlainObject(b)) {
    return [...new Set([...Object.keys(a), ...Object.keys(b)])].every(k => sameState(a[k], b[k]));
  }
  return false;
}

// The lists of players or figures inside a game's state
const stateLists = s => [s && s.players, s && s.entities].filter(Array.isArray);

// Give every player and figure an id. States saved before ids existed get
// position-based ones, so all devices pick the same id for the same item.
function addStateIds(s, makeId = i => `L${i}`) {
  stateLists(s).forEach(list => {
    const used = new Set(list.map(x => x.id).filter(Boolean));
    list.forEach((x, i) => {
      if (x.id) return;
      let id = makeId(i);
      while (used.has(id)) id += "_";
      x.id = id;
      used.add(id);
    });
  });
  return s;
}

// Force saved values to the types the page expects. Players can write their own
// card, so nothing in it may reach the page as HTML.
const NUMBER_KEYS = ["round", "turnIndex", "doom", "maxDoom", "terror", "monsters", "outskirts", "gates",
  "hp", "maxHp", "init", "level", "gold", "xp", "weapon", "keys", "treasure",
  "sanity", "maxSanity", "stamina", "maxStamina", "money", "clues",
  "tempHp", "ac", "speed", "deathOk", "deathFail",
  "act", "torch", "goblins", "killed", "altars", "focus"];
const LIST_KEYS = ["conditions", "status", "stops", "spells"];
function cleanState(s) {
  const clean = obj => {
    NUMBER_KEYS.forEach(k => { if (k in obj && typeof obj[k] !== "number") obj[k] = Number(obj[k]) || 0; });
    LIST_KEYS.forEach(k => { if (k in obj && !Array.isArray(obj[k])) obj[k] = []; });
    if ("custom" in obj && !isPlainObject(obj.custom)) delete obj.custom; // details are checked in dnd.js
    if ("used" in obj) {
      if (!isPlainObject(obj.used)) obj.used = {};
      Object.keys(obj.used).forEach(k => { obj.used[k] = Number(obj.used[k]) || 0; });
    }
  };
  clean(s);
  stateLists(s).forEach(list => list.forEach(clean));
  if (isPlainObject(s.elements)) {
    Object.keys(s.elements).forEach(k => {
      if (!["inert", "strong", "waning"].includes(s.elements[k])) s.elements[k] = "inert";
    });
  }
  return s;
}

const newItemId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

// Lists where order doesn't matter: keep everything either side added,
// and drop everything either side removed
const SET_KEYS = ["conditions", "status"];
function mergeSets(base, local, remote) {
  const kept = remote.filter(x => local.includes(x) || !base.includes(x));
  return [...kept, ...local.filter(x => !base.includes(x) && !kept.includes(x))];
}

function mergeById(base, local, remote) {
  const index = list => new Map(list.map(x => [x.id, x]));
  const b = index(base), l = index(local), r = index(remote);
  const merged = new Map();
  [...r.keys(), ...l.keys()].forEach(id => {
    if (merged.has(id)) return;
    if (l.has(id) && r.has(id)) merged.set(id, mergeValue(b.get(id), l.get(id), r.get(id)));
    else if (!b.has(id)) merged.set(id, l.get(id) || r.get(id)); // added on one side
    // otherwise one side removed it, so it stays removed
  });
  // Follow the other side's order unless this device re-sorted the list
  const order = list => list.map(x => x.id).filter(id => b.has(id) && l.has(id) && r.has(id));
  const resorted = !sameState(order(base), order(local));
  const [main, other] = resorted ? [local, remote] : [remote, local];
  const ids = main.map(x => x.id).filter(id => merged.has(id));
  other.forEach((x, i) => {
    if (!merged.has(x.id) || ids.includes(x.id)) return;
    const before = other.slice(0, i).reverse().find(p => ids.includes(p.id));
    ids.splice(before ? ids.indexOf(before.id) + 1 : 0, 0, x.id);
  });
  return ids.map(id => merged.get(id));
}

function mergeValue(base, local, remote, key) {
  if (sameState(local, remote) || sameState(local, base)) return remote;
  if (sameState(remote, base)) return local;
  if (Array.isArray(local) && Array.isArray(remote)) {
    const b = Array.isArray(base) ? base : [];
    if (SET_KEYS.includes(key)) return mergeSets(b, local, remote);
    if ([...local, ...remote].every(x => isPlainObject(x) && x.id)) return mergeById(b, local, remote);
    if (local.length === remote.length) return local.map((v, i) => mergeValue(b[i], v, remote[i]));
    return local;
  }
  if (isPlainObject(local) && isPlainObject(remote)) {
    const b = isPlainObject(base) ? base : {};
    const out = {};
    new Set([...Object.keys(remote), ...Object.keys(local)]).forEach(k => {
      const v = mergeValue(b[k], local[k], remote[k], k);
      if (v !== undefined) out[k] = v;
    });
    return out;
  }
  return local;
}

function mergeState(base, local, remote) {
  const out = cloneState(mergeValue(base, local, remote));
  // turnIndex is a position, so follow the figure it points at instead
  if (out && Array.isArray(out.entities)) {
    const active = s => (s && s.entities && s.entities[s.turnIndex] || {}).id;
    const id = active(local) !== active(base) ? active(local) : active(remote);
    const at = out.entities.findIndex(e => e.id === id);
    if (at >= 0) out.turnIndex = at;
    else out.turnIndex = Math.min(out.turnIndex || 0, Math.max(0, out.entities.length - 1));
  }
  return out;
}
