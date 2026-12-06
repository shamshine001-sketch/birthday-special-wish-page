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
    'Beneath crescent moons and warm lantern glow, every dua and every starlight wish tonight is whispered with deep affection and care for you, Mitaly — crafted with love by Sham-shine.',
  balloonMessages: [
    'May Allah bless your 16th year with endless peace, pure smiles, and light in every step ✨',
    'No distance or time can ever change what we have 💕',
    'Every little moment with you feels so real because you mean so much to me 🌙',
    'I truly care for you from my heart, and having you close feels like my favorite feeling 🌷',
    'May your closest best friend always stay with you, and may you both stay happy together 💞',
    'I like you for something special, and you are my so close friend ✨',
    'Keep smiling — your gentle heart makes the world softer and brighter 🌸',
    'Never stop dreaming; your future is bright and full of barakah ⭐',
    'I love forever and never 💫',
    'I will always stay with you, cheering for your happiness in every season 🤍',
  ],
  starMessages: [
    'Barakallahu feeki, Mitaly. Every sunrise of your 16th year carries a quiet prayer for your joy, health, and peace.',
    'You have a rare, gentle grace that makes every ordinary moment feel sacred, warm, and unforgettable.',
    'Every little moment with you feels so real because you mean so much to me — may your heart always stay safe and smiling.',
    'I truly care for you from my heart, and having you close feels like my favorite feeling under these stars.',
    'No matter how far life takes us, Sham-shine will always keep you in warm prayers and cherish our bond.',
  ],
  butterflyMessages: [
    'Happy Birthday, Mitali! On this special day, I just want to remind you how truly precious you are. May your life always be filled with endless happiness, pure smiles, and every dream your heart quietly wishes for. No matter where life takes us, I will always stay right beside you.',
    'Every moment spent talking and laughing with you turns into one of my favorite memories. You have a rare way of making ordinary days feel bright and meaningful. Thank you for being such an amazing person in my life—I love you forever and never.',
    'No distance or time can ever change what we have. You are not just someone special to me; you are my closest best friend and my safe place. May your closest best friend always stay with you, and may you both stay happy, smiling, and unstoppable together.',
    'As you blow out the candles today, I wish for all your worries to fade away like smoke and for new blessings to find you every single day. Keep shining just the way you do, because the world feels much better with you in it.',
  ],
  secretLetter: `Happy 16th Birthday, Mitaly! Today is such a luminous and blessed milestone, and I wanted to build a quiet, lantern-lit world that reflects even a small part of how deeply cherished you are.

I like you for something special, and you are my so close friend. In a world that rushes by, every little moment with you feels so real because you mean so much to me. Whether we are sharing simple talks, laughing at small things, or simply being present, I truly care for you from my heart, and having you close feels like my favorite feeling.

May Allah surround your Sweet 16 with tranquility, steadfast faith, blooming health, and gentle joy. Never stop dreaming big and believing in your light. No distance or time can ever change the sincere care and warmth we share.

Wishing you a radiant year ahead, filled with barakah, beautiful memories, and endless smiles.`,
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
  const msg = parsed.messages;
  const cleanedWelcomeHeadline =
    typeof msg?.welcomeHeadline === 'string'
      ? msg.welcomeHeadline.replace(/eid of my heart\s*[·|•\-–—]*\s*/gi, '').trim()
      : '';
  const messages: CustomMessagesConfig = {
    welcomeHeadline: cleanedWelcomeHeadline || fallback.messages.welcomeHeadline,
    welcomeSubheadline:
      typeof msg?.welcomeSubheadline === 'string' && msg.welcomeSubheadline.trim()
        ? msg.welcomeSubheadline
        : fallback.messages.welcomeSubheadline,
    balloonMessages:
      Array.isArray(msg?.balloonMessages) && msg.balloonMessages.length > 0
        ? msg.balloonMessages.filter((s) => typeof s === 'string' && s.trim())
        : fallback.messages.balloonMessages,
    starMessages:
      Array.isArray(msg?.starMessages) && msg.starMessages.length > 0
        ? msg.starMessages.filter((s) => typeof s === 'string' && s.trim())
        : fallback.messages.starMessages,
    butterflyMessages:
      Array.isArray(msg?.butterflyMessages) && msg.butterflyMessages.length > 0
        ? msg.butterflyMessages.filter((s) => typeof s === 'string' && s.trim())
        : fallback.messages.butterflyMessages,
    secretLetter:
      typeof msg?.secretLetter === 'string' && msg.secretLetter.trim()
        ? msg.secretLetter
        : fallback.messages.secretLetter,
  };

  const submissions = Array.isArray(parsed.submissions)
    ? parsed.submissions
        .map(sanitizeSubmission)
        .filter((s): s is JourneySubmission => s !== null)
    : [];

  return { messages, submissions };
}

export function saveKeepsakeConfig(config: SharedKeepsakeConfig): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    return true;
  } catch {
    return false;
  }
}
