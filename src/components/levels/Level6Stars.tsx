import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Moon, Sparkles, Star, X } from 'lucide-react';
import { Lang, LEVEL_6_STARS, UI_TEXT } from '../../data/birthdayContent';
import { JourneyAnswers, MoodVibe } from '../../data/personalJourneyData';
import { soundEngine } from '../../utils/soundEngine';
import { isStagePromptAnswered, StageQuestionGate } from '../StageQuestionGate';

interface Level6StarsProps {
  lang: Lang;
  customMessages: string[];
  answers: JourneyAnswers;
  moodVibe: MoodVibe | null;
  onToggleFlower: (flower: string) => void;
  onStarCollected: (count: number) => void;
  onTypeTick: () => void;
  onUnlockEasterEgg: (id: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export const Level6Stars: React.FC<Level6StarsProps> = ({
  lang,
  customMessages,
  answers,
  moodVibe,
  onToggleFlower,
  onStarCollected,
  onTypeTick,
  onUnlockEasterEgg,
  onNext,
  onBack,
}) => {
  const [collectedIds, setCollectedIds] = useState<number[]>([]);
  const [activeStarId, setActiveStarId] = useState<number | null>(null);
  const [typedLength, setTypedLength] = useState(0);
  const [windowVisible, setWindowVisible] = useState(false);
  const [starBursts, setStarBursts] = useState<{ id: number; x: number; y: number }[]>([]);

  const activeStar = LEVEL_6_STARS.find((s) => s.id === activeStarId);
  const activeMessage = activeStar
    ? lang === 'en' && customMessages[activeStar.id - 1]
      ? customMessages[activeStar.id - 1]
      : activeStar.message[lang]
    : '';

  // Glowing Typewriter Animation inside the small star window
  useEffect(() => {
    if (!windowVisible || !activeMessage || typedLength >= activeMessage.length) return;
    const timer = window.setTimeout(() => {
      setTypedLength((prev) => {
        const next = prev + 1;
        if (next % 6 === 0) onTypeTick();
        return next;
      });
    }, 26);
    return () => clearTimeout(timer);
  }, [windowVisible, activeMessage, typedLength, onTypeTick]);

  const handleCollect = (id: number) => {
    setActiveStarId(id);
    setTypedLength(0);
    setWindowVisible(true);
    const star = LEVEL_6_STARS.find((s) => s.id === id);
    if (star) {
      const burstId = Date.now() + Math.random();
      setStarBursts((prev) => [
        ...prev.slice(-4),
        { id: burstId, x: star.x, y: collectedIds.includes(id) ? 82 : star.y },
      ]);
      window.setTimeout(() => {
        setStarBursts((prev) => prev.filter((b) => b.id !== burstId));
      }, 700);
    }
    if (!collectedIds.includes(id)) {
      const next = [...collectedIds, id];
      setCollectedIds(next);
      onStarCollected(next.length);
    }
  };

  const collectedPoints = LEVEL_6_STARS.filter((s) => collectedIds.includes(s.id));

  return (
    <section className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
      <div className="glass-panel rounded-3xl p-5 sm:p-8">
        <div className="mb-5 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              {lang === 'en' ? 'Star Collection' : 'তারা সংগ্রহ'}
            </h2>
            <p className="mt-1 text-sm text-rose-100/80">
              {lang === 'en'
                ? 'Tap each glowing star to watch it fall smoothly and type out a romantic blessing.'
                : 'প্রতিটি উজ্জ্বল তারায় ট্যাপ করো — তারাটি নিচে নেমে আসবে আর আলোর জানালায় রোমান্টিক বার্তা ফুটে উঠবে।'}
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-amber-300/35 bg-gradient-to-r from-amber-400/15 via-fuchsia-400/15 to-sky-400/15 px-4 py-2 shadow-[0_0_24px_rgba(251,191,36,0.2)] backdrop-blur-md shrink-0">
            <div className="flex items-center gap-1" aria-hidden="true">
              {LEVEL_6_STARS.map((star) => {
                const earned = collectedIds.includes(star.id);
                return (
                  <Star
                    key={star.id}
                    className={`h-4 w-4 transition-all duration-500 ${
                      earned
                        ? 'scale-110 fill-amber-300 text-amber-200 drop-shadow-[0_0_8px_rgba(253,224,71,0.85)]'
                        : 'text-amber-100/30'
                    }`}
                  />
                );
              })}
            </div>
            <span className="h-4 w-px bg-white/15" aria-hidden="true" />
            <span className="tabular-nums text-sm font-semibold text-amber-100 whitespace-nowrap">
              {lang === 'en' ? `${collectedIds.length} / 5 Collected` : `${collectedIds.length} / ৫ সংগৃহীত`}
            </span>
          </div>
        </div>

        {/* Midnight Sky Canvas */}
        <div className="relative h-88 w-full overflow-hidden rounded-2xl border border-amber-200/20 bg-gradient-to-b from-[#07101c] via-[#0e1f33] to-[#19283f] shadow-inner sm:h-[26rem]">
          {/* Hidden Easter Egg Moon */}
          <button
            type="button"
            onClick={() => onUnlockEasterEgg('moon')}
            title={lang === 'en' ? 'Glowing Crescent Moon' : 'উজ্জ্বল অর্ধচন্দ্র'}
            aria-label={lang === 'en' ? 'Secret moon surprise' : 'গোপন চাঁদের সারপ্রাইজ'}
            className="animate-pulse-soft absolute top-5 right-6 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-amber-100/75 transition-transform hover:scale-125 hover:text-amber-200"
          >
            <Moon className="h-7 w-7 fill-amber-100/30" />
          </button>

          {/* Subtle Background Starfield */}
          {Array.from({ length: 24 }, (_, idx) => (
            <span
              key={idx}
              aria-hidden="true"
              className="animate-pulse-soft pointer-events-none absolute h-1 w-1 rounded-full bg-amber-100/50"
              style={{
                left: `${(idx * 19 + 7) % 94}%`,
                top: `${(idx * 29 + 9) % 88}%`,
                animationDelay: `${(idx % 5) * 0.6}s`,
              }}
            />
          ))}

          {/* Star Tap Glow Burst */}
          {starBursts.map((b) => (
            <span
              key={b.id}
              aria-hidden="true"
              style={{ left: `${b.x}%`, top: `${b.y}%` }}
              className="animate-catch-ripple pointer-events-none absolute h-12 w-12 rounded-full border-2 border-amber-300 shadow-[0_0_24px_rgba(253,224,71,0.85)]"
            />
          ))}

          {/* Constellation SVG Lines */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {collectedPoints.length > 1 &&
              collectedPoints.slice(0, -1).map((pt, i) => {
                const next = collectedPoints[i + 1];
                return (
                  <line
                    key={pt.id}
                    x1={pt.x}
                    y1={82}
                    x2={next.x}
                    y2={82}
                    stroke="#f5c76b"
                    strokeOpacity="0.55"
                    strokeWidth="0.6"
                    strokeDasharray="1.5 1"
                  />
                );
              })}
          </svg>

          {/* 5 Collectible Stars that Fall Down Smoothly on Click */}
          {LEVEL_6_STARS.map((star) => {
            const isFallen = collectedIds.includes(star.id);
            const isActive = activeStarId === star.id;
            return (
              <button
                key={star.id}
                type="button"
                onClick={() => handleCollect(star.id)}
                aria-label={star.title[lang]}
                style={{
                  left: `${star.x}%`,
                  top: isFallen ? '82%' : `${star.y}%`,
                }}
                className={`group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full p-2.5 transition-all duration-1000 ease-in-out ${
                  isFallen
                    ? isActive
                      ? 'scale-125 bg-amber-300/25 shadow-[0_0_32px_rgba(253,224,71,0.9)]'
                      : 'scale-100 bg-amber-200/15 shadow-[0_0_20px_rgba(253,224,71,0.55)]'
                    : 'animate-pulse-soft hover:scale-125'
                }`}
              >
                <Star
                  className={`h-8 w-8 sm:h-9 sm:w-9 ${
                    isFallen
                      ? 'fill-amber-300 text-amber-200'
                      : 'fill-amber-100/75 text-amber-200 drop-shadow-[0_0_14px_rgba(253,224,71,0.85)]'
                  }`}
                />
              </button>
            );
          })}

          {/* Small Glowing Typewriter Window */}
          {windowVisible && activeStar && (
            <div className="animate-pop-card absolute top-6 left-1/2 z-20 w-[min(90%,430px)] -translate-x-1/2 rounded-2xl border border-amber-300/60 bg-[#0b1929]/90 p-5 shadow-[0_0_45px_rgba(245,199,107,0.35)] backdrop-blur-xl">
              <div className="mb-2 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-amber-200">
                  <Sparkles className="h-4 w-4" />
                  <span className="font-display text-sm font-semibold">
                    {activeStar.title[lang]}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setWindowVisible(false)}
                  aria-label={UI_TEXT.close[lang]}
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-amber-100 hover:bg-white/15"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              <p className="min-h-[68px] text-sm leading-relaxed text-amber-50/95 drop-shadow-[0_0_8px_rgba(253,230,138,0.35)] sm:text-base">
                {activeMessage.slice(0, typedLength)}
                {typedLength < activeMessage.length && (
                  <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-amber-300 align-middle shadow-[0_0_8px_#fcd34d]" />
                )}
              </p>
            </div>
          )}
        </div>

        {/* Hint Strip */}
        <div className="mt-4 text-center text-xs text-rose-100/75">
          {lang === 'en'
            ? 'Tap any star to watch it fall and open its glowing typewriter message (and click the crescent moon for a secret ✨)'
            : 'তারায় ক্লিক করলে তা নিচে নেমে আসবে এবং আলোর জানালায় বার্তাটি টাইপ হতে থাকবে (গোপন চমকের জন্য চাঁদেও ক্লিক করো ✨)'}
        </div>

        {/* One Personal Question Before Moving Forward */}
        {collectedIds.length === LEVEL_6_STARS.length && (
          <StageQuestionGate
            stage={6}
            lang={lang}
            answers={answers}
            moodVibe={moodVibe}
            onToggleFlower={onToggleFlower}
          />
        )}

        {/* Navigation Row */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-rose-100 transition-colors hover:bg-white/10 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{UI_TEXT.back[lang]}</span>
          </button>

          {collectedIds.length === LEVEL_6_STARS.length && isStagePromptAnswered(6, answers) && (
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
