import { ACHIEVEMENT_BADGES, Lang } from '../data/birthdayContent';
import {
  DrinkChoice,
  EVERYDAY_FAVORITE_OPTIONS,
  FLOWER_OPTIONS,
  INITIAL_JOURNEY_ANSWERS,
  JourneyAnswers,
} from '../data/personalJourneyData';
import { NASHEED_PLAYLIST } from './soundEngine';

export interface SavedAdventureProgress {
  currentLevel: number;
  highestLevel: number;
  unlockedBadges: string[];
  journeyAnswers: JourneyAnswers;
  isJourneySubmitted: boolean;
  lang: Lang;
  sfxOn: boolean;
  volume: number;
  trackIndex: number;
}

const PROGRESS_STORAGE_KEY = 'mitali_adventure_progress_v2';

const VALID_BADGE_IDS = new Set(ACHIEVEMENT_BADGES.map((b) => b.id));
const VALID_FLOWERS = new Set(FLOWER_OPTIONS.map((f) => f.value));
const VALID_FAVORITES = new Set(EVERYDAY_FAVORITE_OPTIONS.map((f) => f.value));

export const DEFAULT_ADVENTURE_PROGRESS: SavedAdventureProgress = {
  currentLevel: 1,
  highestLevel: 1,
  unlockedBadges: ['welcome'],
  journeyAnswers: { ...INITIAL_JOURNEY_ANSWERS },
  isJourneySubmitted: false,
  lang: 'en',
  sfxOn: true,
  volume: 0.75,
  trackIndex: 0,
};

export function loadAdventureProgress(): SavedAdventureProgress {
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_ADVENTURE_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<SavedAdventureProgress>;

    const currentLevel =
      typeof parsed.currentLevel === 'number' && Number.isFinite(parsed.currentLevel)
        ? Math.max(1, Math.min(10, Math.round(parsed.currentLevel)))
        : 1;

    const highestLevelRaw =
      typeof parsed.highestLevel === 'number' && Number.isFinite(parsed.highestLevel)
        ? Math.max(1, Math.min(10, Math.round(parsed.highestLevel)))
        : 1;
    const highestLevel = Math.max(currentLevel, highestLevelRaw);

    const unlockedBadges = Array.isArray(parsed.unlockedBadges)
      ? Array.from(
          new Set([
            'welcome',
            ...parsed.unlockedBadges.filter(
              (id): id is string => typeof id === 'string' && VALID_BADGE_IDS.has(id)
            ),
          ])
        )
      : ['welcome'];

    const rawAnswers = (parsed.journeyAnswers ?? {}) as Partial<JourneyAnswers>;
    const drink: DrinkChoice | null =
      rawAnswers.drink === 'Tea' || rawAnswers.drink === 'Coffee' ? rawAnswers.drink : null;

    const flowers = Array.isArray(rawAnswers.flowers)
      ? rawAnswers.flowers.filter((f): f is string => typeof f === 'string' && VALID_FLOWERS.has(f))
      : [];

    const everydayFavorites = Array.isArray(rawAnswers.everydayFavorites)
      ? rawAnswers.everydayFavorites.filter(
          (f): f is string => typeof f === 'string' && VALID_FAVORITES.has(f)
        )
      : [];

    const volume =
      typeof parsed.volume === 'number' && Number.isFinite(parsed.volume)
        ? Math.max(0, Math.min(1, parsed.volume))
        : 0.75;

    const trackIndex =
      typeof parsed.trackIndex === 'number' && Number.isFinite(parsed.trackIndex)
        ? Math.max(0, Math.min(NASHEED_PLAYLIST.length - 1, Math.round(parsed.trackIndex)))
        : 0;

    return {
      currentLevel,
      highestLevel,
      unlockedBadges,
      journeyAnswers: {
        drink,
        flowers,
        everydayFavorites,
      },
      isJourneySubmitted: Boolean(parsed.isJourneySubmitted),
      lang: parsed.lang === 'bn' ? 'bn' : 'en',
      sfxOn: typeof parsed.sfxOn === 'boolean' ? parsed.sfxOn : true,
      volume,
      trackIndex,
    };
  } catch {
    return { ...DEFAULT_ADVENTURE_PROGRESS };
  }
}

export function saveAdventureProgress(progress: SavedAdventureProgress): void {
  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function clearAdventureProgress(): void {
  try {
    window.localStorage.removeItem(PROGRESS_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
