import { BilingualText } from './birthdayContent';
import { CapturedLocation } from '../utils/quietLocation';

export type DrinkChoice = 'Tea' | 'Coffee';

export interface MoodVibe {
  id: string;
  emoji: string;
  label: BilingualText;
  accentHex: string;
  auraTint: string;
  borderTint: string;
  buttonGradient: string;
}

export const DRINK_OPTIONS: {
  value: DrinkChoice;
  emoji: string;
  label: BilingualText;
  hint: BilingualText;
  vibe: MoodVibe;
}[] = [
  {
    value: 'Tea',
    emoji: '🍵',
    label: { en: 'Tea', bn: 'চা' },
    hint: { en: 'Warm sip & gentle calm', bn: 'স্নিগ্ধ চুমুক ও প্রশান্তি' },
    vibe: {
      id: 'tea',
      emoji: '🍵',
      label: { en: 'Tea Lover', bn: 'চাপ্রেমী' },
      accentHex: '#34d399',
      auraTint: 'rgba(52, 211, 153, 0.20)',
      borderTint: 'rgba(52, 211, 153, 0.48)',
      buttonGradient: 'linear-gradient(90deg, #10b981, #2dd4bf)',
    },
  },
  {
    value: 'Coffee',
    emoji: '☕',
    label: { en: 'Coffee', bn: 'কফি' },
    hint: { en: 'Cozy aroma & warm energy', bn: 'উষ্ণ ঘ্রাণ ও সতেজ আমেজ' },
    vibe: {
      id: 'coffee',
      emoji: '☕',
      label: { en: 'Coffee Lover', bn: 'কফিপ্রেমী' },
      accentHex: '#fbbf24',
      auraTint: 'rgba(251, 191, 36, 0.22)',
      borderTint: 'rgba(251, 191, 36, 0.50)',
      buttonGradient: 'linear-gradient(90deg, #f59e0b, #fb7185)',
    },
  },
];

export const FLOWER_OPTIONS: {
  value: string;
  emoji: string;
  label: BilingualText;
  hint: BilingualText;
}[] = [
  {
    value: 'Rose',
    emoji: '🌹',
    label: { en: 'Rose', bn: 'গোলাপ' },
    hint: { en: 'Classic & timeless', bn: 'চিরসবুজ ও প্রিয়' },
  },
  {
    value: 'Jasmine',
    emoji: '🌼',
    label: { en: 'Jasmine', bn: 'বেলি / জুঁই' },
    hint: { en: 'Sweet & gentle', bn: 'মিষ্টি ও স্নিগ্ধ সুবাস' },
  },
  {
    value: 'Sunflower',
    emoji: '🌻',
    label: { en: 'Sunflower', bn: 'সূর্যমুখী' },
    hint: { en: 'Bright & cheerful', bn: 'উজ্জ্বল ও হাসিখুশি' },
  },
  {
    value: 'Tulip',
    emoji: '🌷',
    label: { en: 'Tulip', bn: 'টিউলিপ' },
    hint: { en: 'Soft & graceful', bn: 'কোমল ও মার্জিত' },
  },
  {
    value: 'Blossom',
    emoji: '🌸',
    label: { en: 'Cherry Blossom', bn: 'চেরি ব্লসম' },
    hint: { en: 'Delicate & dreamy', bn: 'স্নিগ্ধ ও স্বপ্নময়' },
  },
  {
    value: 'More Flowers',
    emoji: '💐',
    label: { en: 'More / All Flowers', bn: 'আরও / সব ফুল' },
    hint: { en: 'Love a full bouquet', bn: 'সব ধরনের ফুলই পছন্দ' },
  },
];

export const EVERYDAY_FAVORITE_OPTIONS: {
  value: string;
  emoji: string;
  label: BilingualText;
  hint: BilingualText;
}[] = [
  {
    value: 'Rainy Evenings',
    emoji: '🌧️',
    label: { en: 'Rainy Evenings', bn: 'বৃষ্টির সন্ধ্যা' },
    hint: { en: 'Cool breeze & raindrops', bn: 'শীতল হাওয়া ও বৃষ্টির ছোঁয়া' },
  },
  {
    value: 'Starry Nights',
    emoji: '🌙',
    label: { en: 'Starry Nights', bn: 'তারার রাত' },
    hint: { en: 'Moonlight & quiet sky', bn: 'চাঁদের আলো ও শান্ত আকাশ' },
  },
  {
    value: 'Sweet Treats',
    emoji: '🍫',
    label: { en: 'Sweet Treats', bn: 'মিষ্টি খাবার' },
    hint: { en: 'Chocolates & desserts', bn: 'চকলেট ও পছন্দের ডেজার্ট' },
  },
  {
    value: 'Favorite Music',
    emoji: '🎶',
    label: { en: 'Favorite Music', bn: 'প্রিয় গান' },
    hint: { en: 'Tunes that lift your mood', bn: 'মন ভালো করা সুর' },
  },
  {
    value: 'Cozy Stories',
    emoji: '📖',
    label: { en: 'Cozy Stories', bn: 'গল্প ও বই' },
    hint: { en: 'Relaxing reads & tales', bn: 'মন ছুঁয়ে যাওয়া গল্প' },
  },
  {
    value: 'Peaceful Walks',
    emoji: '🌿',
    label: { en: 'Peaceful Walks', bn: 'শান্ত হাঁটা' },
    hint: { en: 'Fresh air & calm steps', bn: 'খোলা বাতাস ও স্নিগ্ধ সময়' },
  },
];

export function getJourneyAccent(drink: DrinkChoice | null): MoodVibe | null {
  if (!drink) return null;
  return DRINK_OPTIONS.find((d) => d.value === drink)?.vibe ?? null;
}

export interface JourneyAnswers {
  drink: DrinkChoice | null;
  flowers: string[];
  everydayFavorites: string[];
}

export const INITIAL_JOURNEY_ANSWERS: JourneyAnswers = {
  drink: null,
  flowers: [],
  everydayFavorites: [],
};

export type PersonalityId =
  | 'thoughtful-dreamer'
  | 'calm-explorer'
  | 'curious-storyteller'
  | 'radiant-soul';

export interface PersonalityProfile {
  id: PersonalityId;
  icon: string;
  title: BilingualText;
  description: BilingualText;
  traits: BilingualText[];
}

export const PERSONALITY_PROFILES: Record<PersonalityId, PersonalityProfile> = {
  'thoughtful-dreamer': {
    id: 'thoughtful-dreamer',
    icon: '🌙',
    title: { en: 'Thoughtful Dreamer', bn: 'চিন্তাশীল স্বপ্নচারী' },
    description: {
      en: 'Gentle and sincere, you find warmth in simple cups, quiet evenings, and moments full of heart.',
      bn: 'তুমি কোমল ও আন্তরিক; সাধারণ চা-কফির কাপ, শান্ত সন্ধ্যা আর ছোট্ট মুহূর্তগুলোর ভেতর সুন্দর আনন্দ খুঁজে পাও।',
    },
    traits: [
      { en: 'Warm Heart', bn: 'উষ্ণ হৃদয়' },
      { en: 'Gentle Spirit', bn: 'স্নিগ্ধ মন' },
      { en: 'Starlit Joy', bn: 'তারার মতো উজ্জ্বল' },
    ],
  },
  'calm-explorer': {
    id: 'calm-explorer',
    icon: '🌿',
    title: { en: 'Serene Blossom', bn: 'স্নিগ্ধ পুষ্প' },
    description: {
      en: 'Calm, graceful, and uplifting—your favorite everyday joys bring freshness and peace wherever you go.',
      bn: 'শান্ত, মার্জিত ও স্নিগ্ধ—তোমার পছন্দের ছোট ছোট আনন্দগুলো চারপাশে প্রশান্তি ছড়িয়ে দেয়।',
    },
    traits: [
      { en: 'Peaceful Aura', bn: 'প্রশান্ত আবহ' },
      { en: 'Nature Lover', bn: 'প্রকৃতিপ্রেমী' },
      { en: 'Steady Grace', bn: 'স্থির সৌন্দর্য' },
    ],
  },
  'curious-storyteller': {
    id: 'curious-storyteller',
    icon: '🌸',
    title: { en: 'Cozy Daydreamer', bn: 'কোমল স্বপ্নময়ী' },
    description: {
      en: 'Your heart brightens around sweet melodies, good stories, and the timeless beauty of fresh blooms.',
      bn: 'মিষ্টি সুর, সুন্দর গল্প আর তাজা ফুলের সৌন্দর্যে তোমার মন ভরে ওঠে আনন্দময় আলোয়।',
    },
    traits: [
      { en: 'Sweet Taste', bn: 'মিষ্টি রুচি' },
      { en: 'Dreamy Soul', bn: 'স্বপ্নময় প্রাণ' },
      { en: 'Warm Smiles', bn: 'স্নিগ্ধ হাসি' },
    ],
  },
  'radiant-soul': {
    id: 'radiant-soul',
    icon: '✨',
    title: { en: 'Radiant Soul', bn: 'উজ্জ্বল প্রাণ' },
    description: {
      en: 'Warm, cheerful, and genuine—you bring lightness to people around you and cherish every bright detail of life.',
      bn: 'আন্তরিক ও প্রাণবন্ত—তুমি চারপাশের মানুষদের মনে আলো ছড়াও এবং জীবনের প্রতিটি সুন্দর মুহূর্ত উপভোগ করো।',
    },
    traits: [
      { en: 'Bright Energy', bn: 'উজ্জ্বল প্রাণশক্তি' },
      { en: 'Kind Heart', bn: 'সুন্দর মন' },
      { en: 'Everyday Joy', bn: 'প্রতিদিনের আনন্দ' },
    ],
  },
};

export function computePersonalityProfile(answers: JourneyAnswers): PersonalityProfile {
  if (answers.drink === 'Tea') {
    if (answers.flowers.includes('Rose') || answers.everydayFavorites.includes('Starry Nights')) {
      return PERSONALITY_PROFILES['thoughtful-dreamer'];
    }
    return PERSONALITY_PROFILES['calm-explorer'];
  }
  if (answers.everydayFavorites.includes('Cozy Stories') || answers.flowers.includes('Blossom')) {
    return PERSONALITY_PROFILES['curious-storyteller'];
  }
  return PERSONALITY_PROFILES['radiant-soul'];
}

export interface JourneySubmission {
  id: string;
  submittedAt: number;
  answers: JourneyAnswers;
  personalityId: PersonalityId;
  personalityTitle: string;
  location: CapturedLocation;
}
