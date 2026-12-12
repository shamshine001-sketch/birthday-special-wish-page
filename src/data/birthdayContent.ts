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
  name: { en: 'Mitali', bn: 'মিতালি' },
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
    en: "Preparing Mitali's Sweet 16 Adventure",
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
    en: 'Mitali · Sweet 16',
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
    en: "Mitali's Adventure Badges",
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
    en: 'Crafted with heartfelt du’as, warmth, and care by Sham-shine for Mitali',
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
      en: 'Stepped into Mitali’s Sweet 16 Birthday Adventure.',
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
      en: 'Lit every candle on Mitali’s birthday cake and launched fireworks.',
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
      en: '“Just as the crescent lights a quiet sky, your gentle kindness brings calm to every heart lucky enough to know you.” — A hidden starlight prayer from Sham-shine.',
      bn: '“অর্ধচন্দ্র যেমন নীরব আকাশকে আলোকিত করে, তোমার স্নিগ্ধ মায়াও তেমনি সবার মনে শান্তি এনে দেয়।” — শাম-শাইনের গোপন তারার দোয়া।',
    },
  },
  {
    id: 'crown',
    title: { en: 'Sweet 16 Crown Secret', bn: 'ষোড়শী মুকুটের গোপন কথা' },
    note: {
      en: '“Sixteen candles, a heart full of grace, and a quiet brilliance that makes you truly unforgettable.” — Happy 16th Birthday, Mitali!',
      bn: '“ষোলোটি মোমবাতির আলো, কোমল মাধুর্য আর এক অনন্য দীপ্তি তোমাকে সত্যিই অসাধারণ করে তুলেছে।” — শুভ ১৬তম জন্মদিন, মিতালি!',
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
    en: 'May Allah wrap your sixteenth year in divine guidance, tranquil peace (sakinah), gentle protection, and abundant barakah, Mitali.',
    bn: 'আল্লাহ তোমার ১৬তম বছরকে সঠিক হেদায়েত, হৃদয়ের প্রশান্তি (সাকিনাহ), নিরাপদ হেফাজত ও অফুরন্ত বরকতে ভরিয়ে দিন, মিতালি।',
  },
};

export const LEVEL_1_DATA = {
  kicker: {
    en: 'Barakallahu Feeki · Sweet 16 Celebration by Sham-shine',
    bn: 'বারাকাল্লাহু ফিকি · শাম-শাইনের পক্ষ থেকে ১৬তম জন্মদিনের শুভেচ্ছা',
  },
  headline: {
    en: 'Welcome to Your Magical World, Mitali',
    bn: 'তোমার জাদুর জগতে স্বাগতম, মিতালি',
  },
  subheadline: {
    en: 'Ten enchanting chapters, glowing lanterns, and thoughtful surprises await you tonight. Turn on a calming nasheed, choose your favorite cup below, and step into a Sweet 16 journey built just for you.',
    bn: 'দশটি মায়াবী অধ্যায়, সোনালি লণ্ঠনের আলো আর মনের মতো সব চমক অপেক্ষা করছে তোমার জন্য। মিষ্টি নাশিদ চালু করে তোমার প্রিয় পানীয়টি বেছে নাও, আর পা বাড়াও শুধু তোমার জন্য সাজানো ১৬তম জন্মদিনের আসরে।',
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
    en: 'Happy 16th Birthday, Mitali!',
    bn: 'শুভ ১৬তম জন্মদিন, মিতালি!',
  },
  revealBody: {
    en: 'Beyond this golden threshold opens your sixteenth chapter—a fresh doorway leading to gentle adventures, proud milestones, and days that reward your sincere, thoughtful spirit.',
    bn: 'এই সোনালি দুয়ারের ওপারেই উন্মোচিত হচ্ছে তোমার ষোলোতম অধ্যায়—নতুন অভিজ্ঞতা, গর্ব করার মতো সাফল্য আর তোমার সুন্দর মনের উপযোগী আনন্দময় দিনগুলোর এক জাদুকরী সূচনা।',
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
      en: 'May your 16th year wrap every single morning in gentle laughter and pure happiness, Mitali.',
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
      en: 'May you always know the rare comfort of a friend who listens closely, laughs easily with you, and values every small detail.',
      bn: 'সবসময় এমন খাঁটি বন্ধুত্বের উষ্ণতা পেয়ো—যে তোমার কথা মন দিয়ে শোনে, সাথে হাসে এবং প্রতিটি ছোট অনুভূতির মূল্য দেয়।',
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
      en: 'May gentle sincerity surround you every day so your heart always feels understood, protected, and deeply cared for.',
      bn: 'প্রতিদিন ঘিরে থাকুক নির্মল আন্তরিকতা, যেন তোমার মন সবসময় নিরাপদ, সম্মানিত ও পরম যত্নে মোড়া থাকে।',
    },
  },
  {
    id: 10,
    emoji: '🌙',
    boxColor: 'from-amber-500/80 to-rose-500/80',
    ribbonColor: 'bg-white',
    title: { en: 'Gift of a Bright Horizon', bn: 'উজ্জ্বল দিগন্তের উপহার' },
    wish: {
      en: 'Under this crescent sky, step boldly into sixteen—your kindness already lights up every path you walk.',
      bn: 'এই চাঁদের আলোর নিচে সাহসের সাথে ষোলোয় পা রাখো—তোমার মমতা এমনিতেই প্রতিটি পথ আলোকিত করে।',
    },
  },
];

export const LEVEL_4_BUTTERFLIES: BilingualText[] = [
  {
    en: 'You bring a quiet warmth wherever you go, Mitali 🌸',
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
    en: 'Like pastel wings in morning sunlight, your presence softens every heavy hour 💖',
    bn: 'ভোরের রোদে রঙিন প্রজাপতির মতোই তোমার উপস্থিতি যেকোনো ক্লান্ত সময়কে হালকা করে দেয় 💖',
  },
  {
    en: 'You are kinder, stronger, and wiser than you even realize ⭐',
    bn: 'তুমি নিজেও জানো না তুমি কতটা দয়ালু, দৃঢ় আর প্রজ্ঞাবান ⭐',
  },
  {
    en: 'Sharing quiet garden moments with you feels effortlessly refreshing 🦋',
    bn: 'বাগানের শান্ত মুহূর্তগুলো তোমার সাথে ভাগ করে নিলে মনটা সতেজ হয়ে ওঠে 🦋',
  },
  {
    en: 'May your curiosity always lead you to beautiful discoveries 🌷',
    bn: 'তোমার কৌতূহল যেন তোমাকে সবসময় সুন্দর নতুন আবিষ্কারের পথে নিয়ে যায় 🌷',
  },
  {
    en: 'Stay exactly as genuine and radiant as you are today 💫',
    bn: 'আজ তুমি যেমন খাঁটি আর স্নিগ্ধ, চিরদিন ঠিক তেমনই থেকো 💫',
  },
  {
    en: 'Every fluttering petal here carries a gentle prayer for your joy 🌟',
    bn: 'এখানে উড়ে চলা প্রতিটি পাপড়ি তোমার আনন্দের জন্য নীরব দোয়া বয়ে আনছে 🌟',
  },
  {
    en: 'Sham-shine is truly glad to celebrate your Sweet 16 with you 🎉',
    bn: 'তোমার ১৬তম জন্মদিন উদযাপন করতে পেরে শাম-শাইন ভীষণ আনন্দিত 🎉',
  },
];

export const BUTTERFLY_ENVELOPE_MESSAGES: { id: number; label: BilingualText; body: BilingualText }[] = [
  {
    id: 1,
    label: { en: 'Precious Birthday Wish', bn: 'অমূল্য জন্মদিনের শুভেচ্ছা' },
    body: {
      en: 'Happy Birthday, Mitali! Today is a gentle reminder of how wonderfully rare your heart is. May your sixteenth year blossom with unhurried mornings, peaceful thoughts, and every honest wish you quietly carry.',
      bn: 'শুভ জন্মদিন, মিতালি! আজকের দিনটি যেন মনে করিয়ে দেয় তোমার মনটি কতটা বিরল ও সুন্দর। তোমার ষোলোতম বছর ভরে উঠুক স্নিগ্ধ সকাল, প্রশান্ত ভাবনা আর মনের নীরব প্রতিটি সত্যি কামনায়।',
    },
  },
  {
    id: 2,
    label: { en: 'Favorite Memories', bn: 'প্রিয় সব স্মৃতি' },
    body: {
      en: 'Simple talks and spontaneous laughs with you stay tucked in memory like pressed petals inside a favorite book. Thank you for turning everyday conversations into moments I always look forward to.',
      bn: 'তোমার সাথে সহজ গল্প আর হঠাৎ হেসে ওঠা মুহূর্তগুলো প্রিয় বইয়ের পাতায় রাখা ফুলের পাপড়ির মতো স্মৃতিতে থেকে যায়। সাধারণ আলাপগুলোকেও এত সুন্দর করে তোলার জন্য ধন্যবাদ।',
    },
  },
  {
    id: 3,
    label: { en: 'Closest Best Friend', bn: 'সবচেয়ে কাছের প্রিয় বন্ধু' },
    body: {
      en: 'There is a rare peace in knowing someone sees your true self and stands beside you with patience and respect. You hold a deeply trusted place in my life—a loyal friendship built on sincerity that never fades.',
      bn: 'এমন একজন মানুষ পাশে থাকা, যে তোমাকে মন থেকে বোঝে এবং শ্রদ্ধা ও ধৈর্যের সাথে সাথে থাকে—এ এক অসাধারণ প্রশান্তি। আমার জীবনে তোমার জায়গাটি গভীর ভরসার, যা আন্তরিকতা ও বিশ্বাসে অটুট থাকবে।',
    },
  },
  {
    id: 4,
    label: { en: 'Candlelight Blessing', bn: 'মোমবাতির আলোর আশীর্বাদ' },
    body: {
      en: 'As you blow out the candles today, may every hidden worry drift away effortlessly while fresh ease, bright confidence, and warm blessings gather around your next chapter.',
      bn: 'আজ যখন মোমবাতিগুলো ফুঁ দিয়ে নেভাবে, তোমার সব দুশ্চিন্তা যেন বাতাসে মিলিয়ে যায় আর সামনের অধ্যায়ে সহজতা, আত্মবিশ্বাস ও সুন্দর সব আশীর্বাদ এসে জড়ো হয়।',
    },
  },
];

export const LEVEL_5_BALLOONS: BilingualText[] = [
  {
    en: 'Floating high like pastel clouds—may your heart stay light and carefree 💕',
    bn: 'রঙিন মেঘের মতোই তোমার মন যেন সবসময় হালকা আর নির্ভাবনা থাকে 💕',
  },
  {
    en: 'May soft laughter greet you in the middle of ordinary afternoons ✨',
    bn: 'সাধারণ কোনো বিকেলেও যেন মধুর হাসি এসে তোমার মন ভালো করে দেয় ✨',
  },
  {
    en: 'Every petal in this sky celebrates how gentle and thoughtful you are 🌸',
    bn: 'আকাশের প্রতিটি ফুলের পাপড়ি তোমার কোমল ও মায়াবী মনের উৎসব করছে 🌸',
  },
  {
    en: 'You deserve kindness that feels effortless, warm, and completely genuine 💫',
    bn: 'তুমি এমন আন্তরিকতার যোগ্য যা সহজ, উষ্ণ এবং একদম খাঁটি 💫',
  },
  {
    en: 'Let every sunrise bring quiet confidence in the person you are becoming 🌙',
    bn: 'প্রতিটি ভোর যেন তোমাকে নিজের সুন্দর ব্যক্তিত্বের ওপর শান্ত আত্মবিশ্বাস দেয় 🌙',
  },
  {
    en: 'May patience and sweet ease guide every exam, goal, and dream ahead ⭐',
    bn: 'সামনের প্রতিটি লক্ষ্য, পরীক্ষা ও স্বপ্নে ধৈর্য আর সহজ সাফল্য তোমার সঙ্গী হোক ⭐',
  },
  {
    en: 'Warm tea, golden sunsets, and calm evenings—may you enjoy them all ☕',
    bn: 'উষ্ণ চা, সোনালি গোধূলি আর প্রশান্ত সন্ধ্যা—জীবনের প্রতিটি মিষ্টি রঙ উপভোগ করো ☕',
  },
  {
    en: 'Wherever the breeze carries you at 16, may grace go right beside you 🌷',
    bn: 'ষোলো বছরের বাতাস তোমাকে যেখানেই নিয়ে যাক, মাধুর্য যেন তোমার পাশে থাকে 🌷',
  },
  {
    en: 'A faithful friend is always praying quietly for your peace and safety 🤍',
    bn: 'একজন বিশ্বস্ত বন্ধু সবসময় নীরবে তোমার শান্তি ও নিরাপত্তার দোয়া করে যায় 🤍',
  },
  {
    en: 'May shared smiles and honest trust keep our bond warm through every season 💞',
    bn: 'ভাগ করে নেওয়া হাসি আর খাঁটি বিশ্বাস প্রতিটি ঋতুতে আমাদের বন্ধনকে উষ্ণ রাখুক 💞',
  },
  {
    en: 'Celebrate sixteen slowly—soak in every tiny joy of this milestone day 🎉',
    bn: 'ষোলো বছরকে ধীরে ধীরে উপভোগ করো—এই বিশেষ দিনের প্রতিটি ছোট আনন্দ বুকে রেখো 🎉',
  },
  {
    en: 'Your calm voice and thoughtful spirit make talking to you pure comfort 🎀',
    bn: 'তোমার শান্ত কণ্ঠ আর সুন্দর মন তোমার সাথে কথা বলাকে ভীষণ আরামদায়ক করে তোলে 🎀',
  },
  {
    en: 'May Allah protect your smile and bless every road waiting ahead of you 🤲',
    bn: 'আল্লাহ তোমার হাসিকে নিরাপদ রাখুন এবং সামনের প্রতিটি পথে বরকত দান করুন 🤲',
  },
];

export const LEVEL_6_STARS: { id: number; x: number; y: number; title: BilingualText; message: BilingualText }[] = [
  {
    id: 1,
    x: 18,
    y: 34,
    title: { en: 'Star of Dawn', bn: 'ভোরের তারা' },
    message: {
      en: 'As the dawn star greets a quiet sky, may every morning of your 16th year wake you with gentle hope and grateful peace.',
      bn: 'ভোরের তারা যেমন শান্ত আকাশকে স্বাগত জানায়, তোমার ১৬তম বছরের প্রতিটি সকালও যেন আশা ও প্রশান্তিতে শুরু হয়।',
    },
  },
  {
    id: 2,
    x: 37,
    y: 20,
    title: { en: 'Star of Courage', bn: 'সাহসের তারা' },
    message: {
      en: 'Even on cloudy nights, stars never stop shining—trust your quiet strength whenever you chase a bold new dream.',
      bn: 'মেঘলা রাতেও তারা আলো ছড়ানো থামায় না—বড় কোনো স্বপ্নের পথে হাঁটার সময় নিজের শান্ত শক্তির ওপর ভরসা রেখো।',
    },
  },
  {
    id: 3,
    x: 54,
    y: 44,
    title: { en: 'Star of Closeness', bn: 'হৃদয়ের নৈকট্যের তারা' },
    message: {
      en: 'Among millions of constellations, some souls feel unmistakably familiar—thank you for bringing warmth and honesty into my sky, Mitali.',
      bn: 'অসংখ্য তারার ভিড়েও কিছু মানুষ নিজের আকাশের সবচেয়ে আপন আলো হয়ে থাকে—আমার আকাশে সেই উষ্ণতা আনার জন্য ধন্যবাদ, মিতালি।',
    },
  },
  {
    id: 4,
    x: 73,
    y: 24,
    title: { en: 'Star of Wonder', bn: 'বিস্ময়ের তারা' },
    message: {
      en: 'May unexpected discoveries, inspiring books, and joyful places keep your eyes bright with curiosity all year long.',
      bn: 'অপ্রত্যাশিত সুন্দর অভিজ্ঞতা, প্রিয় বই আর নতুন সব জায়গা সারাবছর তোমার চোখে কৌতূহলের ঝিলিক ধরে রাখুক।',
    },
  },
  {
    id: 5,
    x: 84,
    y: 52,
    title: { en: 'Star of Forever', bn: 'চিরন্তন শুভেচ্ছার তারা' },
    message: {
      en: 'Under this midnight canopy, Sham-shine leaves one steady wish: may tranquility and sincere affection always stay beside you.',
      bn: 'এই মধ্যরাতের আকাশের নিচে শাম-শাইনের একটাই স্থির প্রার্থনা—প্রশান্তি ও খাঁটি মমতা যেন সবসময় তোমার সাথে থাকে।',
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
    title: { en: 'Deeply Appreciated', bn: 'গভীর সম্মান ও মমতা' },
    message: {
      en: 'Your thoughtful words and warm presence make a bigger difference than you could ever guess.',
      bn: 'তোমার সুন্দর কথা আর স্নিগ্ধ উপস্থিতি মানুষের মনে তুমি ভাবো তার চেয়েও বড় ছাপ ফেলে।',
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
    title: { en: 'Steady Support', bn: 'সবসময় পাশে থাকা' },
    message: {
      en: 'Through busy weeks and quiet days alike, someone is faithfully cheering for your success.',
      bn: 'ব্যস্ত কিংবা শান্ত সব দিনেই একজন শুভাকাঙ্ক্ষী নীরবে তোমার সাফল্য কামনা করে যাচ্ছে।',
    },
  },
  {
    id: 12,
    icon: '👑',
    title: { en: 'Crowned with Confidence', bn: 'আত্মবিশ্বাসের মুকুট' },
    message: {
      en: 'Hold your head high, Mitali; you are worthy of every wonderful thing life offers.',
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
      en: 'Like a jewel shaped by quiet grace, your genuine kindness stands out effortlessly.',
      bn: 'শান্ত মাধুর্যে গড়া রত্নের মতোই তোমার খাঁটি দয়া ও ভদ্রতা আলাদাভাবে উজ্জ্বল হয়ে থাকে।',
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
    title: { en: 'Vibrant Vitality', bn: 'সতেজ প্রাণশক্তি' },
    message: {
      en: 'Wishing you restful sleep, rosy cheeks, and fresh vitality every week of your sixteenth year.',
      bn: 'তোমার ষোলোতম বছরের প্রতিটি সপ্তাহে কামনা করি শান্তির ঘুম আর সতেজ প্রাণচঞ্চলতা।',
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
      en: 'Do not rush growing up when today itself holds so much sweetness waiting to be savored.',
      bn: 'খুব তাড়াহুড়ো করে বড় হওয়ার চেয়ে আজকের এই সুন্দর দিনগুলোকে প্রাণভরে উপভোগ করো।',
    },
  },
  {
    id: 21,
    icon: '💞',
    title: { en: 'True Companionship', bn: 'খাঁটি সঙ্গ' },
    message: {
      en: 'May honest companionship walk alongside you through quiet talks and shared milestones.',
      bn: 'নীরব আলাপ আর জীবনের সুন্দর মাইলফলকগুলোতে খাঁটি বন্ধুত্ব সবসময় তোমার সঙ্গী হোক।',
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
      en: 'Warm pastries, rainy-day playlists, and sunlit pauses—may tiny delights sweeten every week.',
      bn: 'মিষ্টি কেক, বৃষ্টির দিনের প্রিয় সুর আর রোদেলা বিরতি—ছোট্ট আনন্দগুলো প্রতিটি সপ্তাহ মধুর করুক।',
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
      en: 'Today is all about celebrating the wonderful person you are becoming, Mitali.',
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
    en: 'Dearest Mitali,',
    bn: 'প্রিয় মিতালি,',
  },
  body: {
    en: `Happy 16th Birthday! Standing at the threshold of sixteen is such a bright, once-in-a-lifetime milestone, and I wanted to craft a quiet, glowing keepsake that mirrors a small fraction of how remarkable you are.

There is an effortless sincerity in the way you speak, listen, and care—something so genuine that ordinary days naturally brighten whenever you are part of them. Whether we are trading small jokes, talking about everyday things, or simply sharing a peaceful silence, your presence carries a warmth I deeply treasure.

As this new chapter unfolds, please keep trusting your quiet courage and tender heart. You leave a trace of kindness everywhere you go, making people feel heard and appreciated without even trying. Keep growing at your own graceful pace, knowing you hold a truly irreplaceable place of affection and loyalty.

May Allah wrap your sixteenth year in tranquil faith, vibrant health, proud achievements, and mornings full of barakah. Enjoy every glowing heartbeat of your Sweet 16!`,
    bn: `শুভ ১৬তম জন্মদিন! ষোলো বছরে পা রাখার এই উজ্জ্বল ক্ষণটি জীবনের এক অনন্য মাইলফলক, আর তাই তোমার জন্য এমন একটি শান্ত, আলোকিত স্মৃতিচিহ্ন তৈরি করতে চেয়েছি যা তোমার সুন্দর ব্যক্তিত্বের কিছুটা হলেও তুলে ধরতে পারে।

তোমার কথা বলা, মন দিয়ে শোনা আর যত্ন নেওয়ার মাঝে এমন এক সহজ আন্তরিকতা আছে যা সাধারণ দিনগুলোকেও অনায়াসে আলোকিত করে তোলে। ছোট ছোট হাসি-ঠাট্টাই হোক, দৈনন্দিন গল্প হোক কিংবা নীরব প্রশান্তি—তোমার উপস্থিতি সবসময় হৃদয়ে গভীর মমতা ছড়িয়ে দেয়।

এই নতুন অধ্যায় যত এগিয়ে যাবে, নিজের শান্ত সাহস আর কোমল মনের ওপর বিশ্বাস রেখো। তুমি অজান্তেই তোমার মায়া ও ভদ্রতা দিয়ে চারপাশের মানুষদের মন ছুঁয়ে যাও। নিজের সুন্দর ছন্দে এগিয়ে চলো—জেনো তোমার জন্য সবসময় অটুট স্নেহ ও বিশ্বস্ততা রয়েছে।

আল্লাহ তোমার ষোলোতম বছরটিকে প্রশান্ত ইমান, সুস্বাস্থ্য, গর্বের সাফল্য আর বরকতময় সকালে ভরিয়ে দিন। তোমার ১৬তম জন্মদিনের প্রতিটি সুন্দর মুহূর্ত প্রাণভরে উপভোগ করো!`,
  },
  signature: {
    en: 'With sincere care and warmest du’as,\nSham-shine',
    bn: 'অকৃত্রিম যত্ন ও আন্তরিক দোয়াসহ,\nশাম-শাইন',
  },
};

export const LEVEL_10_FINALE = {
  headline: {
    en: 'HAPPY BIRTHDAY, MITALI!',
    bn: 'শুভ জন্মদিন, মিতালি!',
  },
  subBadge: {
    en: 'Celebrating Sweet 16 · Crafted with Love by Sham-shine',
    bn: 'শুভ ১৬তম জন্মদিন উদযাপন · শাম-শাইনের ভালোবাসায় নির্মিত',
  },
  message: {
    en: 'Cheers to sixteen radiant years, Mitali! Every badge you unlocked, candle you lit, and star you gathered tonight celebrates the light you bring into the world. Scroll just below to open five dedicated keepsake letters crafted for your heart.',
    bn: 'ষোলো বছরের এই ঝলমলে উদযাপনে অভিনন্দন, মিতালি! আজ রাতে খোলা প্রতিটি ব্যাজ, জ্বালানো মোমবাতি আর সংগ্রহ করা তারা তোমার জীবনের আলোরই প্রতিফলন। নিচেই অপেক্ষা করছে শুধু তোমার জন্য লেখা পাঁচটি বিশেষ সমাপনী চিঠি।',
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

export const CHAPTER_DUAS: Record<number, BilingualText> = {
  1: {
    en: 'Du’a: Allahumma barik laha — May Allah place barakah in your time, your smile, and your steps.',
    bn: 'দোয়া: আল্লাহুম্মা বারিক লাহা — আল্লাহ তোমার সময়, হাসি ও প্রতিটি পদক্ষেপে বরকত দান করুন।',
  },
  2: {
    en: 'Du’a: Rabbi yassir wa la tu’assir — May Allah make every doorway ahead effortless and filled with goodness.',
    bn: 'দোয়া: রাব্বি ইয়াসসির ওয়া লা তুয়াসসির — আল্লাহ সামনের প্রতিটি দুয়ার তোমার জন্য সহজ ও কল্যাণময় করুন।',
  },
  3: {
    en: 'Du’a: May every blessing Allah sends you bring contentment to your heart and light to your home.',
    bn: 'দোয়া: আল্লাহর দেওয়া প্রতিটি নেয়ামত যেন তোমার মনে তৃপ্তি আর ঘরে আলো নিয়ে আসে।',
  },
  4: {
    en: 'Du’a: Ya Salam — May the Source of Peace keep your spirit serene and shielded from unseen harm.',
    bn: 'দোয়া: ইয়া সালাম — পরম শান্তিময় আল্লাহ তোমার মনকে প্রশান্ত রাখুন ও সব অদৃশ্য ক্ষতি থেকে রক্ষা করুন।',
  },
  5: {
    en: 'Du’a: May Allah surround your laughter with sincere, righteous companionship wherever you go.',
    bn: 'দোয়া: তুমি যেখানেই থাকো, আল্লাহ তোমার পাশে সৎ ও আন্তরিক মানুষের সঙ্গ মিলিয়ে দিন।',
  },
  6: {
    en: 'Du’a: Rabbana atina fid-dunya hasanah — May your nights hold calm and your days hold clear guidance.',
    bn: 'দোয়া: রাব্বানা আতিনা ফিদ্-দুনিয়া হাসানাহ — তোমার রাতগুলো হোক প্রশান্তির এবং দিনগুলো সঠিক পথের দিশায় উজ্জ্বল।',
  },
  7: {
    en: 'Du’a: Alhamdulillah — May gratitude turn every small blessing in your sixteenth year into lasting abundance.',
    bn: 'দোয়া: আলহামদুলিল্লাহ — কৃতজ্ঞতা যেন তোমার ষোলোতম বছরের প্রতিটি ছোট অনুগ্রহকে অফুরন্ত বরকতে পরিণত করে।',
  },
  8: {
    en: 'Du’a: Allahumma atil umraha fi ta’atik — May Allah grant you long, healthy years filled with grace and joy.',
    bn: 'দোয়া: আল্লাহ তোমার জীবনকে সুস্থতা, মাধুর্য ও কল্যাণময় দীর্ঘায়ু দান করুন।',
  },
  9: {
    en: 'Du’a: Allahumma ihdina siratal mustaqim — May divine light guide every quiet decision your heart makes.',
    bn: 'দোয়া: আল্লাহুম্মা ইহদিনা সিরাতাল মুস্তাকিম — তোমার মনের প্রতিটি নীরব সিদ্ধান্তে আল্লাহর নূর পথ দেখাক।',
  },
  10: {
    en: 'Du’a: Fi amanillah — Placed gently under Allah’s loving protection, peace, and mercy always.',
    bn: 'দোয়া: ফি আমানিল্লাহ — সর্বদা আল্লাহর পরম হেফাজত, শান্তি ও রহমতের ছায়ায় নিরাপদ থেকো।',
  },
};

export const FINAL_SECRET_MESSAGE = {
  kicker: {
    en: 'Final Secret Feeling · Kept Silently Inside',
    bn: 'শেষ গোপন অনুভূতি · নীরবে হৃদয়ে রাখা',
  },
  title: {
    en: 'One Quiet Feeling for Mitali',
    bn: 'মিতালির জন্য আমার নীরব অনুভূতি',
  },
  paragraphs: {
    en: [
      'You are someone truly special in my life—yet exactly how special you are is something I could never fully put into words for you. Wherever you go and however you live, there are always heartfelt prayers and warm wishes for you. Go far in life, and quietly build your own place in this world.',
      'All I softly feel inside is this: may the beautiful relationships already woven around your life—and any new companionship or friendship ahead—always be ones that truly suit you and allow everyone together to be well and happy. This is not any condition or demand placed upon you; it is only a quiet feeling resting in my heart.',
      'Perhaps distance too will stay just as time leaves it—perhaps there will be no conversations or meetings ahead, and distance may simply remain distance. Beyond this, there is nothing more; these are only my secret feelings. Everything spoken or left unspoken remains locked forever inside my heart.',
    ],
    bn: [
      'তুমি আমার জীবনের এমন একজন স্পেশাল মানুষ, কিন্তু ঠিক কতটা স্পেশাল—সেটা কখনোই তোমাকে পুরোপুরি বলে বোঝাতে পারিনি। যেখানেই যাও, যেভাবেই থাকো—তোমার জন্য সবসময় অনেক দোয়া আর শুভকামনা। অনেক দূর এগিয়ে যাও জীবনে, নিজের জায়গাটা নিজেই তৈরি করে নাও।',
      'শুধু এইটুকুই অনুভব করি—তোমার সাথে জড়িয়ে থাকা সুন্দর সম্পর্কগুলো, আর নতুন কোনো সম্পর্ক বা বন্ধুত্বের ক্ষেত্রেও যেন এমন কিছু হয় যা তোমার সাথে মানায় এবং যেখানে সবাই মিলে ভালো ও খুশি থাকা যায়—এটা কোনো কথা বা শর্ত না, শুধুই মনের ভেতরের একটা নীরব অনুভূতি।',
      'দূরত্বের বিষয়টাও হয়তো সময়ের সাথে এমনই থেকে যাবে—হয়তো আর পরবর্তীতে কোনো কথা হবে না বা দেখা হবে না, দূরত্বটা দূরত্বের মতোই বজায় থাক। এর বাইরে আর তেমন কিছু না; এগুলো শুধুই আমার গোপন অনুভূতি। যা বলেছি বা বলিনি—সবই আমার হৃদয়ের ভেতর চিরতরে লক করা থাকলো।',
    ],
  },
  closingSeal: {
    en: 'Locked forever inside the heart · Fi Amanillah',
    bn: 'হৃদয়ের ভেতর চিরতরে লক করা থাকলো · ফি আমানিল্লাহ',
  },
};
