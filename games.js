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
  }
};

const GH_CLASSES = [
  { key: "hero", label: "Generic Hero", img: "images/gloomhaven/gh-hero.jpeg" },
  { key: "bruiser", label: "Bruiser (Inox)", img: "images/gloomhaven/gh-bruiser.jpeg" },
  { key: "silent_knife", label: "Silent Knife (Human)", img: "images/gloomhaven/gh-silent-knife.jpeg" },
  { key: "spellweaver", label: "Spellweaver (Orchid)", img: "images/gloomhaven/gh-spellweaver.jpeg" },
  { key: "tinkerer", label: "Tinkerer (Quatryl)", img: "images/gloomhaven/gh-tinkerer.jpeg" },
  { key: "cragheart", label: "Cragheart (Savvas)", img: "images/gloomhaven/gh-cragheart.jpeg" },
  { key: "mindthief", label: "Mindthief (Vermling)", img: "images/gloomhaven/gh-mindthief.jpeg" },
  { key: "monster", label: "Monster / Enemy", img: "images/gloomhaven/gh-monster.jpeg" }
];

const GH_ELEMENTS = ["Fire", "Ice", "Air", "Earth", "Light", "Dark"];
const GH_CONDITIONS = [
  "Poison", "Wound", "Stun", "Muddle", "Immobilize",
  "Disarm", "Regenerate", "Strengthen", "Invisible"
];
