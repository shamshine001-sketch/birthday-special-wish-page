import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Flower2, Heart, X } from 'lucide-react';
import { Lang, LEVEL_5_BALLOONS, UI_TEXT } from '../../data/birthdayContent';
import { MoodVibe } from '../../data/personalJourneyData';
import { soundEngine } from '../../utils/soundEngine';

interface Level5BalloonsProps {
  lang: Lang;
  customMessages: string[];
  moodVibe: MoodVibe | null;
  onPopCountChange: (count: number, clientX: number, clientY: number) => void;
  onNext: () => void;
  onBack: () => void;
}

interface FloatingBalloon {
  id: number;
  x: number;
  y: number;
  speed: number;
  color: string;
  msgIndex: number;
}

const BALLOON_COLORS = [
  'from-rose-400 to-pink-600',
  'from-amber-300 to-orange-500',
  'from-emerald-300 to-teal-600',
  'from-sky-400 to-indigo-500',
  'from-fuchsia-400 to-purple-600',
  'from-pink-300 to-rose-500',
];

const TARGET_POPS = 7;

export const Level5Balloons: React.FC<Level5BalloonsProps> = ({
  lang,
  customMessages,
  moodVibe,
  onPopCountChange,
  onNext,
  onBack,
}) => {
  const [popCount, setPopCount] = useState(0);
  const [revealed, setRevealed] = useState<string[]>([]);
  const [popupCardText, setPopupCardText] = useState<string | null>(null);
  const [popupKey, setPopupKey] = useState(0);

  const activePool =
    lang === 'en' && customMessages.length > 0
      ? customMessages
      : LEVEL_5_BALLOONS.map((m) => m[lang]);

  const [balloons, setBalloons] = useState<FloatingBalloon[]>(() =>
    Array.from({ length: 8 }, (_, i) => ({
      id: i + 1,
      x: 10 + ((i * 12) % 82),
      y: 25 + ((i * 17) % 65),
      speed: 0.25 + (i % 4) * 0.08,
      color: BALLOON_COLORS[i % BALLOON_COLORS.length],
      msgIndex: i,
    }))
  );

  useEffect(() => {
    let raf = 0;
    const step = () => {
      setBalloons((prev) =>
        prev.map((b) => {
          const nextY = b.y - b.speed;
          if (nextY < -14) {
            return {
              ...b,
              y: 108,
              x: 8 + Math.random() * 84,
            };
          }
          return { ...b, y: nextY };
        })
      );
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  const popBalloon = (b: FloatingBalloon, e: React.MouseEvent<HTMLButtonElement>) => {
    const nextPop = popCount + 1;
    setPopCount(nextPop);
    onPopCountChange(nextPop, e.clientX, e.clientY);

    const msg = activePool[b.msgIndex % activePool.length];
    setRevealed((prev) => [msg, ...prev].slice(0, 6));
    setPopupCardText(msg);
    setPopupKey((k) => k + 1);

    setBalloons((prev) =>
      prev.map((item) =>
        item.id === b.id
          ? {
              ...item,
              y: 108,
              x: 10 + Math.random() * 80,
              msgIndex: item.msgIndex + 5,
              color: BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)],
            }
          : item
      )
    );
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
      <div className="glass-panel rounded-3xl p-5 sm:p-8">
        <div className="mb-5 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              {lang === 'en' ? 'Balloon World' : 'বেলুনের ভুবন'}
            </h2>
            <p className="mt-1 text-sm text-rose-100/80">
              {lang === 'en'
                ? `Pop at least ${TARGET_POPS} balloons — each pops in a shower of flower petals & confetti!`
                : `অন্তত ${TARGET_POPS}টি বেলুন ফাটাও — প্রতিটি বেলুন ফুলের পাপড়ি আর কনফেটি ছড়িয়ে ভালোবাসার কার্ড দেখাবে!`}
            </p>
          </div>
          <div className="tabular-nums text-sm font-semibold text-amber-200 whitespace-nowrap shrink-0">
            {lang === 'en' ? `Popped: ${popCount} / ${TARGET_POPS}` : `ফাটানো হয়েছে: ${popCount} / ${TARGET_POPS}`}
          </div>
        </div>

        {/* Sky Arena */}
        <div className="relative h-80 w-full overflow-hidden rounded-2xl border border-amber-200/20 bg-gradient-to-b from-[#0d1f30]/90 via-[#15293e]/85 to-[#241a38]/85 shadow-inner sm:h-96">
          {balloons.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={(e) => popBalloon(b, e)}
              aria-label={lang === 'en' ? 'Pop balloon' : 'বেলুন ফাটাও'}
              style={{
                left: `${b.x}%`,
                top: `${b.y}%`,
                transform: 'translate(-50%, -50%)',
              }}
              className="group absolute flex cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-amber-300"
            >
              <span
                className={`relative block h-16 w-12 rounded-full bg-gradient-to-br ${b.color} shadow-[0_8px_22px_rgba(0,0,0,0.35)] transition-transform duration-150 group-hover:scale-110`}
              >
                <span className="absolute top-2.5 left-2.5 h-4 w-2 rounded-full bg-white/45 rotate-[-25deg]" />
              </span>
              <span className="h-7 w-[1.5px] bg-white/45" />
            </button>
          ))}

          {/* Cute Animated Blossom Pop-up Love Card */}
          {popupCardText && (
            <div
              key={popupKey}
              className="animate-pop-card absolute inset-x-4 top-1/2 z-20 mx-auto max-w-md -translate-y-1/2 rounded-3xl border border-rose-200/60 bg-gradient-to-br from-[#fff5f8]/95 via-[#ffeaf1]/95 to-[#fef6e4]/95 p-5 text-center text-[#341628] shadow-[0_24px_60px_-10px_rgba(244,114,182,0.55)] backdrop-blur-md"
            >
              <button
                type="button"
                onClick={() => setPopupCardText(null)}
                aria-label={UI_TEXT.close[lang]}
                className="absolute top-3 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-rose-900/10 text-rose-900 hover:bg-rose-900/20"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-400 to-pink-500 text-white shadow">
                <Flower2 className="h-5 w-5" />
              </div>

              <p className="text-xs font-semibold uppercase tracking-wider text-rose-600">
                {lang === 'en' ? 'Blossom Love Note' : 'ভালোবাসার ফুলবার্তা'}
              </p>

              <p className="mt-2 font-display text-lg font-semibold leading-snug text-[#461832]">
                {popupCardText}
              </p>

              <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-rose-700/80">
                <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" />
                <span>{lang === 'en' ? 'For Mitaly · From Sham-shine' : 'মিতালির জন্য · শাম-শাইন'}</span>
              </div>
            </div>
          )}
        </div>

        {/* Collected Compliments History */}
        <div className="mt-5">
          {revealed.length > 0 ? (
            <div className="glass-card rounded-2xl p-4 sm:p-5">
              <p className="text-xs font-medium text-amber-200">
                {lang === 'en' ? 'Recently Popped Messages' : 'সাম্প্রতিক ফাটানো বেলুনের বার্তা'}
              </p>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-rose-100/85 sm:text-sm">
                {revealed.slice(0, 4).map((item, idx) => (
                  <span key={idx}>🌸 {item}</span>
                ))}
              </div>
            </div>
          ) : (
            <div className="glass-card rounded-2xl p-4 text-center text-sm text-rose-100/70">
              {lang === 'en'
                ? 'Click any floating balloon to pop it with flower petals & confetti 🎈🌸'
                : 'ফুলের পাপড়ি ও কনফেটিসহ ভালোবাসার কার্ড দেখতে যেকোনো বেলুনে ক্লিক করো 🎈🌸'}
            </div>
          )}
        </div>

        {/* Navigation Row */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-rose-100 transition-colors hover:bg-white/10 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{UI_TEXT.back[lang]}</span>
          </button>

          {popCount >= TARGET_POPS && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                onNext();
              }}
              style={moodVibe ? { background: moodVibe.buttonGradient } : undefined}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-amber-400 px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5 whitespace-nowrap shrink-0"
            >
              <span>{UI_TEXT.nextLevel[lang]}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
