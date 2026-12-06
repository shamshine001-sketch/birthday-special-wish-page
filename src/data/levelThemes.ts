export interface LevelTheme {
  level: number;
  bgGradient: string;
  auroraA: string;
  auroraB: string;
  auroraC: string;
  latticeStroke: string;
  latticeOpacity: number;
  headerBg: string;
  progressGradient: string;
  accentLabel: string;
  ambientMotif: string[];
  showLanterns: boolean;
  showMoon: boolean;
}

export const LEVEL_THEMES: LevelTheme[] = [
  {
    // 1. Bismillah & Nocturnal Lunar Welcome
    level: 1,
    bgGradient: 'linear-gradient(180deg, #0b1623 0%, #122436 52%, #0a1420 100%)',
    auroraA: 'rgba(20, 184, 166, 0.20)',
    auroraB: 'rgba(245, 199, 107, 0.16)',
    auroraC: 'rgba(244, 162, 184, 0.15)',
    latticeStroke: '#f5c76b',
    latticeOpacity: 0.055,
    headerBg: 'rgba(11, 22, 35, 0.84)',
    progressGradient: 'linear-gradient(90deg, #5eead4, #f5c76b, #f4a2b8)',
    accentLabel: '#fde68a',
    ambientMotif: ['🌙', '✨', '🕌'],
    showLanterns: true,
    showMoon: true,
  },
  {
    // 2. The Magical Door — Royal Amethyst & Golden Archway
    level: 2,
    bgGradient: 'linear-gradient(180deg, #150b24 0%, #271342 52%, #130921 100%)',
    auroraA: 'rgba(168, 85, 247, 0.22)',
    auroraB: 'rgba(251, 191, 36, 0.18)',
    auroraC: 'rgba(244, 114, 182, 0.15)',
    latticeStroke: '#e9d5ff',
    latticeOpacity: 0.05,
    headerBg: 'rgba(21, 11, 36, 0.84)',
    progressGradient: 'linear-gradient(90deg, #c084fc, #fbbf24, #f472b6)',
    accentLabel: '#f5d0fe',
    ambientMotif: ['🚪', '🗝️', '✨'],
    showLanterns: true,
    showMoon: false,
  },
  {
    // 3. Gift Kingdom — Rose Velvet & Champagne Silk
    level: 3,
    bgGradient: 'linear-gradient(180deg, #220b1b 0%, #37132c 52%, #1d0917 100%)',
    auroraA: 'rgba(244, 63, 94, 0.22)',
    auroraB: 'rgba(253, 224, 71, 0.16)',
    auroraC: 'rgba(236, 72, 153, 0.20)',
    latticeStroke: '#fbcfe8',
    latticeOpacity: 0.05,
    headerBg: 'rgba(34, 11, 27, 0.84)',
    progressGradient: 'linear-gradient(90deg, #fb7185, #fde047, #f472b6)',
    accentLabel: '#fbcfe8',
    ambientMotif: ['🎁', '🎀', '🌸'],
    showLanterns: false,
    showMoon: true,
  },
  {
    // 4. Butterfly Challenge — Enchanted Dawn Emerald Garden
    level: 4,
    bgGradient: 'linear-gradient(180deg, #071c1f 0%, #0f3033 52%, #07171a 100%)',
    auroraA: 'rgba(16, 185, 129, 0.22)',
    auroraB: 'rgba(244, 114, 182, 0.18)',
    auroraC: 'rgba(56, 189, 248, 0.16)',
    latticeStroke: '#99f6e4',
    latticeOpacity: 0.045,
    headerBg: 'rgba(7, 28, 31, 0.84)',
    progressGradient: 'linear-gradient(90deg, #34d399, #f472b6, #38bdf8)',
    accentLabel: '#a7f3d0',
    ambientMotif: ['🦋', '🌿', '🌷'],
    showLanterns: false,
    showMoon: false,
  },
  {
    // 5. Balloon World — Twilight Sky & Sunset Coral
    level: 5,
    bgGradient: 'linear-gradient(180deg, #111536 0%, #24214f 52%, #2c193d 100%)',
    auroraA: 'rgba(56, 189, 248, 0.22)',
    auroraB: 'rgba(251, 146, 60, 0.18)',
    auroraC: 'rgba(244, 114, 182, 0.20)',
    latticeStroke: '#bae6fd',
    latticeOpacity: 0.04,
    headerBg: 'rgba(17, 21, 54, 0.84)',
    progressGradient: 'linear-gradient(90deg, #38bdf8, #fb923c, #f472b6)',
    accentLabel: '#bae6fd',
    ambientMotif: ['🎈', '☁️', '🌸'],
    showLanterns: false,
    showMoon: true,
  },
  {
    // 6. Star Collection — Obsidian Celestial Cosmos
    level: 6,
    bgGradient: 'linear-gradient(180deg, #050814 0%, #0d162e 52%, #060a18 100%)',
    auroraA: 'rgba(99, 102, 241, 0.22)',
    auroraB: 'rgba(253, 224, 71, 0.16)',
    auroraC: 'rgba(14, 165, 233, 0.16)',
    latticeStroke: '#fde68a',
    latticeOpacity: 0.035,
    headerBg: 'rgba(5, 8, 20, 0.86)',
    progressGradient: 'linear-gradient(90deg, #818cf8, #fde047, #38bdf8)',
    accentLabel: '#fef08a',
    ambientMotif: ['⭐', '🌙', '💫'],
    showLanterns: true,
    showMoon: true,
  },
  {
    // 7. Treasure Chest — Sovereign Burgundy & Burnished Gold
    level: 7,
    bgGradient: 'linear-gradient(180deg, #1d0912 0%, #33111f 52%, #18070f 100%)',
    auroraA: 'rgba(245, 158, 11, 0.22)',
    auroraB: 'rgba(225, 29, 72, 0.20)',
    auroraC: 'rgba(251, 191, 36, 0.18)',
    latticeStroke: '#fcd34d',
    latticeOpacity: 0.06,
    headerBg: 'rgba(29, 9, 18, 0.84)',
    progressGradient: 'linear-gradient(90deg, #f59e0b, #fb7185, #fde68a)',
    accentLabel: '#fde68a',
    ambientMotif: ['👑', '💎', '✨'],
    showLanterns: true,
    showMoon: false,
  },
  {
    // 8. Birthday Cake — Warm Candlelight Honey & Mocha
    level: 8,
    bgGradient: 'linear-gradient(180deg, #1c110b 0%, #2e1c12 52%, #170d08 100%)',
    auroraA: 'rgba(251, 146, 60, 0.24)',
    auroraB: 'rgba(250, 204, 21, 0.18)',
    auroraC: 'rgba(244, 114, 182, 0.16)',
    latticeStroke: '#fed7aa',
    latticeOpacity: 0.045,
    headerBg: 'rgba(28, 17, 11, 0.84)',
    progressGradient: 'linear-gradient(90deg, #fb923c, #facc15, #fb7185)',
    accentLabel: '#fed7aa',
    ambientMotif: ['🕯️', '🎂', '✨'],
    showLanterns: true,
    showMoon: false,
  },
  {
    // 9. Secret Letter — Intimate Parchment Indigo & Rose
    level: 9,
    bgGradient: 'linear-gradient(180deg, #121226 0%, #201c3a 52%, #111022 100%)',
    auroraA: 'rgba(244, 114, 182, 0.20)',
    auroraB: 'rgba(167, 139, 250, 0.20)',
    auroraC: 'rgba(251, 191, 36, 0.14)',
    latticeStroke: '#f5d0fe',
    latticeOpacity: 0.05,
    headerBg: 'rgba(18, 18, 38, 0.84)',
    progressGradient: 'linear-gradient(90deg, #f472b6, #a78bfa, #fde68a)',
    accentLabel: '#fbcfe8',
    ambientMotif: ['💌', '🤍', '🌙'],
    showLanterns: false,
    showMoon: true,
  },
  {
    // 10. Final Celebration & Memories — Grand Emerald-Gold Gala
    level: 10,
    bgGradient: 'linear-gradient(180deg, #091b22 0%, #112d36 52%, #0a1820 100%)',
    auroraA: 'rgba(251, 191, 36, 0.24)',
    auroraB: 'rgba(20, 184, 166, 0.22)',
    auroraC: 'rgba(244, 114, 182, 0.22)',
    latticeStroke: '#fde68a',
    latticeOpacity: 0.06,
    headerBg: 'rgba(9, 27, 34, 0.84)',
    progressGradient: 'linear-gradient(90deg, #fbbf24, #2dd4bf, #fb7185)',
    accentLabel: '#fde68a',
    ambientMotif: ['🎆', '🌙', '👑'],
    showLanterns: true,
    showMoon: true,
  },
];

export function getLevelTheme(level: number): LevelTheme {
  return LEVEL_THEMES[Math.max(0, Math.min(LEVEL_THEMES.length - 1, level - 1))];
}
