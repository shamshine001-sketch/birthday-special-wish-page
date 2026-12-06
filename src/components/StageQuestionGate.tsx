import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import { Lang } from '../data/birthdayContent';
import {
  FLOWER_OPTIONS,
  JourneyAnswers,
  MoodVibe,
} from '../data/personalJourneyData';
import { soundEngine } from '../utils/soundEngine';

export function isStagePromptAnswered(stage: number, answers: JourneyAnswers): boolean {
  if (stage === 6) {
    return answers.flowers.length > 0;
  }
  return true;
}

interface StageQuestionGateProps {
  stage: number;
  lang: Lang;
  answers: JourneyAnswers;
  moodVibe: MoodVibe | null;
  onToggleFlower: (flower: string) => void;
}

export const StageQuestionGate: React.FC<StageQuestionGateProps> = ({
  stage,
  lang,
  answers,
  moodVibe,
  onToggleFlower,
}) => {
  if (stage !== 6) return null;

  const answered = answers.flowers.length > 0;
  const accentBorder = moodVibe?.borderTint ?? 'rgba(245, 199, 107, 0.35)';
  const accentHex = moodVibe?.accentHex ?? '#fbbf24';

  return (
    <div
      className="animate-gift-reveal glass-card mt-6 rounded-2xl border p-5 sm:p-6 transition-all duration-300"
      style={{ borderColor: answered ? accentBorder : 'rgba(255, 255, 255, 0.16)' }}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold tracking-wide" style={{ color: accentHex }}>
          {lang === 'en' ? 'Quick Pick · 2 of 3' : 'সহজ পছন্দ · ২ / ৩'}
        </span>

        <span
          className={`inline-flex items-center gap-1.5 text-xs font-medium ${
            answered ? 'text-emerald-200' : 'text-amber-100/65'
          }`}
        >
          <Check className={`h-3.5 w-3.5 ${answered ? 'text-emerald-300' : 'opacity-40'}`} />
          <span>
            {answered
              ? lang === 'en'
                ? `${answers.flowers.length} selected · Ready`
                : `${answers.flowers.length}টি নির্বাচিত`
              : lang === 'en'
              ? 'Tap one or more to continue'
              : 'এগিয়ে যেতে এক বা একাধিক বেছে নাও'}
          </span>
        </span>
      </div>

      <h3
        className="font-display text-lg font-semibold text-white sm:text-xl"
        style={{ textWrap: 'balance' }}
      >
        {lang === 'en'
          ? 'Which flower(s) do you love most?'
          : 'কোন ফুলগুলো তোমার সবচেয়ে বেশি পছন্দ?'}
      </h3>
      <p className="mt-1 text-xs leading-relaxed text-amber-100/75 sm:text-sm">
        {lang === 'en'
          ? 'Pick Rose or tap multiple favorites effortlessly — no typing needed.'
          : 'গোলাপ বা একাধিক পছন্দের ফুলে শুধু ট্যাপ করো — কিছু লিখতে হবে না।'}
      </p>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {FLOWER_OPTIONS.map((opt) => {
          const selected = answers.flowers.includes(opt.value);
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => {
                soundEngine.playTap();
                onToggleFlower(opt.value);
              }}
              style={{
                borderColor: selected ? accentHex : undefined,
                boxShadow: selected
                  ? `0 10px 26px -10px ${moodVibe?.auraTint ?? 'rgba(251,191,36,0.4)'}`
                  : undefined,
              }}
              className={`group relative flex items-center gap-3 rounded-2xl border p-3.5 text-left transition-all duration-200 ${
                selected
                  ? 'bg-white/15 scale-[1.01]'
                  : 'border-white/15 bg-white/[0.04] hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.08]'
              }`}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-xl transition-transform duration-200 group-hover:scale-110">
                {opt.emoji}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-display text-sm font-semibold text-white sm:text-base">
                  {opt.label[lang]}
                </p>
                <p className="mt-0.5 text-[11px] text-amber-100/75 line-clamp-1">
                  {opt.hint[lang]}
                </p>
              </div>
              {selected && (
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[#121622]"
                  style={{ backgroundColor: accentHex }}
                >
                  <Sparkles className="h-3 w-3" />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
