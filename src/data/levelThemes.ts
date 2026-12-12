export type PatternVariant =
  | 'octagram'
  | 'arch'
  | 'rosette'
  | 'botanical'
  | 'celestial';

export interface LevelTheme {
  level: number;
  bgGradient: string;
  auroraA: string;
  auroraB: string;
  auroraC: string;
  latticeStroke: string;
  latticeOpacity: number;
  patternVariant: PatternVariant;
  headerBg: string;
  progressGradient: string;
  panelBg: string;
  panelBorder: string;
  cardBg: string;
  cardBorder: string;
  panelGlow: string;
  particleColors: string[];
  accentLabel: string;
  ambientMotif: string[];
  showLanterns: boolean;
  showMoon: boolean;
}

export const LEVEL_THEMES: LevelTheme[] = [
  {
    // 1. Nocturnal Sapphire, Pastel Lavender & Lantern Gold (Bismillah Welcome)
    level: 1,
    bgGradient: 'linear-gradient(165deg, #0b1429 0%, #1b1b42 46%, #1f1233 100%)',
    auroraA: 'rgba(167, 139, 250, 0.25)',
    auroraB: 'rgba(244, 114, 182, 0.20)',
    auroraC: 'rgba(56, 189, 248, 0.18)',
    latticeStroke: '#e9d5ff',
    latticeOpacity: 0.055,
    patternVariant: 'octagram',
    headerBg: 'rgba(13, 18, 41, 0.84)',
    progressGradient: 'linear-gradient(90deg, #f9a8d4, #c084fc, #60a5fa, #fde68a)',
    panelBg: 'linear-gradient(145deg, rgba(251, 207, 232, 0.10), rgba(167, 139, 250, 0.09) 48%, rgba(18, 28, 58, 0.44))',
    panelBorder: 'rgba(249, 168, 212, 0.28)',
    cardBg: 'linear-gradient(155deg, rgba(253, 242, 248, 0.09), rgba(139, 92, 246, 0.08) 52%, rgba(20, 32, 64, 0.36))',
    cardBorder: 'rgba(196, 181, 253, 0.24)',
    panelGlow: '0 26px 68px -18px rgba(10, 10, 34, 0.80)',
    particleColors: ['#f9a8d4', '#c084fc', '#93c5fd', '#fde68a'],
    accentLabel: '#fbcfe8',
    ambientMotif: ['🌙', '✨', '🌸'],
    showLanterns: true,
    showMoon: true,
  },
  {
    // 2. Royal Amethyst & Andalusian Archway (The Magical Door)
    level: 2,
    bgGradient: 'linear-gradient(165deg, #140826 0%, #2b124a 52%, #120721 100%)',
    auroraA: 'rgba(168, 85, 247, 0.26)',
    auroraB: 'rgba(251, 191, 36, 0.18)',
    auroraC: 'rgba(244, 114, 182, 0.18)',
    latticeStroke: '#e9d5ff',
    latticeOpacity: 0.055,
    patternVariant: 'arch',
    headerBg: 'rgba(20, 8, 38, 0.84)',
    progressGradient: 'linear-gradient(90deg, #c084fc, #fbbf24, #f472b6)',
    panelBg: 'linear-gradient(145deg, rgba(243, 232, 255, 0.09), rgba(38, 16, 66, 0.46))',
    panelBorder: 'rgba(216, 180, 254, 0.28)',
    cardBg: 'linear-gradient(155deg, rgba(243, 232, 255, 0.08), rgba(30, 12, 54, 0.38))',
    cardBorder: 'rgba(251, 191, 36, 0.22)',
    panelGlow: '0 26px 68px -18px rgba(24, 6, 48, 0.82)',
    particleColors: ['#c084fc', '#fbbf24', '#f472b6', '#f5d0fe'],
    accentLabel: '#f5d0fe',
    ambientMotif: ['🚪', '🗝️', '✨'],
    showLanterns: true,
    showMoon: false,
  },
  {
    // 3. Rose Velvet & Champagne Silk (Gift Kingdom)
    level: 3,
    bgGradient: 'linear-gradient(165deg, #24091b 0%, #3d122e 52%, #1d0716 100%)',
    auroraA: 'rgba(244, 63, 94, 0.24)',
    auroraB: 'rgba(253, 224, 71, 0.18)',
    auroraC: 'rgba(236, 72, 153, 0.22)',
    latticeStroke: '#fbcfe8',
    latticeOpacity: 0.055,
    patternVariant: 'rosette',
    headerBg: 'rgba(36, 9, 27, 0.84)',
    progressGradient: 'linear-gradient(90deg, #fb7185, #fde047, #f472b6)',
    panelBg: 'linear-gradient(145deg, rgba(255, 241, 242, 0.09), rgba(58, 16, 42, 0.45))',
    panelBorder: 'rgba(251, 113, 133, 0.28)',
    cardBg: 'linear-gradient(155deg, rgba(255, 241, 242, 0.08), rgba(48, 12, 34, 0.38))',
    cardBorder: 'rgba(253, 224, 71, 0.22)',
    panelGlow: '0 26px 68px -18px rgba(42, 6, 26, 0.82)',
    particleColors: ['#fb7185', '#fde047', '#f472b6', '#fbcfe8'],
    accentLabel: '#fbcfe8',
    ambientMotif: ['🎁', '🎀', '🌸'],
    showLanterns: false,
    showMoon: true,
  },
  {
    // 4. Enchanted Emerald & Dew Garden (Butterfly Challenge)
    level: 4,
    bgGradient: 'linear-gradient(165deg, #061b1e 0%, #0d3133 52%, #051618 100%)',
    auroraA: 'rgba(16, 185, 129, 0.25)',
    auroraB: 'rgba(244, 114, 182, 0.18)',
    auroraC: 'rgba(56, 189, 248, 0.16)',
    latticeStroke: '#99f6e4',
    latticeOpacity: 0.05,
    patternVariant: 'botanical',
    headerBg: 'rgba(6, 27, 30, 0.84)',
    progressGradient: 'linear-gradient(90deg, #34d399, #f472b6, #38bdf8)',
    panelBg: 'linear-gradient(145deg, rgba(236, 253, 245, 0.08), rgba(10, 44, 46, 0.46))',
    panelBorder: 'rgba(52, 211, 153, 0.28)',
    cardBg: 'linear-gradient(155deg, rgba(236, 253, 245, 0.07), rgba(8, 36, 38, 0.38))',
    cardBorder: 'rgba(153, 246, 228, 0.22)',
    panelGlow: '0 26px 68px -18px rgba(4, 24, 24, 0.82)',
    particleColors: ['#34d399', '#f472b6', '#99f6e4', '#fde68a'],
    accentLabel: '#a7f3d0',
    ambientMotif: ['🦋', '🌿', '🌷'],
    showLanterns: false,
    showMoon: false,
  },
  {
    // 5. Twilight Horizon & Sunset Coral (Balloon World)
    level: 5,
    bgGradient: 'linear-gradient(165deg, #101438 0%, #232052 52%, #2f183d 100%)',
    auroraA: 'rgba(56, 189, 248, 0.24)',
    auroraB: 'rgba(251, 146, 60, 0.20)',
    auroraC: 'rgba(244, 114, 182, 0.20)',
    latticeStroke: '#bae6fd',
    latticeOpacity: 0.045,
    patternVariant: 'celestial',
    headerBg: 'rgba(16, 20, 56, 0.84)',
    progressGradient: 'linear-gradient(90deg, #38bdf8, #fb923c, #f472b6)',
    panelBg: 'linear-gradient(145deg, rgba(240, 249, 255, 0.09), rgba(32, 28, 72, 0.45))',
    panelBorder: 'rgba(125, 211, 252, 0.26)',
    cardBg: 'linear-gradient(155deg, rgba(240, 249, 255, 0.07), rgba(26, 22, 60, 0.38))',
    cardBorder: 'rgba(251, 146, 60, 0.22)',
    panelGlow: '0 26px 68px -18px rgba(12, 14, 48, 0.82)',
    particleColors: ['#38bdf8', '#fb923c', '#f472b6', '#bae6fd'],
    accentLabel: '#bae6fd',
    ambientMotif: ['🎈', '☁️', '🌸'],
    showLanterns: false,
    showMoon: true,
  },
  {
    // 6. Obsidian Celestial Cosmos (Star Collection)
    level: 6,
    bgGradient: 'linear-gradient(165deg, #040814 0%, #0c1733 52%, #050a1a 100%)',
    auroraA: 'rgba(99, 102, 241, 0.24)',
    auroraB: 'rgba(253, 224, 71, 0.18)',
    auroraC: 'rgba(14, 165, 233, 0.18)',
    latticeStroke: '#fde68a',
    latticeOpacity: 0.04,
    patternVariant: 'celestial',
    headerBg: 'rgba(4, 8, 20, 0.86)',
    progressGradient: 'linear-gradient(90deg, #818cf8, #fde047, #38bdf8)',
    panelBg: 'linear-gradient(145deg, rgba(238, 242, 255, 0.08), rgba(11, 22, 52, 0.48))',
    panelBorder: 'rgba(165, 180, 252, 0.26)',
    cardBg: 'linear-gradient(155deg, rgba(238, 242, 255, 0.07), rgba(9, 18, 42, 0.42))',
    cardBorder: 'rgba(253, 224, 71, 0.22)',
    panelGlow: '0 26px 68px -18px rgba(2, 6, 18, 0.88)',
    particleColors: ['#fde047', '#818cf8', '#38bdf8', '#fef08a'],
    accentLabel: '#fef08a',
    ambientMotif: ['⭐', '🌙', '💫'],
    showLanterns: true,
    showMoon: true,
  },
  {
    // 7. Sovereign Burgundy & Burnished Gold (Treasure Chest)
    level: 7,
    bgGradient: 'linear-gradient(165deg, #1d0811 0%, #361020 52%, #16060d 100%)',
    auroraA: 'rgba(245, 158, 11, 0.24)',
    auroraB: 'rgba(225, 29, 72, 0.22)',
    auroraC: 'rgba(251, 191, 36, 0.18)',
    latticeStroke: '#fcd34d',
    latticeOpacity: 0.06,
    patternVariant: 'octagram',
    headerBg: 'rgba(29, 8, 17, 0.84)',
    progressGradient: 'linear-gradient(90deg, #f59e0b, #fb7185, #fde68a)',
    panelBg: 'linear-gradient(145deg, rgba(254, 243, 199, 0.08), rgba(50, 14, 28, 0.48))',
    panelBorder: 'rgba(252, 211, 77, 0.28)',
    cardBg: 'linear-gradient(155deg, rgba(254, 243, 199, 0.07), rgba(40, 10, 22, 0.40))',
    cardBorder: 'rgba(251, 113, 133, 0.22)',
    panelGlow: '0 26px 68px -18px rgba(32, 6, 16, 0.84)',
    particleColors: ['#fcd34d', '#fb7185', '#f59e0b', '#fef3c7'],
    accentLabel: '#fde68a',
    ambientMotif: ['👑', '💎', '✨'],
    showLanterns: true,
    showMoon: false,
  },
  {
    // 8. Warm Candlelight Honey & Cocoa (Birthday Cake)
    level: 8,
    bgGradient: 'linear-gradient(165deg, #1c100a 0%, #301c11 52%, #150b07 100%)',
    auroraA: 'rgba(251, 146, 60, 0.26)',
    auroraB: 'rgba(250, 204, 21, 0.20)',
    auroraC: 'rgba(244, 114, 182, 0.16)',
    latticeStroke: '#fed7aa',
    latticeOpacity: 0.05,
    patternVariant: 'rosette',
    headerBg: 'rgba(28, 16, 10, 0.84)',
    progressGradient: 'linear-gradient(90deg, #fb923c, #facc15, #fb7185)',
    panelBg: 'linear-gradient(145deg, rgba(255, 247, 237, 0.09), rgba(46, 26, 16, 0.46))',
    panelBorder: 'rgba(253, 186, 116, 0.28)',
    cardBg: 'linear-gradient(155deg, rgba(255, 247, 237, 0.08), rgba(38, 22, 13, 0.38))',
    cardBorder: 'rgba(250, 204, 21, 0.22)',
    panelGlow: '0 26px 68px -18px rgba(28, 12, 4, 0.82)',
    particleColors: ['#fb923c', '#facc15', '#fb7185', '#fed7aa'],
    accentLabel: '#fed7aa',
    ambientMotif: ['🕯️', '🎂', '✨'],
    showLanterns: true,
    showMoon: false,
  },
  {
    // 9. Intimate Parchment Indigo & Dusty Rose (Secret Letter)
    level: 9,
    bgGradient: 'linear-gradient(165deg, #111126 0%, #211c3d 52%, #100e21 100%)',
    auroraA: 'rgba(244, 114, 182, 0.22)',
    auroraB: 'rgba(167, 139, 250, 0.22)',
    auroraC: 'rgba(251, 191, 36, 0.14)',
    latticeStroke: '#f5d0fe',
    latticeOpacity: 0.05,
    patternVariant: 'arch',
    headerBg: 'rgba(17, 17, 38, 0.84)',
    progressGradient: 'linear-gradient(90deg, #f472b6, #a78bfa, #fde68a)',
    panelBg: 'linear-gradient(145deg, rgba(250, 245, 255, 0.09), rgba(31, 26, 58, 0.46))',
    panelBorder: 'rgba(244, 114, 182, 0.28)',
    cardBg: 'linear-gradient(155deg, rgba(250, 245, 255, 0.08), rgba(26, 22, 48, 0.40))',
    cardBorder: 'rgba(167, 139, 250, 0.24)',
    panelGlow: '0 26px 68px -18px rgba(14, 12, 34, 0.84)',
    particleColors: ['#f472b6', '#a78bfa', '#fde68a', '#fbcfe8'],
    accentLabel: '#fbcfe8',
    ambientMotif: ['💌', '🤍', '🌙'],
    showLanterns: false,
    showMoon: true,
  },
  {
    // 10. Grand Emerald-Gold Gala & Closing Sanctuary (Finale)
    level: 10,
    bgGradient: 'linear-gradient(165deg, #071920 0%, #102e38 50%, #091720 100%)',
    auroraA: 'rgba(251, 191, 36, 0.25)',
    auroraB: 'rgba(20, 184, 166, 0.24)',
    auroraC: 'rgba(244, 114, 182, 0.22)',
    latticeStroke: '#fde68a',
    latticeOpacity: 0.06,
    patternVariant: 'octagram',
    headerBg: 'rgba(7, 25, 32, 0.85)',
    progressGradient: 'linear-gradient(90deg, #fbbf24, #2dd4bf, #fb7185)',
    panelBg: 'linear-gradient(145deg, rgba(253, 248, 242, 0.09), rgba(14, 42, 52, 0.46))',
    panelBorder: 'rgba(251, 191, 36, 0.30)',
    cardBg: 'linear-gradient(155deg, rgba(253, 248, 242, 0.07), rgba(12, 34, 42, 0.40))',
    cardBorder: 'rgba(45, 212, 191, 0.24)',
    panelGlow: '0 28px 72px -18px rgba(4, 14, 20, 0.86)',
    particleColors: ['#fbbf24', '#2dd4bf', '#fb7185', '#fde68a'],
    accentLabel: '#fde68a',
    ambientMotif: ['🎆', '🌙', '👑'],
    showLanterns: true,
    showMoon: true,
  },
];

export function getLevelTheme(level: number): LevelTheme {
  return LEVEL_THEMES[Math.max(0, Math.min(LEVEL_THEMES.length - 1, level - 1))];
}
