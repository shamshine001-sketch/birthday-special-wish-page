import { BilingualText, LEVEL_NAMES } from './birthdayContent';

export interface GuidedWorkflowStep {
  stepNumber: number;
  title: BilingualText;
  description: BilingualText;
  instructions: BilingualText;
  actionHint: BilingualText;
  icon: string;
}

export const GUIDED_WORKFLOW_STEPS: GuidedWorkflowStep[] = [
  {
    stepNumber: 1,
    title: LEVEL_NAMES[0],
    description: {
      en: 'Begin Mitali’s Sweet 16 journey with Bismillah, the permanent welcome portrait, and your first simple pick.',
      bn: 'বিসমিল্লাহ, স্থায়ী স্বাগত ছবি এবং প্রথম সহজ পছন্দের মাধ্যমে মিতালির ১৬তম জন্মদিনের যাত্রা শুরু করুন।',
    },
    instructions: {
      en: 'Choose Tea or Coffee in Quick Pick (1 of 3), then click "Start the Surprise" to enter the adventure.',
      bn: 'সহজ পছন্দ (১/৩) থেকে চা অথবা কফি বেছে নিন, তারপর "সারপ্রাইজ শুরু করো" বাটনে ক্লিক করুন।',
    },
    actionHint: {
      en: 'Optional: Tap the Sweet 16 crown 3 times for a hidden du’a note, or open the Keepsake Photo Gallery.',
      bn: 'ঐচ্ছিক: গোপন দোয়ার জন্য মুকুটে ৩ বার ট্যাপ করুন অথবা ফটো গ্যালারি দেখুন।',
    },
    icon: '✨',
  },
  {
    stepNumber: 2,
    title: LEVEL_NAMES[1],
    description: {
      en: 'Unlock the glowing enchanted 3D doorway leading into Mitali’s sixteenth year.',
      bn: 'মিতালির ১৬তম বছরের জগতে প্রবেশের জন্য উজ্জ্বল জাদুর দরজাটি খুলুন।',
    },
    instructions: {
      en: 'Tap the arched golden door to swing it open and reveal the birthday greeting, then continue.',
      bn: 'জন্মদিনের শুভেচ্ছা দেখতে সোনালি খিলানযুক্ত দরজায় ট্যাপ করে সেটি খুলুন এবং পরবর্তী পর্বে যান।',
    },
    actionHint: {
      en: 'Wait for the door light reveal before advancing to the Gift Kingdom.',
      bn: 'উপহারের রাজ্যে যাওয়ার আগে দরজার ভেতরের বার্তাটি পড়ে নিন।',
    },
    icon: '🚪',
  },
  {
    stepNumber: 3,
    title: LEVEL_NAMES[2],
    description: {
      en: 'Unwrap 10 thoughtful birthday gift boxes filled with wishes from Sham-shine.',
      bn: 'শাম-শাইনের পাঠানো শুভেচ্ছায় ভরা ১০টি জন্মদিনের উপহারের বাক্স খুলুন।',
    },
    instructions: {
      en: 'Tap all 10 gift boxes one by one to reveal each hidden birthday wish and unlock the Royal Gift Collector badge.',
      bn: 'প্রতিটি শুভেচ্ছা দেখতে এক এক করে ১০টি গিফট বক্সেই ট্যাপ করুন এবং ব্যাজ আনলক করুন।',
    },
    actionHint: {
      en: 'Your progress bar tracks how many of the 10 boxes are unwrapped.',
      bn: 'উপরের প্রগ্রেস বারে কতগুলো বাক্স খোলা হয়েছে তা দেখা যাবে।',
    },
    icon: '🎁',
  },
  {
    stepNumber: 4,
    title: LEVEL_NAMES[3],
    description: {
      en: 'Catch fluttering garden butterflies carrying sweet compliments and heart envelopes.',
      bn: 'মিষ্টি প্রশংসা ও চিঠির খাম নিয়ে উড়ে বেড়ানো বাগানের প্রজাপতি ধরুন।',
    },
    instructions: {
      en: 'Tap 6 butterflies smoothly flying across the garden to catch them and unlock the next chapter.',
      bn: 'বাগানে উড়ন্ত প্রজাপতিগুলোর মধ্যে ৬টি ট্যাপ করে ধরুন এবং পরবর্তী পর্বে এগিয়ে যান।',
    },
    actionHint: {
      en: 'Watch the sliding wish envelopes appear as you catch butterflies.',
      bn: 'প্রজাপতি ধরার সাথে সাথে পাশে ভেসে আসা শুভেচ্ছার খামগুলো পড়তে পারেন।',
    },
    icon: '🦋',
  },
  {
    stepNumber: 5,
    title: LEVEL_NAMES[4],
    description: {
      en: 'Pop drifting birthday balloons to release flower petals and hidden wishes.',
      bn: 'ভাসমান জন্মদিনের বেলুন ফাটিয়ে ফুলের পাপড়ি ও লুকানো শুভেচ্ছা দেখুন।',
    },
    instructions: {
      en: 'Pop at least 7 floating balloons (or use "Pop All" if available) to reveal their blossom cards.',
      bn: 'কমপক্ষে ৭টি ভাসমান বেলুন ফাটান (অথবা সব একসাথে ফাটিয়ে) ভেতরের শুভেচ্ছা কার্ড পড়ুন।',
    },
    actionHint: {
      en: 'Every balloon drifts gently across the sky with glowing trails.',
      bn: 'প্রতিটি বেলুন আকাশে উজ্জ্বল আলোর রেখা ছড়িয়ে ভেসে বেড়ায়।',
    },
    icon: '🎈',
  },
  {
    stepNumber: 6,
    title: LEVEL_NAMES[5],
    description: {
      en: 'Gather five glowing constellation stars and share your favorite flowers.',
      bn: 'রাতের আকাশের ৫টি উজ্জ্বল তারা সংগ্রহ করুন এবং পছন্দের ফুল বেছে নিন।',
    },
    instructions: {
      en: 'Tap all 5 glowing stars in the sky to read their typewriter messages, then select your favorite flowers in Quick Pick (2 of 3).',
      bn: 'আকাশের ৫টি তারায় ট্যাপ করে বার্তা পড়ুন, তারপর সহজ পছন্দ (২/৩) থেকে আপনার প্রিয় ফুল নির্বাচন করুন।',
    },
    actionHint: {
      en: 'Optional: Tap the crescent moon in the night sky for a hidden Easter egg.',
      bn: 'ঐচ্ছিক: গোপন বার্তার জন্য রাতের আকাশের অর্ধচন্দ্রে ট্যাপ করতে পারেন।',
    },
    icon: '⭐',
  },
  {
    stepNumber: 7,
    title: LEVEL_NAMES[6],
    description: {
      en: 'Unlock the royal treasure chest holding 30 curated birthday wishes.',
      bn: '৩০টি বাছাইকৃত জন্মদিনের শুভেচ্ছায় ভরা গুপ্তধনের সিন্দুক খুলুন।',
    },
    instructions: {
      en: 'Tap "Open the Treasure Chest", then explore all 30 wishes using the Featured Spotlight or category range tabs.',
      bn: '"গুপ্তধনের সিন্দুক খোলো" বাটনে ট্যাপ করুন, তারপর স্পটলাইট ও রেঞ্জ ট্যাব দিয়ে ৩০টি শুভেচ্ছা দেখুন।',
    },
    actionHint: {
      en: 'Use Prev / Next or tabs (1–10, 11–20, 21–30) to browse comfortably.',
      bn: 'সহজে দেখতে আগের/পরের বাটন অথবা ১–১০, ১১–২০, ২১–৩০ ট্যাব ব্যবহার করুন।',
    },
    icon: '👑',
  },
  {
    stepNumber: 8,
    title: LEVEL_NAMES[7],
    description: {
      en: 'Light all 16 candles on Mitali’s Sweet 16 birthday cake and make a wish.',
      bn: 'মিতালির ১৬তম জন্মদিনের কেকের সব ১৬টি মোমবাতি জ্বালিয়ে ইচ্ছা প্রকাশ করুন।',
    },
    instructions: {
      en: 'Light every one of the 16 candles (individually or via "Light All 16 Candles"), then tap or blow gently to extinguish them.',
      bn: 'কেকের ১৬টি মোমবাতিই জ্বালান (একটি করে বা "সব মোমবাতি জ্বালাও"), এরপর ট্যাপ বা ফুঁ দিয়ে নিভিয়ে দিন।',
    },
    actionHint: {
      en: 'Notice the cheering celebration and realistic smoke wisps when candles go out.',
      bn: 'মোমবাতি নেভানোর পর উৎসবের দৃশ্য ও হালকা ধোঁয়ার অ্যানিমেশন উপভোগ করুন।',
    },
    icon: '🎂',
  },
  {
    stepNumber: 9,
    title: LEVEL_NAMES[8],
    description: {
      en: 'Break the golden wax seal on Sham-shine’s personal birthday letter.',
      bn: 'শাম-শাইনের লেখা বিশেষ জন্মদিনের চিঠির সিলমোহর খুলুন।',
    },
    instructions: {
      en: 'Tap the sealed envelope to open the letter and read it as it types out smoothly (use Replay or Show Full Letter anytime).',
      bn: 'খামে ট্যাপ করে চিঠিটি খুলুন এবং টাইপরাইটার অ্যানিমেশনে পুরো চিঠিটি পড়ুন।',
    },
    actionHint: {
      en: 'This unlocks the final celebration chapter ahead.',
      bn: 'চিঠিটি পড়া শেষ হলেই সমাপনী মহোৎসবের অধ্যায় খুলে যাবে।',
    },
    icon: '💌',
  },
  {
    stepNumber: 10,
    title: LEVEL_NAMES[9],
    description: {
      en: 'Finish your final choice to unlock fireworks, photo gallery memories, 5 closing letters, and the secret note.',
      bn: 'শেষ পছন্দটি বেছে নিয়ে আতশবাজি, ফটো গ্যালারি, ৫টি সমাপনী চিঠি ও গোপন অনুভূতি দেখুন।',
    },
    instructions: {
      en: 'Select your everyday favorites in Quick Pick (3 of 3) and click "Finish & Celebrate", then scroll through the gallery and 5 themed letters below.',
      bn: 'সহজ পছন্দ (৩/৩) বেছে নিয়ে "সম্পন্ন করে উদযাপন দেখো" বাটনে ক্লিক করুন এবং নিচের গ্যালারি ও ৫টি চিঠি পড়ুন।',
    },
    actionHint: {
      en: 'Once you have reviewed everything, click "Complete Guide" below to finish.',
      bn: 'সবকিছু দেখা হয়ে গেলে নিচের "গাইড সম্পন্ন করুন" বাটনে ক্লিক করুন।',
    },
    icon: '🎆',
  },
];
