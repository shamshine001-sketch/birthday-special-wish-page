export type Lang = 'en' | 'bn';

export interface BilingualText {
  en: string;
  bn: string;
}

export interface AchievementBadge {
  id: string;
  icon: string;
  title: BilingualText;
  description: BilingualText;
}

export interface TreasureWish {
  id: number;
  icon: string;
  title: BilingualText;
  message: BilingualText;
}

export const PERSON = {
  name: { en: 'Mitaly', bn: 'মিতালি' },
  age: { en: '16', bn: '১৬' },
  creator: { en: 'Sham-shine', bn: 'শাম-শাইন' },
};

// ============================================================================
// PERMANENT TOP-FRAME PHOTO URL
// Direct image link resolved from https://ibb.co.com/v4hQQvhV.
// To change it later, replace the URL below with any permanent direct image link
// (e.g. https://i.ibb.co/.../photo.png). Every visitor always sees this photo.
// ============================================================================
export const PERMANENT_HERO_PHOTO_URL =
  'https://i.ibb.co/7tQRRNQj/file-00000000b7bc8211a44d9aa31893e848-1.png';

export const LEVEL_NAMES: BilingualText[] = [
  { en: 'Magical Welcome', bn: 'জাদুকরী স্বাগতম' },
  { en: 'The Magical Door', bn: 'জাদুর দরজা' },
  { en: 'Gift Kingdom', bn: 'উপহারের রাজ্য' },
  { en: 'Butterfly Challenge', bn: 'প্রজাপতির খেলা' },
  { en: 'Balloon World', bn: 'বেলুনের ভুবন' },
  { en: 'Star Collection', bn: 'তারা সংগ্রহ' },
  { en: 'Treasure Chest', bn: 'গুপ্তধনের সিন্দুক' },
  { en: 'Birthday Cake', bn: 'জন্মদিনের কেক' },
  { en: 'Secret Letter', bn: 'গোপন চিঠি' },
  { en: 'Final Celebration', bn: 'মহোৎসব' },
];

export const UI_TEXT = {
  loadingTitle: {
    en: "Preparing Mitaly's Sweet 16 Adventure",
    bn: 'মিতালির ১৬তম জন্মদিনের জাদুর আসর সাজানো হচ্ছে',
  },
  loadingSub: {
    en: 'Gathering starlight, butterflies, and heartfelt wishes from Sham-shine…',
    bn: 'শাম-শাইনের পক্ষ থেকে তারার আলো, প্রজাপতি আর ভালোবাসার শুভেচ্ছা সাজানো হচ্ছে…',
  },
  skipLoading: {
    en: 'Enter Now',
    bn: 'এখনই প্রবেশ করো',
  },
  brandTitle: {
    en: 'Mitaly · Sweet 16',
    bn: 'মিতালি · ১৬তম জন্মদিন',
  },
  back: {
    en: 'Back',
    bn: 'পিছনে',
  },
  nextLevel: {
    en: 'Continue Adventure',
    bn: 'পরবর্তী পর্বে যাও',
  },
  levelLabel: {
    en: 'Chapter',
    bn: 'পর্ব',
  },
  of: {
    en: 'of',
    bn: 'এর মধ্যে',
  },
  musicOn: {
    en: 'Music On',
    bn: 'মিউজিক চালু',
  },
  musicOff: {
    en: 'Music Off',
    bn: 'মিউজিক বন্ধ',
  },
  sfxOn: {
    en: 'Sound On',
    bn: 'সাউন্ড চালু',
  },
  sfxOff: {
    en: 'Sound Off',
    bn: 'সাউন্ড বন্ধ',
  },
  badges: {
    en: 'Badges',
    bn: 'ব্যাজ',
  },
  badgesTitle: {
    en: "Mitaly's Adventure Badges",
    bn: 'মিতালির অ্যাডভেঞ্চার ব্যাজসমূহ',
  },
  badgesSubtitle: {
    en: 'Collect every magical milestone along your Sweet 16 journey',
    bn: 'তোমার ১৬তম জন্মদিনের যাত্রায় প্রতিটি জাদুকরী মাইলফলক সংগ্রহ করো',
  },
  unlocked: {
    en: 'Unlocked',
    bn: 'আনলক হয়েছে',
  },
  locked: {
    en: 'Locked',
    bn: 'তালাবদ্ধ',
  },
  close: {
    en: 'Close',
    bn: 'বন্ধ করো',
  },
  easterEggFound: {
    en: 'Secret Memory Discovered!',
    bn: 'গোপন স্মৃতি খুঁজে পাওয়া গেছে!',
  },
  createdWithLove: {
    en: 'Crafted with heartfelt du’as, warmth, and care by Sham-shine for Mitaly',
    bn: 'মিতালির জন্য শাম-শাইনের আন্তরিক দোয়া ও ভালোবাসায় নির্মিত',
  },
  nasheedLabel: {
    en: 'Nasheed',
    bn: 'নাশিদ',
  },
};

export const ACHIEVEMENT_BADGES: AchievementBadge[] = [
  {
    id: 'welcome',
    icon: '✨',
    title: { en: 'Starlight Arrival', bn: 'তারার আলোয় আগমন' },
    description: {
      en: 'Stepped into Mitaly’s Sweet 16 Birthday Adventure.',
      bn: 'মিতালির ১৬তম জন্মদিনের জাদুকরী অভিযানে পা রেখেছ।',
    },
  },
  {
    id: 'door',
    icon: '🚪',
    title: { en: 'Portal Opener', bn: 'জাদুর দুয়ার খুলেছে' },
    description: {
      en: 'Unlocked the Enchanted Door to Sweet 16.',
      bn: '১৬ বছরের জাদুর দরজা উন্মোচন করেছ।',
    },
  },
  {
    id: 'gifts',
    icon: '🎁',
    title: { en: 'Royal Gift Collector', bn: 'রাজকীয় উপহার সংগ্রাহক' },
    description: {
      en: 'Opened all 10 unique birthday gifts in the Gift Kingdom.',
      bn: 'উপহারের রাজ্যের ১০টি অনন্য জন্মদিনের উপহারই খুলেছ।',
    },
  },
  {
    id: 'butterflies',
    icon: '🦋',
    title: { en: 'Butterfly Whisperer', bn: 'প্রজাপতির বন্ধু' },
    description: {
      en: 'Caught fluttering garden butterflies and unlocked their compliments.',
      bn: 'বাগানের প্রজাপতি ধরে তাদের মিষ্টি প্রশংসাগুলো জিতে নিয়েছ।',
    },
  },
  {
    id: 'balloons',
    icon: '🎈',
    title: { en: 'Sky Pop Dreamer', bn: 'আকাশ বেলুনের স্বপ্নচারী' },
    description: {
      en: 'Popped sky balloons to reveal heartfelt wishes.',
      bn: 'আকাশের বেলুন ফাটিয়ে হৃদয়ছোঁয়া শুভেচ্ছাগুলো খুঁজে পেয়েছ।',
    },
  },
  {
    id: 'stars',
    icon: '⭐',
    title: { en: 'Constellation Keeper', bn: 'নক্ষত্রমণ্ডলীর রক্ষক' },
    description: {
      en: 'Gathered all 5 glowing Sweet 16 stars from the midnight sky.',
      bn: 'রাতের আকাশ থেকে ৫টি উজ্জ্বল তারা সংগ্রহ করেছ।',
    },
  },
  {
    id: 'treasure',
    icon: '👑',
    title: { en: 'Treasure Guardian', bn: 'গুপ্তধনের রানি' },
    description: {
      en: 'Unlocked the royal chest of 30 radiant birthday wishes.',
      bn: '৩০টি উজ্জ্বল জন্মদিনের শুভেচ্ছার সিন্দুক খুলেছ।',
    },
  },
  {
    id: 'cake',
    icon: '🎂',
    title: { en: 'Sweet 16 Wish Maker', bn: '১৬তম জন্মদিনের ইচ্ছাপূরণ' },
    description: {
      en: 'Lit every candle on Mitaly’s birthday cake and launched fireworks.',
      bn: 'কেকের প্রতিটি মোমবাতি জ্বালিয়ে আতশবাজি উড়িয়েছ।',
    },
  },
  {
    id: 'letter',
    icon: '💌',
    title: { en: 'Heart Reader', bn: 'হৃদয়ের পাঠক' },
    description: {
      en: 'Opened and read Sham-shine’s secret heartfelt letter.',
      bn: 'শাম-শাইনের গোপন ভালোবাসার চিঠিটি পড়েছ।',
    },
  },
  {
    id: 'easter',
    icon: '🌙',
    title: { en: 'Secret Seeker', bn: 'গোপন রহস্য সন্ধানী' },
    description: {
      en: 'Found a hidden glowing Easter egg tucked inside the night sky.',
      bn: 'আকাশের বুকে লুকিয়ে থাকা গোপন ইস্টার এগ খুঁজে পেয়েছ।',
    },
  },
];

export const EASTER_EGGS: { id: string; title: BilingualText; note: BilingualText }[] = [
  {
    id: 'moon',
    title: { en: 'Secret Moon Whisper', bn: 'চাঁদের গোপন ফিসফিসানি' },
    note: {
      en: '“I like you for something special, and you are my so close friend.” — Hidden starlight note from Sham-shine for Mitaly.',
      bn: '“আমি তোমাকে বিশেষ এক কারণে খুব পছন্দ করি, আর তুমি আমার ভীষণ কাছের বন্ধু।” — মিতালির জন্য শাম-শাইনের গোপন তারার নোট।',
    },
  },
  {
    id: 'crown',
    title: { en: 'Sweet 16 Crown Secret', bn: 'ষোড়শী মুকুটের গোপন কথা' },
    note: {
      en: '“Every little moment with you feels so real because you mean so much to me.” — Happy 16th Birthday, Mitaly!',
      bn: '“তোমার সাথে কাটানো প্রতিটি ছোট্ট মুহূর্ত ভীষণ সত্যি আর সুন্দর লাগে, কারণ তুমি আমার কাছে অনেক বেশি মূল্যবান।” — শুভ ১৬তম জন্মদিন, মিতালি!',
    },
  },
];

export const BISMILLAH_OPENING = {
  arabic: 'بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
  transliteration: 'Bismillahir Rahmanir Rahim',
  meaning: {
    en: 'In the Name of Allah, the Most Gracious, the Most Merciful',
    bn: 'পরম করুণাময় অসীম দয়ালু আল্লাহর নামে শুরু করছি',
  },
  blessing: {
    en: 'May Allah fill your 16th year with serenity, barakah, and gentle light, Mitaly.',
    bn: 'আল্লাহ তোমার ১৬তম বছরকে প্রশান্তি, বরকত ও স্নিগ্ধ আলোয় ভরিয়ে দিন, মিতালি।',
  },
};

export const LEVEL_1_DATA = {
  kicker: {
    en: 'Barakallahu Feeki · Sweet 16 Celebration by Sham-shine',
    bn: 'বারাকাল্লাহু ফিকি · শাম-শাইনের পক্ষ থেকে ১৬তম জন্মদিনের শুভেচ্ছা',
  },
  headline: {
    en: 'Welcome to Your Magical World, Mitaly',
    bn: 'তোমার জাদুর জগতে স্বাগতম, মিতালি',
  },
  subheadline: {
    en: 'Sixteen candles, ten enchanting chapters, and countless heartfelt moments waiting just for you. Take a breath, turn on the music, and step into a birthday journey made with care.',
    bn: 'ষোলোটি মোমবাতির আলো, দশটি মায়াবী অধ্যায়, আর অগণিত হৃদয়ছোঁয়া মুহূর্ত অপেক্ষা করছে শুধু তোমার জন্য। মিউজিক চালু করো এবং ভালোবাসায় সাজানো এই জন্মদিনের অভিযানে পা বাড়াও।',
  },
  startButton: {
    en: 'Start the Surprise',
    bn: 'সারপ্রাইজ শুরু করো',
  },
};

export const LEVEL_2_DATA = {
  title: {
    en: 'The Magical Door',
    bn: 'জাদুর দরজা',
  },
  instruction: {
    en: 'Tap the glowing enchanted door to unlock your Sweet 16 realm',
    bn: 'তোমার ১৬তম জন্মদিনের জাদুর দুয়ার খুলতে উজ্জ্বল দরজায় ক্লিক করো',
  },
  doorLabel: {
    en: 'Tap to Open',
    bn: 'খুলতে ট্যাপ করো',
  },
  revealTitle: {
    en: 'Happy 16th Birthday, Mitaly!',
    bn: 'শুভ ১৬তম জন্মদিন, মিতালি!',
  },
  revealBody: {
    en: 'Behind this door begins a chapter as radiant, kind, and unforgettable as you are. Every little moment with you feels so real because you mean so much to me—and turning sixteen is only the beginning of the magic ahead of you.',
    bn: 'এই দরজার ওপারেই শুরু হচ্ছে তোমার মতোই উজ্জ্বল, মায়াবী ও অবিস্মরণীয় এক নতুন অধ্যায়। তোমার সাথে প্রতিটি ছোট্ট মুহূর্ত ভীষণ সত্যি লাগে, কারণ তুমি আমার কাছে অনেক গুরুত্বপূর্ণ—আর ১৬ বছরে পা রাখা হলো সামনের সুন্দর জাদুময় জীবনের শুরু।',
  },
};

export const LEVEL_3_GIFTS: {
  id: number;
  emoji: string;
  boxColor: string;
  ribbonColor: string;
  title: BilingualText;
  wish: BilingualText;
}[] = [
  {
    id: 1,
    emoji: '🌅',
    boxColor: 'from-rose-500/80 to-pink-600/80',
    ribbonColor: 'bg-amber-300',
    title: { en: 'Gift of Endless Joy', bn: 'অফুরন্ত আনন্দের উপহার' },
    wish: {
      en: 'May your 16th year wrap every single morning in gentle laughter and pure happiness, Mitaly.',
      bn: 'তোমার ১৬তম বছরের প্রতিটি সকাল যেন মিষ্টি হাসি আর নির্মল আনন্দে ভরে থাকে, মিতালি।',
    },
  },
  {
    id: 2,
    emoji: '👑',
    boxColor: 'from-amber-400/80 to-orange-500/80',
    ribbonColor: 'bg-rose-200',
    title: { en: 'Gift of Golden Confidence', bn: 'আত্মবিশ্বাসের সোনালি উপহার' },
    wish: {
      en: 'Walk into every room knowing how extraordinary, capable, and luminous you truly are.',
      bn: 'প্রতিটি পদক্ষেপে মনে রেখো তুমি কতটা অনন্য, প্রতিভাবান এবং উজ্জ্বল।',
    },
  },
  {
    id: 3,
    emoji: '💞',
    boxColor: 'from-fuchsia-500/80 to-purple-600/80',
    ribbonColor: 'bg-amber-200',
    title: { en: 'Gift of True Friendship', bn: 'খাঁটি বন্ধুত্বের উপহার' },
    wish: {
      en: 'I like you for something special, and you are my so close friend—always treasured beyond words.',
      bn: 'আমি তোমাকে বিশেষ এক কারণে ভীষণ পছন্দ করি, আর তুমি আমার সবচেয়ে কাছের বন্ধু—শব্দের চেয়েও মূল্যবান।',
    },
  },
  {
    id: 4,
    emoji: '🌠',
    boxColor: 'from-teal-400/80 to-emerald-600/80',
    ribbonColor: 'bg-rose-300',
    title: { en: 'Gift of Sparkling Dreams', bn: 'স্বপ্নপূরণের উপহার' },
    wish: {
      en: 'May every quiet dream you hold in your heart bloom into reality at sixteen and beyond.',
      bn: 'তোমার হৃদয়ে লুকানো প্রতিটি সুন্দর স্বপ্ন যেন ১৬ বছর থেকেই বাস্তবে রূপ নিতে শুরু করে।',
    },
  },
  {
    id: 5,
    emoji: '🕊️',
    boxColor: 'from-pink-500/80 to-rose-600/80',
    ribbonColor: 'bg-yellow-200',
    title: { en: 'Gift of Gentle Peace', bn: 'প্রশান্তির উপহার' },
    wish: {
      en: 'Whenever life feels busy, may calm skies and warm comfort always find their way to you.',
      bn: 'জীবনের ব্যস্ততার মাঝেও যেন শান্ত আকাশ আর উষ্ণ প্রশান্তি সবসময় তোমাকে ঘিরে রাখে।',
    },
  },
  {
    id: 6,
    emoji: '🏆',
    boxColor: 'from-indigo-400/80 to-violet-600/80',
    ribbonColor: 'bg-pink-200',
    title: { en: 'Gift of Bright Success', bn: 'উজ্জ্বল সাফল্যের উপহার' },
    wish: {
      en: 'Your dedication and bright mind will carry you to heights you have not even imagined yet.',
      bn: 'তোমার নিষ্ঠা আর উজ্জ্বল মেধা তোমাকে এমন উচ্চতায় নিয়ে যাবে যা তুমি কল্পনাও করোনি।',
    },
  },
  {
    id: 7,
    emoji: '📸',
    boxColor: 'from-cyan-400/80 to-sky-600/80',
    ribbonColor: 'bg-amber-200',
    title: { en: 'Gift of Unforgettable Memories', bn: 'অবিস্মরণীয় স্মৃতির উপহার' },
    wish: {
      en: 'Here is to late-night laughs, shared stories, and golden memories that never fade with time.',
      bn: 'অফুরন্ত আড্ডা, মজার গল্প আর সোনালি সব স্মৃতির জন্য রইল শুভকামনা যা কখনো ম্লান হবে না।',
    },
  },
  {
    id: 8,
    emoji: '🌿',
    boxColor: 'from-red-400/80 to-rose-600/80',
    ribbonColor: 'bg-amber-100',
    title: { en: 'Gift of Radiant Health', bn: 'সুস্থতা ও প্রাণের উপহার' },
    wish: {
      en: 'Wishing you boundless energy, blooming health, and strength to explore all that you love.',
      bn: 'তোমার জন্য রইল অফুরন্ত প্রাণশক্তি, সুস্বাস্থ্য আর ভালোবাসার সব কিছু অন্বেষণ করার সাহস।',
    },
  },
  {
    id: 9,
    emoji: '🤍',
    boxColor: 'from-violet-400/80 to-fuchsia-600/80',
    ribbonColor: 'bg-emerald-200',
    title: { en: 'Gift of Heartfelt Care', bn: 'হৃদয়ের যত্নের উপহার' },
    wish: {
      en: 'I truly care for you from my heart, and having you close feels like my favorite feeling.',
      bn: 'আমি মন থেকে তোমার ভীষণ খেয়াল রাখি, আর তোমাকে কাছে পাওয়াটাই আমার সবচেয়ে প্রিয় অনুভূতি।',
    },
  },
  {
    id: 10,
    emoji: '🌙',
    boxColor: 'from-amber-500/80 to-rose-500/80',
    ribbonColor: 'bg-white',
    title: { en: 'Gift of a Bright Horizon', bn: 'উজ্জ্বল ভবিষ্যতের উপহার' },
    wish: {
      en: 'Sixteen looks magical on you, Mitaly. Shine boldly—the whole world is cheering for you!',
      bn: 'ষোলো বছর তোমায় দারুণ মানিয়েছে, মিতালি। নিজের আলোয় উজ্জ্বল হও—পুরো পৃথিবী তোমার সাথে আছে!',
    },
  },
];

export const LEVEL_4_BUTTERFLIES: BilingualText[] = [
  {
    en: 'You bring a quiet warmth wherever you go, Mitaly 🌸',
    bn: 'তুমি যেখানেই যাও সেখানেই এক মধুর উষ্ণতা ছড়িয়ে দাও, মিতালি 🌸',
  },
  {
    en: 'Your smile can turn an ordinary afternoon into magic ✨',
    bn: 'তোমার এক চিলতে হাসি সাধারণ বিকেলকেও জাদুময় করে তোলে ✨',
  },
  {
    en: 'Sixteen suits your graceful spirit so wonderfully 👑',
    bn: 'ষোলো বছর তোমার স্নিগ্ধ ব্যক্তিত্বের সাথে দারুণ মানিয়েছে 👑',
  },
  {
    en: 'Every little moment with you feels so real because you mean so much to me 💖',
    bn: 'তোমার সাথে কাটানো প্রতিটি ছোট্ট মুহূর্ত ভীষণ সত্যি লাগে, কারণ তুমি আমার কাছে অনেক মূল্যবান 💖',
  },
  {
    en: 'You are kinder, stronger, and brighter than you even realize ⭐',
    bn: 'তুমি নিজেও জানো না তুমি কতটা দয়ালু, শক্তিশালী আর উজ্জ্বল ⭐',
  },
  {
    en: 'Having a close friend like you is a rare blessing in life 🦋',
    bn: 'তোমার মতো একজন কাছের বন্ধু পাওয়া জীবনের বিরল আশীর্বাদ 🦋',
  },
  {
    en: 'May your curiosity always lead you to beautiful discoveries 🌷',
    bn: 'তোমার কৌতূহল যেন তোমাকে সবসময় সুন্দর নতুন আবিষ্কারের পথে নিয়ে যায় 🌷',
  },
  {
    en: 'Stay exactly as genuine and wonderful as you are today 💫',
    bn: 'আজ তুমি যেমন খাঁটি আর চমৎকার, চিরদিন ঠিক তেমনই থেকো 💫',
  },
  {
    en: 'The best chapters of your life are opening right now 🌟',
    bn: 'তোমার জীবনের সেরা অধ্যায়গুলো এখনই শুরু হচ্ছে 🌟',
  },
  {
    en: 'Sham-shine is forever grateful to celebrate your Sweet 16 with you 🎉',
    bn: 'তোমার ১৬তম জন্মদিন উদযাপন করতে পেরে শাম-শাইন ভীষণ আনন্দিত 🎉',
  },
];

export const BUTTERFLY_ENVELOPE_MESSAGES: { id: number; label: BilingualText; body: BilingualText }[] = [
  {
    id: 1,
    label: { en: 'Precious Birthday Wish', bn: 'অমূল্য জন্মদিনের শুভেচ্ছা' },
    body: {
      en: 'Happy Birthday, Mitali! On this special day, I just want to remind you how truly precious you are. May your life always be filled with endless happiness, pure smiles, and every dream your heart quietly wishes for. No matter where life takes us, I will always stay right beside you.',
      bn: 'শুভ জন্মদিন, মিতালি! এই বিশেষ দিনে আমি শুধু তোমাকে মনে করিয়ে দিতে চাই তুমি আমার কাছে কতটা অমূল্য। তোমার জীবন যেন সবসময় অফুরন্ত সুখ, নির্মল হাসি আর তোমার হৃদয়ের চাওয়া প্রতিটি স্বপ্নে ভরে থাকে। জীবন আমাদের যেখানেই নিয়ে যাক, আমি সবসময় তোমার পাশেই থাকব।',
    },
  },
  {
    id: 2,
    label: { en: 'Favorite Memories', bn: 'প্রিয় সব স্মৃতি' },
    body: {
      en: 'Every moment spent talking and laughing with you turns into one of my favorite memories. You have a rare way of making ordinary days feel bright and meaningful. Thank you for being such an amazing person in my life—I love you forever and never.',
      bn: 'তোমার সাথে কথা বলে আর হেসে কাটানো প্রতিটি মুহূর্ত আমার সবচেয়ে প্রিয় স্মৃতিগুলোর একটি হয়ে যায়। সাধারণ দিনগুলোকেও উজ্জ্বল আর অর্থবহ করে তোলার এক দারুণ জাদু আছে তোমার মধ্যে। আমার জীবনে এমন অসাধারণ মানুষ হয়ে থাকার জন্য ধন্যবাদ—তোমার প্রতি ভালোবাসা ও মায়া চিরন্তন।',
    },
  },
  {
    id: 3,
    label: { en: 'Closest Best Friend', bn: 'সবচেয়ে কাছের প্রিয় বন্ধু' },
    body: {
      en: 'No distance or time can ever change what we have. You are not just someone special to me; you are my closest best friend and my safe place. May your closest best friend always stay with you, and may you both stay happy, smiling, and unstoppable together.',
      bn: 'কোনো দূরত্ব বা সময় আমাদের এই বন্ধনকে কখনো বদলাতে পারবে না। তুমি আমার কাছে শুধু বিশেষ কেউ নও; তুমি আমার সবচেয়ে কাছের প্রিয় বন্ধু আর আমার নিরাপদ আশ্রয়। তোমার সবচেয়ে কাছের প্রিয় বন্ধু যেন সবসময় তোমার সাথে থাকে, আর তোমরা দুজন যেন একসাথে হাসিখুশি, সুখী এবং অপ্রতিরোধ্য থাকো।',
    },
  },
  {
    id: 4,
    label: { en: 'Candlelight Blessing', bn: 'মোমবাতির আলোর আশীর্বাদ' },
    body: {
      en: 'As you blow out the candles today, I wish for all your worries to fade away like smoke and for new blessings to find you every single day. Keep shining just the way you do, because the world feels much better with you in it.',
      bn: 'আজ যখন তুমি মোমবাতিগুলো ফুঁ দিয়ে নেভাবে, আমার কামনা তোমার সব দুশ্চিন্তা যেন ধোঁয়ার মতো মিলিয়ে যায় আর প্রতিদিন নতুন নতুন আশীর্বাদ তোমাকে খুঁজে পায়। তুমি ঠিক যেমন আছ তেমনই উজ্জ্বল হয়ে থেকো, কারণ তুমি আছ বলেই পৃথিবীটা অনেক বেশি সুন্দর লাগে।',
    },
  },
];

export const LEVEL_5_BALLOONS: BilingualText[] = [
  {
    en: 'No distance or time can change what we have 💕',
    bn: 'কোনো দূরত্ব বা সময় আমাদের এই সুন্দর বন্ধনকে বদলাতে পারবে না 💕',
  },
  {
    en: 'Keep smiling ✨',
    bn: 'সবসময় হাসিখুশি থেকো ✨',
  },
  {
    en: 'Stay happy 💖',
    bn: 'সুখে থেকো সবসময় 💖',
  },
  {
    en: 'I love forever and never 💫',
    bn: 'চিরকালের ভালোবাসা আর অটুট মায়া 💫',
  },
  {
    en: 'Never stop dreaming 🌙',
    bn: 'স্বপ্ন দেখা কখনো থামিও না 🌙',
  },
  {
    en: 'Believe in yourself ⭐',
    bn: 'নিজের ওপর বিশ্বাস রেখো ⭐',
  },
  {
    en: 'Your future is bright ✨',
    bn: 'তোমার ভবিষ্যৎ ভীষণ উজ্জ্বল ✨',
  },
  {
    en: 'Keep growing 🌸',
    bn: 'এগিয়ে যাও আর বিকশিত হও 🌸',
  },
  {
    en: 'I will always stay with you 🤍',
    bn: 'আমি সবসময় তোমার পাশে থাকব 🤍',
  },
  {
    en: 'May your closest best friend always stay with you, and may you both stay happy together 💞',
    bn: 'তোমার সবচেয়ে কাছের প্রিয় বন্ধু যেন সবসময় তোমার সাথে থাকে, আর তোমরা দুজন যেন একসাথে সুখে থাকো 💞',
  },
  {
    en: 'Enjoy every moment 🎉',
    bn: 'প্রতিটি মুহূর্ত মন ভরে উপভোগ করো 🎉',
  },
  {
    en: 'I like you for something special, and you are my so close friend ✨',
    bn: 'আমি তোমাকে বিশেষ এক কারণে পছন্দ করি, আর তুমি আমার ভীষণ কাছের বন্ধু ✨',
  },
  {
    en: 'Having you close feels like my favorite feeling 🌷',
    bn: 'তোমাকে কাছে পাওয়াটাই আমার সবচেয়ে প্রিয় অনুভূতি 🌷',
  },
];

export const LEVEL_6_STARS: { id: number; x: number; y: number; title: BilingualText; message: BilingualText }[] = [
  {
    id: 1,
    x: 18,
    y: 34,
    title: { en: 'Star of Dawn', bn: 'ভোরের তারা' },
    message: {
      en: 'Every new sunrise of your 16th year holds fresh hope, gentle joy, and reasons to smile.',
      bn: 'তোমার ১৬তম বছরের প্রতিটি নতুন সূর্যোদয় বয়ে আনুক নতুন আশা, প্রশান্তি আর হাসির কারণ।',
    },
  },
  {
    id: 2,
    x: 37,
    y: 20,
    title: { en: 'Star of Courage', bn: 'সাহসের তারা' },
    message: {
      en: 'Never shrink your dreams—you have the heart and brilliance to achieve extraordinary things.',
      bn: 'নিজের স্বপ্নকে কখনো ছোট কোরো না—অসাধারণ কিছু অর্জনের হৃদয় আর মেধা দুটোই তোমার আছে।',
    },
  },
  {
    id: 3,
    x: 54,
    y: 44,
    title: { en: 'Star of Closeness', bn: 'হৃদয়ের নৈকট্যের তারা' },
    message: {
      en: 'Every little moment with you feels so real because you mean so much to me, Mitaly.',
      bn: 'তোমার সাথে প্রতিটি ছোট্ট মুহূর্ত ভীষণ সত্যি লাগে, কারণ তুমি আমার কাছে অনেক বেশি মূল্যবান, মিতালি।',
    },
  },
  {
    id: 4,
    x: 73,
    y: 24,
    title: { en: 'Star of Wonder', bn: 'বিস্ময়ের তারা' },
    message: {
      en: 'May life surprise you with adventures that make your eyes sparkle with pure excitement.',
      bn: 'জীবন যেন তোমায় এমন সব সুন্দর অভিজ্ঞতা উপহার দেয় যা তোমার চোখে আনন্দের ঝিলিক এনে দেবে।',
    },
  },
  {
    id: 5,
    x: 84,
    y: 52,
    title: { en: 'Star of Forever', bn: 'চিরন্তন শুভেচ্ছার তারা' },
    message: {
      en: 'No matter where your path leads, Sham-shine will always wish for your happiness and peace.',
      bn: 'পথ তোমাকে যেখানেই নিয়ে যাক, শাম-শাইন সবসময় তোমার সুখ ও শান্তি কামনা করবে।',
    },
  },
];

export const LEVEL_7_TREASURE_WISHES: TreasureWish[] = [
  {
    id: 1,
    icon: '🌸',
    title: { en: 'Blossom Gracefully', bn: 'ফুলের মতো বিকশিত হও' },
    message: {
      en: 'May your 16th year bloom with grace, gentleness, and moments that warm your soul.',
      bn: 'তোমার ১৬তম বছর যেন মাধুর্য, কোমলতা আর মন ছুঁয়ে যাওয়া মুহূর্তে ফুলে ফুলে ভরে ওঠে।',
    },
  },
  {
    id: 2,
    icon: '✨',
    title: { en: 'Unstoppable Spark', bn: 'অদম্য উজ্জ্বলতা' },
    message: {
      en: 'Never let the world dim the cheerful, genuine sparkle you carry effortlessly.',
      bn: 'তোমার সহজাত প্রাণবন্ত আর উজ্জ্বল দীপ্তিকে কখনো ম্লান হতে দিও না।',
    },
  },
  {
    id: 3,
    icon: '💖',
    title: { en: 'Deeply Appreciated', bn: 'গভীর ভালোবাসা ও সম্মান' },
    message: {
      en: 'I truly care for you from my heart, and having you close feels like my favorite feeling.',
      bn: 'আমি মন থেকে তোমার ভীষণ খেয়াল রাখি, আর তোমাকে কাছে পাওয়াটাই আমার সবচেয়ে প্রিয় অনুভূতি।',
    },
  },
  {
    id: 4,
    icon: '🦋',
    title: { en: 'Free & Fearless Wings', bn: 'মুক্ত ও নির্ভীক ডানা' },
    message: {
      en: 'Spread your wings into new chapters without fear—you are meant to soar high.',
      bn: 'ভয়হীন চিত্তে নতুন অধ্যায়ে ডানা মেলো—তোমার জন্ম হয়েছে অনেক উঁচুতে উড়ার জন্য।',
    },
  },
  {
    id: 5,
    icon: '🌙',
    title: { en: 'Peaceful Nights', bn: 'শান্তিময় রাত্রি' },
    message: {
      en: 'May every night end with a calm heart, sweet dreams, and gratitude.',
      bn: 'প্রতিটি রাত যেন শান্ত হৃদয়, মধুর স্বপ্ন আর প্রশান্তিতে শেষ হয়।',
    },
  },
  {
    id: 6,
    icon: '☀️',
    title: { en: 'Golden Mornings', bn: 'সোনালি প্রভাত' },
    message: {
      en: 'Wake up each day excited for the little joys waiting around the corner.',
      bn: 'প্রতিদিন ঘুম থেকে জেগে ওঠো সামনের ছোট ছোট আনন্দগুলোকে বরণ করে নেওয়ার উৎসাহে।',
    },
  },
  {
    id: 7,
    icon: '🎀',
    title: { en: 'Sweet 16 Magic', bn: 'ষোড়শী জাদু' },
    message: {
      en: 'Sixteen is a milestone of wonder—cherish every laugh, song, and daydream.',
      bn: 'ষোলো বছর এক বিস্ময়কর মাইলফলক—প্রতিটি হাসি, গান আর স্বপ্নকে যত্নে রেখো।',
    },
  },
  {
    id: 8,
    icon: '🌷',
    title: { en: 'Gentle Kindness', bn: 'স্নিগ্ধ কোমলতা' },
    message: {
      en: 'Your kindness leaves footprints on hearts—may that same warmth return to you tenfold.',
      bn: 'তোমার মায়া মানুষের হৃদয়ে ছাপ ফেলে—সেই উষ্ণতা দশগুণ হয়ে তোমার কাছে ফিরে আসুক।',
    },
  },
  {
    id: 9,
    icon: '⭐',
    title: { en: 'Brightest Future', bn: 'উজ্জ্বলতম ভবিষ্যৎ' },
    message: {
      en: 'Every effort you put into your studies and passions will shine brightly tomorrow.',
      bn: 'তোমার পড়াশোনা ও স্বপ্নের পেছনে দেওয়া প্রতিটি প্রচেষ্টা আগামী দিনে উজ্জ্বল আলো ছড়াবে।',
    },
  },
  {
    id: 10,
    icon: '🎶',
    title: { en: 'Rhythm of Joy', bn: 'আনন্দের ছন্দ' },
    message: {
      en: 'May your days carry a melody of laughter, music, and carefree celebration.',
      bn: 'তোমার দিনগুলোতে বাজুক হাসি, সংগীত আর নির্ভাবনা উদযাপনের মধুর সুর।',
    },
  },
  {
    id: 11,
    icon: '🤍',
    title: { en: 'Always by Your Side', bn: 'সবসময় তোমার পাশে' },
    message: {
      en: 'No distance or time can change what we have—you always have someone cheering for you.',
      bn: 'কোনো দূরত্ব বা সময় আমাদের বন্ধন বদলাতে পারবে না—তোমার পাশে সবসময় একজন শুভাকাঙ্ক্ষী আছে।',
    },
  },
  {
    id: 12,
    icon: '👑',
    title: { en: 'Crowned with Confidence', bn: 'আত্মবিশ্বাসের মুকুট' },
    message: {
      en: 'Hold your head high, Mitaly; you are worthy of every wonderful thing life offers.',
      bn: 'মাথা উঁচু করে চলো, মিতালি; জীবনের প্রতিটি সুন্দর উপহারের যোগ্য তুমি।',
    },
  },
  {
    id: 13,
    icon: '🌈',
    title: { en: 'Colorful Horizons', bn: 'রঙিন দিগন্ত' },
    message: {
      en: 'Even after brief rainclouds, may vibrant rainbows always paint your sky.',
      bn: 'হালকা মেঘ কেটে যাওয়ার পর তোমার আকাশে সবসময় রঙিন রংধনু ভেসে উঠুক।',
    },
  },
  {
    id: 14,
    icon: '💎',
    title: { en: 'Rare & Precious', bn: 'দুর্লভ ও অমূল্য' },
    message: {
      en: 'I like you for something special, and you are my so close friend—truly one of a kind.',
      bn: 'আমি তোমাকে বিশেষ এক কারণে পছন্দ করি, আর তুমি আমার ভীষণ কাছের বন্ধু—সত্যিই অনন্য।',
    },
  },
  {
    id: 15,
    icon: '🍓',
    title: { en: 'Sweetest Memories', bn: 'মধুরতম স্মৃতি' },
    message: {
      en: 'May this year overflow with inside jokes, sweet treats, and unforgettable hangouts.',
      bn: 'এই বছরটি ভরে উঠুক মজার সব আড্ডা, মিষ্টি মুহূর্ত আর ভোলার নয় এমন স্মৃতিতে।',
    },
  },
  {
    id: 16,
    icon: '🕊️',
    title: { en: 'Calm Resilience', bn: 'শান্ত দৃঢ়তা' },
    message: {
      en: 'Whatever challenge arises, may you meet it with quiet strength and come out glowing.',
      bn: 'যেকোনো চ্যালেঞ্জই আসুক, তুমি যেন শান্ত দৃঢ়তায় তা জয় করে আরও উজ্জ্বল হয়ে ওঠো।',
    },
  },
  {
    id: 17,
    icon: '📚',
    title: { en: 'Wisdom & Discovery', bn: 'জ্ঞান ও নতুন আবিষ্কার' },
    message: {
      en: 'May every book you read and lesson you learn open exciting doors to your dreams.',
      bn: 'তোমার শেখা প্রতিটি বিষয় আর পড়া প্রতিটি বই যেন স্বপ্নের নতুন দরজা খুলে দেয়।',
    },
  },
  {
    id: 18,
    icon: '🌺',
    title: { en: 'Radiant Health', bn: 'উজ্জ্বল সুস্বাস্থ্য' },
    message: {
      en: 'Wishing you vibrant health, restful sleep, and joyful energy every single week.',
      bn: 'প্রতিটি সপ্তাহে তোমার জন্য কামনা করি চমৎকার স্বাস্থ্য, আরামের ঘুম আর প্রাণবন্ত শক্তি।',
    },
  },
  {
    id: 19,
    icon: '🕯️',
    title: { en: 'Guiding Light', bn: 'পথপ্রদর্শক আলো' },
    message: {
      en: 'May your intuition always guide you toward people and places that value your heart.',
      bn: 'তোমার অন্তর্দৃষ্টি সবসময় তোমাকে সেই মানুষ ও জায়গার দিকে নিয়ে যাক যারা তোমার মূল্য বোঝে।',
    },
  },
  {
    id: 20,
    icon: '🎈',
    title: { en: 'Lighthearted Spirit', bn: 'প্রাণখোলা আনন্দ' },
    message: {
      en: 'Enjoy every moment—do not rush growing up when today itself is so precious.',
      bn: 'প্রতিটি মুহূর্ত উপভোগ করো—আজকের এই সুন্দর দিনগুলোকে প্রাণভরে বাঁচো।',
    },
  },
  {
    id: 21,
    icon: '💞',
    title: { en: 'True Companionship', bn: 'খাঁটি সঙ্গ' },
    message: {
      en: 'May your closest best friend always stay with you, and may you both stay happy together.',
      bn: 'তোমার সবচেয়ে কাছের প্রিয় বন্ধু যেন সবসময় তোমার সাথে থাকে, আর তোমরা দুজন যেন একসাথে সুখে থাকো।',
    },
  },
  {
    id: 22,
    icon: '🌟',
    title: { en: 'Star-Studded Goals', bn: 'তারকাখচিত লক্ষ্য' },
    message: {
      en: 'Aim beyond the clouds—your persistence can turn even the biggest goal into reality.',
      bn: 'মেঘের ওপারে লক্ষ্য স্থির করো—তোমার অধ্যবসায় সবচেয়ে বড় স্বপ্নকেও সত্যি করতে পারে।',
    },
  },
  {
    id: 23,
    icon: '🎁',
    title: { en: 'Unexpected Blessings', bn: 'অপ্রত্যাশিত আশীর্বাদ' },
    message: {
      en: 'May wonderful surprises find you on the days you least expect them.',
      bn: 'যে দিনগুলোতে তুমি সবচেয়ে কম আশা করবে, সেই দিনগুলোতেও যেন সুন্দর সারপ্রাইজ তোমার কাছে আসে।',
    },
  },
  {
    id: 24,
    icon: '🧁',
    title: { en: 'Little Delights', bn: 'ছোট ছোট সুখ' },
    message: {
      en: 'Every little moment with you feels so real because you mean so much to me.',
      bn: 'তোমার সাথে প্রতিটি ছোট্ট মুহূর্ত ভীষণ সত্যি লাগে, কারণ তুমি আমার কাছে অনেক গুরুত্বপূর্ণ।',
    },
  },
  {
    id: 25,
    icon: '🌊',
    title: { en: 'Limitless Horizons', bn: 'অসীম সম্ভাবনা' },
    message: {
      en: 'May new adventures, travels, and inspiring places fill your teenage years.',
      bn: 'নতুন ভ্রমণ, অ্যাডভেঞ্চার আর অনুপ্রেরণাদায়ক অভিজ্ঞতায় ভরে উঠুক তোমার কৈশোর।',
    },
  },
  {
    id: 26,
    icon: '🌻',
    title: { en: 'Follow the Sun', bn: 'আলোর পথে চলা' },
    message: {
      en: 'Like a sunflower turning toward light, may your heart always lean toward hope.',
      bn: 'সূর্যমুখীর মতোই তোমার হৃদয় যেন সবসময় আশা আর আলোর দিকে মুখ করে থাকে।',
    },
  },
  {
    id: 27,
    icon: '🎨',
    title: { en: 'Creative Wonder', bn: 'সৃজনশীল বিস্ময়' },
    message: {
      en: 'Paint your 16th year in bold, joyful colors that reflect your unique imagination.',
      bn: 'তোমার ১৬তম বছরকে সাজিয়ে তোলো তোমার অনন্য কল্পনার উজ্জ্বল ও আনন্দময় রঙে।',
    },
  },
  {
    id: 28,
    icon: '🫶',
    title: { en: 'Safe & Cherished', bn: 'নিরাপদ ও স্নেহধন্য' },
    message: {
      en: 'May you always feel protected, respected, and surrounded by genuine affection.',
      bn: 'তুমি যেন সবসময় নিরাপদ, সম্মানিত এবং খাঁটি ভালোবাসায় ঘেরা অনুভব করো।',
    },
  },
  {
    id: 29,
    icon: '🎆',
    title: { en: 'Celebrate Yourself', bn: 'নিজেকে উদযাপন করো' },
    message: {
      en: 'Today is all about celebrating the wonderful person you are becoming, Mitaly.',
      bn: 'আজকের দিনটি শুধুই তোমাকে উদযাপন করার দিন—তুমি যে অসাধারণ মানুষ হয়ে উঠছ তার উৎসব।',
    },
  },
  {
    id: 30,
    icon: '💫',
    title: { en: 'Forever Sham-shine’s Wish', bn: 'শাম-শাইনের চিরন্তন প্রার্থনা' },
    message: {
      en: 'May happiness follow you gently through sixteen and every year that follows.',
      bn: 'ষোলো বছর এবং এর পরের প্রতিটি বছরেই সুখ যেন ছায়ার মতো তোমার সাথে থাকে।',
    },
  },
];

export const LEVEL_9_LETTER = {
  salutation: {
    en: 'Dearest Mitaly,',
    bn: 'প্রিয় মিতালি,',
  },
  body: {
    en: `Happy 16th Birthday! Today is such a bright and special milestone, and I wanted to create something truly magical that reflects even a fraction of how wonderful you are.

I like you for something special, and you are my so close friend. In a world that moves so fast, every little moment with you feels so real because you mean so much to me. Whether it is sharing simple conversations, laughing over little things, or just knowing you are around, I truly care for you from my heart, and having you close feels like my favorite feeling.

As you step into Sweet 16, please never stop dreaming big and believing in your own light. You carry a warmth, kindness, and quiet strength that makes everyone lucky enough to know you feel valued. Keep smiling, keep growing, and remember that no distance or time can ever change the genuine bond we share.

I wish you sparkling health, fearless confidence, unforgettable adventures, success in everything you set your heart to, and a future glowing brighter than all the stars you collected tonight. Enjoy every single moment of your special day!`,
    bn: `শুভ ১৬তম জন্মদিন! আজকের দিনটি ভীষণ উজ্জ্বল আর বিশেষ একটি মাইলফলক, আর তাই আমি তোমার জন্য এমন কিছু জাদুকরী তৈরি করতে চেয়েছি যা তোমার অসাধারণ ব্যক্তিত্বের কিছুটা হলেও প্রকাশ করতে পারে।

আমি তোমাকে বিশেষ এক কারণে ভীষণ পছন্দ করি, আর তুমি আমার অনেক কাছের বন্ধু। এই দ্রুতগতির পৃথিবীতে তোমার সাথে কাটানো প্রতিটি ছোট্ট মুহূর্ত ভীষণ সত্যি আর জীবন্ত লাগে, কারণ তুমি আমার কাছে অনেক বেশি মূল্যবান। সাধারণ কোনো গল্পই হোক, ছোট ছোট বিষয়ে হাসাহাসি হোক, কিংবা শুধু তোমার উপস্থিতিই হোক—আমি মন থেকে তোমার ভীষণ খেয়াল রাখি, আর তোমাকে কাছে পাওয়াটাই আমার সবচেয়ে প্রিয় অনুভূতি।

ষোলো বছরে পা রাখার এই সুন্দর ক্ষণে, কখনো বড় স্বপ্ন দেখা আর নিজের আলোর ওপর বিশ্বাস রাখা থামিও না। তোমার ভেতরের উষ্ণতা, মায়া আর শান্ত শক্তি তোমার আশেপাশের সবাইকে মুগ্ধ করে। সবসময় হাসিখুশি থেকো, এগিয়ে যেও, আর মনে রেখো কোনো দূরত্ব বা সময় কখনো আমাদের এই খাঁটি বন্ধনকে বদলাতে পারবে না।

তোমার জন্য কামনা করি চমৎকার সুস্বাস্থ্য, নির্ভীক আত্মবিশ্বাস, অবিস্মরণীয় সব অ্যাডভেঞ্চার, প্রতিটি লক্ষ্যে সাফল্য আর রাতের আকাশের তারার চেয়েও উজ্জ্বল এক ভবিষ্যৎ। তোমার বিশেষ দিনটির প্রতিটি মুহূর্ত প্রাণভরে উপভোগ করো!`,
  },
  signature: {
    en: 'With all my care and warmest wishes,\nSham-shine',
    bn: 'অফুরন্ত যত্ন ও আন্তরিক শুভেচ্ছাসহ,\nশাম-শাইন',
  },
};

export const LEVEL_10_FINALE = {
  headline: {
    en: 'HAPPY BIRTHDAY, MITALY!',
    bn: 'শুভ জন্মদিন, মিতালি!',
  },
  subBadge: {
    en: 'Celebrating Sweet 16 · Crafted with Love by Sham-shine',
    bn: 'শুভ ১৬তম জন্মদিন উদযাপন · শাম-শাইনের ভালোবাসায় নির্মিত',
  },
  message: {
    en: 'Happy 16th Birthday, Mitaly! May this dazzling year overflow with endless happiness, proud success, blooming good health, thrilling adventures, cherished memories, unshakeable confidence, and a radiant bright future. May your closest best friend always stay by your side, and remember—no distance or time can ever change how special you are.',
    bn: 'শুভ ১৬তম জন্মদিন, মিতালি! তোমার এই ঝলমলে বছরটি ভরে উঠুক অফুরন্ত সুখ, গর্ব করার মতো সাফল্য, চমৎকার সুস্বাস্থ্য, রোমাঞ্চকর অ্যাডভেঞ্চার, মধুর স্মৃতি, অটুট আত্মবিশ্বাস আর এক উজ্জ্বল ভবিষ্যতে। তোমার সবচেয়ে কাছের প্রিয় বন্ধু যেন সবসময় তোমার পাশে থাকে, আর মনে রেখো—কোনো দূরত্ব বা সময় কখনো বদলাতে পারবে না তুমি কতটা বিশেষ।',
  },
  launchFireworks: {
    en: 'Launch Fireworks',
    bn: 'আতশবাজি ওড়াও',
  },
  replay: {
    en: 'Replay Adventure',
    bn: 'আবার শুরু থেকে দেখো',
  },
};
