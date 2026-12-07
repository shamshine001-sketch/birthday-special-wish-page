import {
  DrinkChoice,
  EVERYDAY_FAVORITE_OPTIONS,
  FLOWER_OPTIONS,
  INITIAL_JOURNEY_ANSWERS,
  JourneyAnswers,
  JourneySubmission,
  PersonalityId,
} from '../data/personalJourneyData';
import { CapturedLocation } from './quietLocation';

export interface CustomMessagesConfig {
  welcomeHeadline: string;
  welcomeSubheadline: string;
  balloonMessages: string[];
  starMessages: string[];
  butterflyMessages: string[];
  secretLetter: string;
}

export interface SharedKeepsakeConfig {
  messages: CustomMessagesConfig;
  submissions: JourneySubmission[];
}

const STORAGE_KEY = 'mitaly_islamic_romantic_keepsake_v1';

export const DEFAULT_CUSTOM_MESSAGES: CustomMessagesConfig = {
  welcomeHeadline: 'Happy 16th Birthday, Mitaly',
  welcomeSubheadline:
    'Ten enchanting chapters, glowing lanterns, and thoughtful surprises await you tonight. Turn on a calming nasheed, pick your favorite cup below, and step into a Sweet 16 journey crafted with care by Sham-shine.',
  balloonMessages: [
    'Floating high like pastel clouds—may your heart stay light and carefree 💕',
    'May soft laughter greet you in the middle of ordinary afternoons ✨',
    'Every petal in this sky celebrates how gentle and thoughtful you are 🌸',
    'You deserve kindness that feels effortless, warm, and completely genuine 💫',
    'Let every sunrise bring quiet confidence in the person you are becoming 🌙',
    'May patience and sweet ease guide every exam, goal, and dream ahead ⭐',
    'Warm tea, golden sunsets, and calm evenings—may you enjoy them all ☕',
    'Wherever the breeze carries you at 16, may grace go right beside you 🌷',
    'A faithful friend is always praying quietly for your peace and safety 🤍',
    'May shared smiles and honest trust keep our bond warm through every season 💞',
  ],
  starMessages: [
    'As the dawn star greets a quiet sky, may every morning of your 16th year wake you with gentle hope and grateful peace.',
    'Even on cloudy nights, stars never stop shining—trust your quiet strength whenever you chase a bold new dream.',
    'Among millions of constellations, some souls feel unmistakably familiar—thank you for bringing warmth and honesty into my sky, Mitaly.',
    'May unexpected discoveries, inspiring books, and joyful places keep your eyes bright with curiosity all year long.',
    'Under this midnight canopy, Sham-shine leaves one steady wish: may tranquility and sincere affection always stay beside you.',
  ],
  butterflyMessages: [
    'Happy Birthday, Mitaly! Today is a gentle reminder of how wonderfully rare your heart is. May your sixteenth year blossom with unhurried mornings, peaceful thoughts, and every honest wish you quietly carry.',
    'Simple talks and spontaneous laughs with you stay tucked in memory like pressed petals inside a favorite book. Thank you for turning everyday conversations into moments I always look forward to.',
    'There is a rare peace in knowing someone sees your true self and stands beside you with patience and respect. You hold a deeply trusted place in my life—a loyal friendship built on sincerity that never fades.',
    'As you blow out the candles today, may every hidden worry drift away effortlessly while fresh ease, bright confidence, and warm blessings gather around your next chapter.',
  ],
  secretLetter: `Happy 16th Birthday! Standing at the threshold of sixteen is such a bright, once-in-a-lifetime milestone, and I wanted to craft a quiet, glowing keepsake that mirrors a small fraction of how remarkable you are.

There is an effortless sincerity in the way you speak, listen, and care—something so genuine that ordinary days naturally brighten whenever you are part of them. Whether we are trading small jokes, talking about everyday things, or simply sharing a peaceful silence, your presence carries a warmth I deeply treasure.

As this new chapter unfolds, please keep trusting your quiet courage and tender heart. You leave a trace of kindness everywhere you go, making people feel heard and appreciated without even trying. Keep growing at your own graceful pace, knowing you hold a truly irreplaceable place of affection and loyalty.

May Allah wrap your sixteenth year in tranquil faith, vibrant health, proud achievements, and mornings full of barakah. Enjoy every glowing heartbeat of your Sweet 16!`,
};

export function loadKeepsakeConfig(): SharedKeepsakeConfig {
  const fallback: SharedKeepsakeConfig = {
    messages: { ...DEFAULT_CUSTOM_MESSAGES },
    submissions: [],
  };

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<SharedKeepsakeConfig>;
    return sanitizeConfig(parsed, fallback);
  } catch {
    return fallback;
  }
}

const VALID_FLOWERS = new Set(FLOWER_OPTIONS.map((f) => f.value));
const VALID_FAVORITES = new Set(EVERYDAY_FAVORITE_OPTIONS.map((f) => f.value));
const VALID_PERSONALITIES: PersonalityId[] = [
  'thoughtful-dreamer',
  'calm-explorer',
  'curious-storyteller',
  'radiant-soul',
];

function sanitizeSubmission(raw: unknown): JourneySubmission | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Partial<JourneySubmission>;
  if (typeof r.id !== 'string' || !r.id) return null;
  const a = (r.answers ?? {}) as Partial<JourneyAnswers>;

  const drink: DrinkChoice | null =
    a.drink === 'Tea' || a.drink === 'Coffee' ? a.drink : null;

  const flowers = Array.isArray(a.flowers)
    ? a.flowers.filter((v): v is string => typeof v === 'string' && VALID_FLOWERS.has(v))
    : [];

  const everydayFavorites = Array.isArray(a.everydayFavorites)
    ? a.everydayFavorites.filter(
        (v): v is string => typeof v === 'string' && VALID_FAVORITES.has(v)
      )
    : [];

  const locRaw = (r.location ?? {}) as Partial<CapturedLocation>;
  const location: CapturedLocation =
    locRaw.status === 'captured' &&
    typeof locRaw.latitude === 'number' &&
    Number.isFinite(locRaw.latitude) &&
    typeof locRaw.longitude === 'number' &&
    Number.isFinite(locRaw.longitude)
      ? {
          status: 'captured',
          latitude: locRaw.latitude,
          longitude: locRaw.longitude,
          accuracyMeters:
            typeof locRaw.accuracyMeters === 'number' && Number.isFinite(locRaw.accuracyMeters)
              ? locRaw.accuracyMeters
              : undefined,
          capturedAt:
            typeof locRaw.capturedAt === 'number' && Number.isFinite(locRaw.capturedAt)
              ? locRaw.capturedAt
              : undefined,
        }
      : {
          status: locRaw.status === 'declined' ? 'declined' : 'unavailable',
        };

  return {
    id: r.id,
    submittedAt:
      typeof r.submittedAt === 'number' && Number.isFinite(r.submittedAt)
        ? r.submittedAt
        : Date.now(),
    answers: {
      ...INITIAL_JOURNEY_ANSWERS,
      drink,
      flowers,
      everydayFavorites,
    },
    personalityId: VALID_PERSONALITIES.includes(r.personalityId as PersonalityId)
      ? (r.personalityId as PersonalityId)
      : 'thoughtful-dreamer',
    personalityTitle:
      typeof r.personalityTitle === 'string' && r.personalityTitle.trim()
        ? r.personalityTitle.slice(0, 120)
        : 'Thoughtful Dreamer',
    location,
  };
}

function sanitizeConfig(
  parsed: Partial<SharedKeepsakeConfig>,
  fallback: SharedKeepsakeConfig
): SharedKeepsakeConfig {
  const submissions = Array.isArray(parsed.submissions)
    ? parsed.submissions
        .map(sanitizeSubmission)
        .filter((s): s is JourneySubmission => s !== null)
    : [];

  return {
    messages: { ...fallback.messages },
    submissions,
  };
}

export function saveKeepsakeConfig(config: SharedKeepsakeConfig): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    return true;
  } catch {
    return false;
  }
}
