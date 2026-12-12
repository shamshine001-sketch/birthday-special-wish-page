import familyHearthImg from '../assets/images/emblem_family_hearth_1796561245555.jpg';
import closeFriendshipImg from '../assets/images/emblem_close_friendship_1796561245763.jpg';
import floralLifestyleImg from '../assets/images/emblem_floral_lifestyle_1796561245638.jpg';
import starryFutureImg from '../assets/images/emblem_starry_future_1796561246261.jpg';
import birthdayJoyImg from '../assets/images/emblem_birthday_joy_1796561247239.jpg';
import { Lang } from './birthdayContent';

export type ClosingEmblemId =
  | 'family'
  | 'friendship'
  | 'lifestyle'
  | 'future'
  | 'happiness';

/**
 * ============================================================================
 * PERMANENT STATIC PHOTOS FOR THE 5 CLOSING LETTER EMBLEMS
 * ============================================================================
 * Replace any placeholder value below with your own permanent direct image URL
 * (for example: 'https://i.ibb.co/your-image-id/photo.jpg').
 * Each photo stays permanently visible right above its matching emblem card.
 */
export const CLOSING_EMBLEM_PHOTOS: Record<ClosingEmblemId, string> = {
  // Card 1 (Family) — Replace with your permanent Family photo direct URL:
  family: familyHearthImg,
  // Card 2 (Close Friendship) — Replace with your permanent Close Friendship photo direct URL:
  friendship: closeFriendshipImg,
  // Card 3 (Lifestyle) — Replace with your permanent Lifestyle photo direct URL:
  lifestyle: floralLifestyleImg,
  // Card 4 (Future) — Replace with your permanent Future photo direct URL:
  future: starryFutureImg,
  // Card 5 (Happiness & Special Moments) — Replace with your permanent Birthday Joy photo direct URL:
  happiness: birthdayJoyImg,
};

export interface ClosingEmblemTheme {
  accentHex: string;
  borderIdle: string;
  borderActive: string;
  glowShadow: string;
  cardBg: string;
  badgeBg: string;
  readerBg: string;
  titleColorClass: string;
  subtitleColorClass: string;
  buttonGradient: string;
}

export interface ClosingLetterEmblem {
  id: ClosingEmblemId;
  orderLabel: string;
  title: Record<Lang, string>;
  tagline: Record<Lang, string>;
  photoUrl: string;
  photoAlt: Record<Lang, string>;
  isDefaultHappinessCrop?: boolean;
  salutation: Record<Lang, string>;
  paragraphs: Record<Lang, string[]>;
  closingBlessing: Record<Lang, string>;
  signature: Record<Lang, string>;
  theme: ClosingEmblemTheme;
}

export const DEFAULT_HAPPINESS_ASSET = birthdayJoyImg;

export const CLOSING_LETTER_EMBLEMS: ClosingLetterEmblem[] = [
  {
    id: 'family',
    orderLabel: '01',
    title: {
      en: 'Family',
      bn: 'পরিবার ও ঘরের উষ্ণতা',
    },
    tagline: {
      en: 'Warmth, Love & Peace',
      bn: 'ভালোবাসা, শান্তি ও আশ্রয়',
    },
    photoUrl: CLOSING_EMBLEM_PHOTOS.family,
    photoAlt: {
      en: 'Warm cozy family home glowing with golden candlelight and soft flowers',
      bn: 'উষ্ণ সোনালি আলো ও ফুলে সাজানো শান্তির পারিবারিক ঘর',
    },
    salutation: {
      en: 'For Your Dearest Family & Home,',
      bn: 'তোমার প্রিয় পরিবার ও শান্তির ঘরের জন্য,',
    },
    paragraphs: {
      en: [
        'As you turn sixteen, my warmest prayer begins right where your roots live—with your family and the home that shaped your gentle heart. Nothing in this world is as comforting as knowing you have people who cherish your smile, worry softly when you are quiet, and stand beside you through every season of life.',
        'I want to send quiet gratitude to the ones who raised such a remarkably kind, thoughtful, and graceful soul. It takes genuine love, patience, and good values to nurture someone with a heart as pure as yours, and that goodness shines through in the way you speak and care for others.',
        'May your home always remain a sanctuary of genuine laughter around the table, soft evenings filled with peace, and unbreakable protection from every hardship. Wherever life takes you as you grow, may your family’s unconditional love always wrap around you like the warmest light.',
      ],
      bn: [
        'ষোলো বছরে পা রাখার এই সুন্দর মুহূর্তে আমার প্রথম ও সবচেয়ে আন্তরিক প্রার্থনা তোমার পরিবার ও প্রিয় ঘরটিকে ঘিরে—যেখানে তোমার কোমল মনটি গড়ে উঠেছে। জীবনে এমন মানুষ থাকা, যারা নিঃস্বার্থভাবে তোমার হাসি ভালোবাসে এবং প্রতিটি ঋতুতে তোমার পাশে থাকে, এর চেয়ে বড় শান্তি আর কিছু নেই।',
        'যারা এত মায়াবী, ভদ্র ও সুন্দর মনের একজন মানুষকে বড় করেছেন, তাঁদের প্রতিও রইল গভীর শ্রদ্ধা ও কৃতজ্ঞতা। তোমার কথাবার্তায় ও যত্নে যে উষ্ণতা প্রকাশ পায়, তা কেবল ভালোবাসা আর সুন্দর পারিবারিক মূল্যবোধ থেকেই জন্ম নিতে পারে।',
        'দোয়া করি, তোমাদের ঘর সবসময় ভরে থাকুক নির্মল হাসি, নিরাপদ প্রশান্তি আর অফুরন্ত ভালোবাসায়। জীবনের পথে তুমি যতই এগিয়ে যাও না কেন, পরিবারের নিঃশর্ত ভালোবাসা যেন সবসময় তোমাকে মমতার চাদরে আগলে রাখে।',
      ],
    },
    closingBlessing: {
      en: 'May peace, protection, and warm togetherness never leave your doorstep.',
      bn: 'তোমাদের ঘরের আঙিনায় শান্তি, নিরাপত্তা আর মায়ার বন্ধন চিরস্থায়ী হোক।',
    },
    signature: {
      en: 'With heartfelt respect & blessings',
      bn: 'আন্তরিক শ্রদ্ধা ও শুভকামনায়',
    },
    theme: {
      accentHex: '#f59e0b',
      borderIdle: 'rgba(245, 158, 11, 0.28)',
      borderActive: 'rgba(251, 191, 36, 0.9)',
      glowShadow: '0 18px 42px -12px rgba(245, 158, 11, 0.45)',
      cardBg:
        'linear-gradient(160deg, rgba(120, 53, 15, 0.34), rgba(69, 26, 3, 0.48))',
      badgeBg:
        'linear-gradient(135deg, rgba(251, 191, 36, 0.28), rgba(217, 119, 6, 0.42))',
      readerBg:
        'linear-gradient(155deg, rgba(120, 53, 15, 0.28), rgba(28, 25, 23, 0.65))',
      titleColorClass: 'text-amber-100',
      subtitleColorClass: 'text-amber-300/90',
      buttonGradient: 'linear-gradient(135deg, #f59e0b, #d97706)',
    },
  },
  {
    id: 'friendship',
    orderLabel: '02',
    title: {
      en: 'Close Friendship',
      bn: 'অটুট কাছের বন্ধুত্ব',
    },
    tagline: {
      en: 'Rare, Loyal & Deeply Cherished',
      bn: 'বিরল, বিশ্বস্ত ও হৃদয়ের ভীষণ কাছের',
    },
    photoUrl: CLOSING_EMBLEM_PHOTOS.friendship,
    photoAlt: {
      en: 'Soft blush roses and glowing fairy lights symbolizing a cherished close bond',
      bn: 'হৃদয়ের কাছের বন্ধন ও মমতার প্রতীক কোমল গোলাপ ও উষ্ণ আলো',
    },
    salutation: {
      en: 'To Someone Truly Rare in My Life,',
      bn: 'আমার জীবনের ভীষণ বিশেষ মানুষটির প্রতি,',
    },
    paragraphs: {
      en: [
        'Finding someone you can truly trust—someone whose presence feels gentle, comforting, and effortlessly real—is one of the rarest gifts in life. Having you in my world is something I never take lightly, because even ordinary conversations and quiet pauses with you carry a warmth that stays in the heart long after.',
        'There is something genuinely special about our bond that words can barely summarize. It lives in the care behind simple check-ins, the ease of sharing small thoughts without fear, and the silent reassurance that someone truly values you just as you are. Caring about your happiness feels as natural as breathing.',
        'No matter how seasons shift or how far our paths stretch over the coming years, please remember this promise: this close friendship will always hold a sacred, devoted place in my heart—built on loyalty, respect, tender care, and a bond that time can never fade.',
      ],
      bn: [
        'জীবনে এমন একজন মানুষকে খুঁজে পাওয়া, যার উপস্থিতি মনকে শান্ত করে, ভরসা দেয় এবং সবকিছুকে একদম খাঁটি করে তোলে—তা পৃথিবীর সবচেয়ে বিরল উপহারগুলোর একটি। আমার জীবনে তোমার থাকা আমার কাছে ভীষণ মূল্যবান; তোমার সাথে সাধারণ কথা বলা বা নীরব মুহূর্তগুলোও মনের ভেতর গভীর মমতা রেখে যায়।',
        'আমাদের এই বিশেষ বন্ধনের মাঝে এমন এক সুন্দর অনুভূতি আছে যা শুধু শব্দে প্রকাশ করা কঠিন। ছোট ছোট খোঁজখবর নেওয়া, দ্বিধাহীনভাবে মনের কথা বলা আর নিঃশব্দে একে অপরের পাশে থাকার যে আশ্বাস—তার প্রতিটি মুহূর্তে তোমার জন্য গভীর যত্ন ও ভালোবাসা লুকিয়ে আছে।',
        'সময় যতই বদলাক আর জীবনের পথ যতই দূরে যাক না কেন, একটি কথা মনে রেখো—আমাদের এই কাছের বন্ধুত্ব সবসময় আমার হৃদয়ের সবচেয়ে বিশেষ ও বিশ্বস্ত জায়গায় থাকবে, যেখানে শুধুই শ্রদ্ধা, মায়া, অটুট আনুগত্য আর চিরন্তন যত্ন বেঁচে থাকবে।',
      ],
    },
    closingBlessing: {
      en: 'Always loyal, always caring, and always cheering softly in your corner.',
      bn: 'সবসময় বিশ্বস্ত, সবসময় যত্নশীল, আর চিরকাল তোমার পাশে থাকা এক আপনজন।',
    },
    signature: {
      en: 'Held close in the heart always',
      bn: 'হৃদয়ের সবচেয়ে কাছের জায়গা থেকে',
    },
    theme: {
      accentHex: '#fb7185',
      borderIdle: 'rgba(251, 113, 133, 0.3)',
      borderActive: 'rgba(253, 164, 175, 0.92)',
      glowShadow: '0 18px 42px -12px rgba(244, 63, 94, 0.48)',
      cardBg:
        'linear-gradient(160deg, rgba(136, 19, 55, 0.35), rgba(76, 5, 25, 0.48))',
      badgeBg:
        'linear-gradient(135deg, rgba(251, 113, 133, 0.28), rgba(225, 29, 72, 0.42))',
      readerBg:
        'linear-gradient(155deg, rgba(136, 19, 55, 0.28), rgba(31, 16, 28, 0.68))',
      titleColorClass: 'text-rose-100',
      subtitleColorClass: 'text-rose-300/90',
      buttonGradient: 'linear-gradient(135deg, #f43f5e, #ec4899)',
    },
  },
  {
    id: 'lifestyle',
    orderLabel: '03',
    title: {
      en: 'Lifestyle',
      bn: 'সুন্দর ও স্নিগ্ধ জীবনধারা',
    },
    tagline: {
      en: 'Calm Mornings & Daily Joys',
      bn: 'শান্ত সকাল ও প্রতিদিনের ছোট আনন্দ',
    },
    photoUrl: CLOSING_EMBLEM_PHOTOS.lifestyle,
    photoAlt: {
      en: 'Peaceful botanical tea cup, blooming flowers, and soft morning sunlight',
      bn: 'সকালের মিষ্টি রোদ, সতেজ ফুল ও প্রশান্তির এক কাপ চায়ের মুহূর্ত',
    },
    salutation: {
      en: 'For Every Gentle Day Ahead,',
      bn: 'তোমার সামনের প্রতিটি স্নিগ্ধ দিনের জন্য,',
    },
    paragraphs: {
      en: [
        'True happiness is rarely built only out of grand events—it blooms in the quiet rhythm of how you live each ordinary day. For your sixteenth year and beyond, I wish you a lifestyle that feels light, unhurried, and deeply peaceful from morning until night.',
        'May your mornings start with calm light, your favorite warm cup, and fresh flowers that brighten your space. May you always enjoy vibrant health, gentle rest whenever you need it, and small cozy rituals—good books, soothing melodies, and sweet pauses—that keep your spirit refreshed.',
        'Above all, may you live surrounded by kindness where you never have to shrink yourself, where your peace is respected, and where you feel genuinely valued, calm, and effortlessly happy in your own rhythm.',
      ],
      bn: [
        'সত্যিকারের সুখ কেবল বড় কোনো ঘটনায় নয়, বরং প্রতিদিনের ছোট ছোট অভ্যাসের শান্ত ছন্দেই লুকিয়ে থাকে। তোমার ষোলোতম বছর ও আগামীর দিনগুলোর জন্য কামনা করি এমন এক জীবনধারা, যা সকাল থেকে রাত পর্যন্ত হবে হালকা, সুন্দর ও প্রশান্তিময়।',
        'তোমার প্রতিটি সকাল শুরু হোক মিষ্টি আলো, পছন্দের উষ্ণ পানীয় আর সতেজ ফুলের সৌরভে। কামনা করি চমৎকার সুস্বাস্থ্য, প্রয়োজনে আরামদায়ক বিশ্রাম, আর প্রিয় বই, মধুর সুর এবং শান্ত মুহূর্তগুলোর মাঝে তোমার মন যেন সবসময় সতেজ থাকে।',
        'সবচেয়ে বড় কথা, তুমি যেন সবসময় এমন এক পরিবেশে থাকো যেখানে তোমার প্রশান্তিকে সম্মান করা হয় এবং তুমি নিজেকে মূল্যবান, নিশ্চিন্ত ও অনায়াসে সুখী অনুভব করো।',
      ],
    },
    closingBlessing: {
      en: 'Wishing you gentle days, blooming health, and quiet everyday delight.',
      bn: 'তোমার প্রতিটি দিন হোক সুস্থ, স্নিগ্ধ ও প্রতিদিনের ছোট ছোট আনন্দে ভরা।',
    },
    signature: {
      en: 'Wishing you daily serenity',
      bn: 'প্রতিদিনের প্রশান্তির কামনায়',
    },
    theme: {
      accentHex: '#34d399',
      borderIdle: 'rgba(52, 211, 153, 0.28)',
      borderActive: 'rgba(110, 231, 183, 0.9)',
      glowShadow: '0 18px 42px -12px rgba(16, 185, 129, 0.42)',
      cardBg:
        'linear-gradient(160deg, rgba(6, 78, 59, 0.36), rgba(6, 44, 38, 0.5))',
      badgeBg:
        'linear-gradient(135deg, rgba(52, 211, 153, 0.26), rgba(5, 150, 105, 0.42))',
      readerBg:
        'linear-gradient(155deg, rgba(6, 78, 59, 0.28), rgba(12, 27, 29, 0.68))',
      titleColorClass: 'text-emerald-100',
      subtitleColorClass: 'text-emerald-300/90',
      buttonGradient: 'linear-gradient(135deg, #10b981, #14b8a6)',
    },
  },
  {
    id: 'future',
    orderLabel: '04',
    title: {
      en: 'Future',
      bn: 'উজ্জ্বল ভবিষ্যৎ ও স্বপ্ন',
    },
    tagline: {
      en: 'Bright Horizons at 16+',
      bn: 'স্বপ্ন, সাফল্য ও নতুন দিগন্ত',
    },
    photoUrl: CLOSING_EMBLEM_PHOTOS.future,
    photoAlt: {
      en: 'Starry twilight sky over calm horizon with golden crescent light',
      bn: 'উজ্জ্বল তারকাখচিত আকাশ ও সোনালি আলোর নতুন দিগন্ত',
    },
    salutation: {
      en: 'Toward Tomorrow’s Radiant Skies,',
      bn: 'তোমার উজ্জ্বল আগামীর পথে,',
    },
    paragraphs: {
      en: [
        'Stepping into Sweet 16 is standing at the doorway of a wide, glowing sky full of possibilities. Every dream you hold quietly in your heart—even the ones you have not spoken aloud yet—deserves patience, courage, and the fairest chance to flourish.',
        'I pray that every step you take from today onward guides you smoothly toward meaningful success, wisdom, and grace. When challenges appear, may you meet them with calm confidence and discover how remarkably capable you truly are.',
        'May each passing year open better doors than the last, bring the right opportunities right on time, and carry you steadily closer to the peaceful, accomplished, and fulfilling life your heart hopes for.',
      ],
      bn: [
        'ষোলো বছরে পা রাখা মানেই অসীম সম্ভাবনার এক উজ্জ্বল আকাশের সামনে দাঁড়িয়ে থাকা। তোমার মনের কোণে যত স্বপ্ন নীরবে লালন করছ—এমনকি যেগুলো এখনো মুখে বলোনি—তার প্রতিটিই পূর্ণ হওয়ার সবচেয়ে সুন্দর সুযোগ পাওয়ার যোগ্য।',
        'দোয়া করি, আজ থেকে তোমার প্রতিটি পদক্ষেপ যেন তোমায় পৌঁছে দেয় সার্থক সাফল্য, প্রজ্ঞা ও মর্যাদার পথে। জীবনে কখনো কঠিন সময় এলে তুমি যেন শান্ত আত্মবিশ্বাস নিয়ে তা জয় করে নিজের ভেতরের অসাধারণ শক্তিটা দেখতে পাও।',
        'প্রতিটি নতুন বছর যেন আগের চেয়েও সুন্দর সব দরজা খুলে দেয়, সঠিক সময়ে সঠিক সুযোগ এনে দেয়, এবং তোমাকে ধীরে ধীরে পৌঁছে দেয় সেই কাঙ্ক্ষিত ভবিষ্যতে যা তোমার মন চায়।',
      ],
    },
    closingBlessing: {
      en: 'Step boldly forward—the finest milestones of your story are waiting ahead.',
      bn: 'নির্ভয়ে এগিয়ে যাও—তোমার জীবনের সেরা অধ্যায়গুলো এখনো সামনের পথে অপেক্ষা করছে।',
    },
    signature: {
      en: 'Believing in your radiant tomorrow',
      bn: 'তোমার উজ্জ্বল আগামীর বিশ্বাসে',
    },
    theme: {
      accentHex: '#38bdf8',
      borderIdle: 'rgba(56, 189, 248, 0.28)',
      borderActive: 'rgba(125, 211, 252, 0.92)',
      glowShadow: '0 18px 42px -12px rgba(14, 165, 233, 0.45)',
      cardBg:
        'linear-gradient(160deg, rgba(12, 74, 110, 0.36), rgba(30, 27, 75, 0.5))',
      badgeBg:
        'linear-gradient(135deg, rgba(56, 189, 248, 0.28), rgba(99, 102, 241, 0.42))',
      readerBg:
        'linear-gradient(155deg, rgba(12, 74, 110, 0.3), rgba(15, 23, 42, 0.7))',
      titleColorClass: 'text-sky-100',
      subtitleColorClass: 'text-sky-300/90',
      buttonGradient: 'linear-gradient(135deg, #0ea5e9, #6366f1)',
    },
  },
  {
    id: 'happiness',
    orderLabel: '05',
    title: {
      en: 'Happiness & Special Moments',
      bn: 'অফুরন্ত আনন্দ ও বিশেষ মুহূর্ত',
    },
    tagline: {
      en: 'Magical Sweet 16 Celebration',
      bn: 'জাদুকরী ১৬তম জন্মদিনের শুভেচ্ছা',
    },
    photoUrl: CLOSING_EMBLEM_PHOTOS.happiness,
    photoAlt: {
      en: 'Sweet 16 celebration cake with sparkling lights and delicate rose petals',
      bn: '১৬তম জন্মদিনের কেক, ঝলমলে আলো ও গোলাপের পাপড়ির উৎসব',
    },
    isDefaultHappinessCrop: true,
    salutation: {
      en: 'Happy 16th Birthday, Dearest Mitali!',
      bn: 'শুভ ১৬তম জন্মদিন, প্রিয় মিতালি!',
    },
    paragraphs: {
      en: [
        'Bringing everything together at the close of this little world built just for you: may your 16th birthday sparkle with pure joy, endless blessings, and the warm feeling of knowing how deeply celebrated you are. Today honors every bit of kindness, grace, and brightness you bring into the lives around you.',
        'May this new year of your life collect unforgettable memories—gentle celebrations, genuine laughter that makes your eyes shine, little surprises that delight your heart, and peaceful nights knowing all is well.',
        'Thank you for being so wonderfully you. Wishing you a magical Sweet 16 and a lifetime overflowing with lasting happiness, answered prayers, and radiant moments that you will treasure forever.',
      ],
      bn: [
        'শুধু তোমার জন্য সাজানো এই ছোট্ট জগতের শেষ প্রান্তে এসে সব শুভকামনাকে একসাথে জড়ো করে বলি—তোমার ১৬তম জন্মদিনটি ভরে উঠুক নির্মল আনন্দ, অগণিত বরকত আর ভালোবাসার উষ্ণতায়। আজকের দিনটি উদযাপন করছে সেই আলো আর কোমলতা, যা তুমি সবসময় সবার জীবনে ছড়িয়ে দাও।',
        'জীবনের এই নতুন বছরটি যেন সাজানো থাকে অবিস্মরণীয় সব স্মৃতিতে—মিষ্টি উদযাপন, চোখ-ঝলমল করা নির্ভেজাল হাসি, হৃদয় ছুঁয়ে যাওয়া ছোট্ট সব চমক আর নিশ্চিন্ত শান্তির রাতগুলোতে।',
        'তুমি ঠিক যেমন আছো তেমন অসাধারণ হওয়ার জন্য অনেক ধন্যবাদ। তোমাকে জানাই জাদুকরী ১৬তম জন্মদিনের শুভেচ্ছা এবং দোয়া করি তোমার পুরো জীবন ভরে থাকুক চিরস্থায়ী সুখ, কবুল হওয়া দোয়া ও চিরস্মরণীয় আনন্দময় মুহূর্তে।',
      ],
    },
    closingBlessing: {
      en: 'Happy 16th Birthday, Mitali — shine brightly today and always!',
      bn: 'শুভ ১৬তম জন্মদিন, মিতালি — আজ এবং চিরকাল উজ্জ্বল হয়ে থেকো!',
    },
    signature: {
      en: 'With endless affection & warmest birthday wishes,\nSham-shine',
      bn: 'অফুরন্ত মায়া ও জন্মদিনের উষ্ণতম শুভেচ্ছাসহ,\nশাম-শাইন (Sham-shine)',
    },
    theme: {
      accentHex: '#f472b6',
      borderIdle: 'rgba(244, 114, 182, 0.3)',
      borderActive: 'rgba(251, 207, 232, 0.92)',
      glowShadow: '0 18px 42px -12px rgba(236, 72, 153, 0.45)',
      cardBg:
        'linear-gradient(160deg, rgba(112, 26, 117, 0.36), rgba(80, 7, 36, 0.48))',
      badgeBg:
        'linear-gradient(135deg, rgba(251, 191, 36, 0.28), rgba(236, 72, 153, 0.45))',
      readerBg:
        'linear-gradient(155deg, rgba(112, 26, 117, 0.28), rgba(30, 18, 36, 0.68))',
      titleColorClass: 'text-pink-100',
      subtitleColorClass: 'text-pink-300/90',
      buttonGradient: 'linear-gradient(135deg, #f59e0b, #ec4899)',
    },
  },
];
