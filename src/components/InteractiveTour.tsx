import React, { useEffect } from 'react';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Compass,
  HeartHandshake,
  Move,
  Navigation,
  Sparkles,
  X,
} from 'lucide-react';
import { Lang } from '../data/birthdayContent';

interface InteractiveTourProps {
  isOpen: boolean;
  stepIndex: number;
  currentLevel: number;
  lang: Lang;
  onStepChange: (nextIndex: number) => void;
  onClose: () => void;
}

interface TourStep {
  id: string;
  targetArea: { en: string; bn: string };
  title: { en: string; bn: string };
  description: { en: string; bn: string };
  nextTip: { en: string; bn: string };
  icon: React.ReactNode;
}

const TOUR_STEPS: TourStep[] = [
  {
    id: 'welcome-flow',
    targetArea: { en: 'Step 1 · Start Here', bn: 'ধাপ ১ · এখান থেকে শুরু' },
    title: {
      en: 'Pick a Simple Favorite & Begin',
      bn: 'সহজ একটি পছন্দ বেছে নিয়ে শুরু করুন',
    },
    description: {
      en: 'Choose Tea or Coffee on the welcome card, then tap "Start the Surprise" to unlock your birthday journey.',
      bn: 'ওয়েলকাম কার্ডে চা বা কফির একটি পছন্দ বেছে নিন, তারপর সারপ্রাইজ যাত্রা শুরু করতে বাটনে ট্যাপ করুন।',
    },
    nextTip: {
      en: 'You can switch English / বাংলা anytime from the top bar.',
      bn: 'উপরের বার থেকে যেকোনো সময় বাংলা বা English বদলাতে পারবেন।',
    },
    icon: <Sparkles className="h-4 w-4 text-amber-200" />,
  },
  {
    id: 'floating-music',
    targetArea: { en: 'Floating Player Bar', bn: 'ভাসমান মিউজিক বার' },
    title: {
      en: 'Drag the Music Bar Anywhere',
      bn: 'মিউজিক বারটি যেকোনো জায়গায় সরান',
    },
    description: {
      en: 'Touch or drag the Nasheed player bar by its handle to place it anywhere on screen, or tap Play / Next to switch soothing tracks.',
      bn: 'হ্যান্ডেল ধরে নাশিদ প্লেয়ারটি স্ক্রিনের যেকোনো জায়গায় টেনে রাখুন, আর প্লে বা নেক্সট দিয়ে সুর বদলান।',
    },
    nextTip: {
      en: 'Use the sound icon in the header anytime to mute tap effects.',
      bn: 'হেডারের সাউন্ড আইকন দিয়ে ট্যাপের শব্দ অন বা অফ করতে পারবেন।',
    },
    icon: <Move className="h-4 w-4 text-amber-200" />,
  },
  {
    id: 'chapter-navigation',
    targetArea: { en: 'Top Progress & Controls', bn: 'উপরের প্রগ্রেস ও নেভিগেশন' },
    title: {
      en: 'Move Through Chapters Easily',
      bn: 'সহজে প্রতিটি অধ্যায়ে এগিয়ে যান',
    },
    description: {
      en: 'Complete each chapter’s activity to unlock the Continue button. Already unlocked chapters stay clickable in the top progress dots.',
      bn: 'প্রতিটি অধ্যায়ের ছোট কাজ শেষ করলেই পরের অধ্যায় খুলবে। আগে খোলা অধ্যায়ে উপরের ডট বা ব্যাক বাটনে ফিরতে পারবেন।',
    },
    nextTip: {
      en: 'Each chapter also carries a quiet du’a for Mitaly right below the card.',
      bn: 'প্রতিটি অধ্যায়ের নিচে মিতালির জন্য একটি সুন্দর দোয়া রয়েছে।',
    },
    icon: <Navigation className="h-4 w-4 text-amber-200" />,
  },
  {
    id: 'interactive-stages',
    targetArea: { en: 'Chapters 2 to 9', bn: 'অধ্যায় ২ থেকে ৯' },
    title: {
      en: 'Play & Reveal Every Surprise',
      bn: 'খেলে প্রতিটি সারপ্রাইজ খুলুন',
    },
    description: {
      en: 'Open the enchanted door, unwrap 10 gifts, catch butterflies, pop balloons, tap glowing stars (plus Quick Pick #2), and light the cake candles.',
      bn: 'দরজা খুলুন, ১০টি উপহার, প্রজাপতি, বেলুন, ঝরে পড়া তারা (সাথে পছন্দ #২) ও কেকের মোমবাতি জ্বালিয়ে এগিয়ে যান।',
    },
    nextTip: {
      en: 'No typing needed—everything works with quick taps and simple choices.',
      bn: 'কোনো কিছু টাইপ করতে হবে না—শুধু ট্যাপ আর সহজ পছন্দে এগোতে পারবেন।',
    },
    icon: <Compass className="h-4 w-4 text-amber-200" />,
  },
  {
    id: 'badges-secrets',
    targetArea: { en: 'Milestones & Secrets', bn: 'ব্যাজ ও গোপন চমক' },
    title: {
      en: 'Collect Badges & Hidden Moments',
      bn: 'ব্যাজ ও লুকানো চমক সংগ্রহ করুন',
    },
    description: {
      en: 'Tap the Badges button in the header to track all 10 milestones. Watch for quiet secrets—like tapping the welcome crown 3 times or the moon in Chapter 6.',
      bn: 'উপরের ব্যাজ বাটনে আপনার অগ্রগতি দেখুন। ওয়েলকামের মুকুটে ৩ বার বা অধ্যায় ৬-এর চাঁদে ট্যাপ করলে লুকানো চমক পাবেন।',
    },
    nextTip: {
      en: 'Keep going—every unlocked chapter adds another memory.',
      bn: 'এগিয়ে যান—প্রতিটি অধ্যায়েই নতুন সুন্দর মুহূর্ত অপেক্ষা করছে।',
    },
    icon: <Award className="h-4 w-4 text-amber-200" />,
  },
  {
    id: 'finale-letters',
    targetArea: { en: 'Chapter 10 · Finale', bn: 'অধ্যায় ১০ · সমাপ্তি' },
    title: {
      en: 'Celebration, 5 Letters & Final Note',
      bn: 'উৎসব, ৫টি চিঠি ও শেষ অনুভূতি',
    },
    description: {
      en: 'At the finale, choose your final everyday favorites (Quick Pick #3) to unlock sky fireworks, your Sweet 16 summary, 5 themed letters, and the final message.',
      bn: 'শেষে পছন্দ #৩ বেছে নিলেই আতশবাজি, সামারি কার্ড, ৫টি থিমের চিঠি এবং শেষের আন্তরিক কথাগুলো খুলে যাবে।',
    },
    nextTip: {
      en: 'You can reopen this guide anytime from the ? button in the header.',
      bn: 'উপরের ? বাটনে ক্লিক করে যেকোনো সময় এই গাইডটি আবার দেখতে পারবেন।',
    },
    icon: <HeartHandshake className="h-4 w-4 text-amber-200" />,
  },
];

const CHAPTER_HINT: Record<number, { en: string; bn: string }> = {
  1: {
    en: 'Right now: Pick Tea or Coffee, then tap "Start the Surprise".',
    bn: 'এখন করণীয়: চা বা কফি বেছে নিয়ে "সারপ্রাইজ শুরু করি" বাটনে চাপ দিন।',
  },
  2: {
    en: 'Right now: Tap the golden door to step inside.',
    bn: 'এখন করণীয়: সোনালি দরজায় ট্যাপ করে ভেতরে প্রবেশ করুন।',
  },
  3: {
    en: 'Right now: Tap each gift box to reveal all 10 wishes.',
    bn: 'এখন করণীয়: ১০টি শুভেচ্ছা দেখতে প্রতিটি গিফট বক্সে ট্যাপ করুন।',
  },
  4: {
    en: 'Right now: Tap the fluttering butterflies to catch wishes.',
    bn: 'এখন করণীয়: উড়ন্ত প্রজাপতিগুলোতে ট্যাপ করে শুভেচ্ছা ধরুন।',
  },
  5: {
    en: 'Right now: Pop the floating balloons to read hidden notes.',
    bn: 'এখন করণীয়: ভাসমান বেলুনগুলো ফাটিয়ে ভেতরের বার্তা পড়ুন।',
  },
  6: {
    en: 'Right now: Catch falling stars & pick your favorite flowers.',
    bn: 'এখন করণীয়: ঝরে পড়া তারা ধরুন এবং আপনার পছন্দের ফুল বেছে নিন।',
  },
  7: {
    en: 'Right now: Tap the treasure chest to unlock its keepsake.',
    bn: 'এখন করণীয়: গুপ্তধনের বাক্সে ট্যাপ করে সারপ্রাইজ খুলুন।',
  },
  8: {
    en: 'Right now: Light all candles, then blow them out with a tap.',
    bn: 'এখন করণীয়: সব মোমবাতি জ্বালিয়ে আবার ট্যাপ করে নিভিয়ে দিন।',
  },
  9: {
    en: 'Right now: Open the sealed envelope to read the birthday letter.',
    bn: 'এখন করণীয়: জন্মদিনের চিঠি পড়তে খামে ট্যাপ করুন।',
  },
  10: {
    en: 'Right now: Pick everyday favorites below to view your letters & finale.',
    bn: 'এখন করণীয়: নিচে পছন্দের বিষয় বেছে নিয়ে চিঠি ও শেষ বার্তা দেখুন।',
  },
};

export const InteractiveTour: React.FC<InteractiveTourProps> = ({
  isOpen,
  stepIndex,
  currentLevel,
  lang,
  onStepChange,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        if (stepIndex < TOUR_STEPS.length - 1) onStepChange(stepIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        if (stepIndex > 0) onStepChange(stepIndex - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onStepChange, stepIndex]);

  if (!isOpen) return null;

  const total = TOUR_STEPS.length;
  const safeIndex = Math.max(0, Math.min(total - 1, stepIndex));
  const step = TOUR_STEPS[safeIndex];
  const isFirst = safeIndex === 0;
  const isLast = safeIndex === total - 1;
  const liveHint = CHAPTER_HINT[currentLevel] || CHAPTER_HINT[1];

  return (
    <aside
      role="dialog"
      aria-modal="false"
      aria-label={lang === 'en' ? 'Step-by-step navigation guide' : 'ধাপে ধাপে ব্যবহারের গাইড'}
      className="fixed bottom-3.5 left-1/2 z-40 w-[calc(100vw-1.5rem)] max-w-[372px] -translate-x-1/2 rounded-2xl border border-amber-200/35 bg-[#0a1624]/95 p-4 text-white shadow-[0_20px_50px_-10px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:bottom-5 sm:left-5 sm:translate-x-0"
    >
      {/* Top Bar: Area Tag + Step Count + Close */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border border-amber-300/30 bg-amber-300/15">
            {step.icon}
          </span>
          <div className="min-w-0">
            <p className="truncate text-[11px] font-semibold text-amber-200/90">
              {step.targetArea[lang]}
            </p>
            <p className="tabular-nums text-[10px] text-amber-100/60">
              {lang === 'en'
                ? `Guide ${safeIndex + 1} of ${total}`
                : `গাইড ${safeIndex + 1} / ${total}`}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={lang === 'en' ? 'Close guide' : 'গাইড বন্ধ করুন'}
          title={lang === 'en' ? 'Close guide' : 'গাইড বন্ধ করুন'}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-amber-100/75 transition-colors hover:bg-white/15 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Main Step Copy */}
      <div className="mt-3">
        <h3 className="font-display text-base font-semibold leading-snug text-white">
          {step.title[lang]}
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-amber-100/85">
          {step.description[lang]}
        </p>
      </div>

      {/* Live Contextual Chapter Hint */}
      <div className="mt-2.5 rounded-xl border border-amber-300/20 bg-amber-300/[0.08] px-3 py-2">
        <p className="text-[11px] leading-relaxed text-amber-100/90">
          {liveHint[lang]}
        </p>
        <p className="mt-0.5 text-[10px] leading-relaxed text-amber-100/65">
          {step.nextTip[lang]}
        </p>
      </div>

      {/* Progress Dots */}
      <div className="mt-3 flex items-center justify-center gap-1.5" aria-hidden="true">
        {TOUR_STEPS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            tabIndex={-1}
            onClick={() => onStepChange(idx)}
            className={`h-1.5 rounded-full transition-all ${
              idx === safeIndex
                ? 'w-5 bg-amber-300'
                : idx < safeIndex
                ? 'w-2 bg-rose-300/65 hover:bg-rose-200'
                : 'w-1.5 bg-white/20 hover:bg-white/35'
            }`}
          />
        ))}
      </div>

      {/* Footer Navigation Buttons */}
      <div className="mt-3 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex min-h-[38px] items-center justify-center rounded-xl px-2.5 text-xs font-medium text-amber-100/70 transition-colors hover:bg-white/10 hover:text-white whitespace-nowrap shrink-0"
        >
          {lang === 'en' ? 'Skip' : 'বাদ দিন'}
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={isFirst}
            onClick={() => onStepChange(safeIndex - 1)}
            className={`inline-flex min-h-[38px] items-center gap-1 rounded-xl border px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              isFirst
                ? 'cursor-not-allowed border-white/10 bg-white/[0.03] text-amber-100/35'
                : 'border-white/15 bg-white/5 text-amber-100 hover:bg-white/15'
            }`}
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>{lang === 'en' ? 'Back' : 'পেছনে'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (isLast) {
                onClose();
              } else {
                onStepChange(safeIndex + 1);
              }
            }}
            className="inline-flex min-h-[38px] items-center gap-1 rounded-xl bg-gradient-to-r from-amber-300 to-rose-400 px-3.5 text-xs font-semibold text-[#121622] shadow transition-transform hover:scale-[1.02] active:scale-95 whitespace-nowrap shrink-0"
          >
            <span>
              {isLast
                ? lang === 'en'
                  ? 'Got it'
                  : 'বুঝেছি'
                : lang === 'en'
                ? 'Next'
                : 'পরবর্তী'}
            </span>
            {!isLast && <ChevronRight className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>
    </aside>
  );
};
