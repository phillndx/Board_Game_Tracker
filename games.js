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
  }
};
