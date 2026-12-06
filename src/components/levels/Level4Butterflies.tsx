import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Heart, X } from 'lucide-react';
import {
  BUTTERFLY_ENVELOPE_MESSAGES,
  Lang,
  LEVEL_4_BUTTERFLIES,
  UI_TEXT,
} from '../../data/birthdayContent';
import { MoodVibe } from '../../data/personalJourneyData';
import { soundEngine } from '../../utils/soundEngine';
import { ButterflySvg } from '../FloatingDecorations';

interface Level4ButterfliesProps {
  lang: Lang;
  moodVibe: MoodVibe | null;
  onScoreChange: (score: number) => void;
  onNext: () => void;
  onBack: () => void;
}

interface ActiveButterfly {
  uid: number;
  x: number;
  y: number;
  colorA: string;
  colorB: string;
  wishIndex: number;
  scale: number;
}

const COLORS = [
  ['#f472b6', '#fde047'],
  ['#38bdf8', '#f9a8d4'],
  ['#c084fc', '#fbbf24'],
  ['#fb7185', '#a7f3d0'],
  ['#fbbf24', '#f472b6'],
];

const TARGET_SCORE = 6;

export const Level4Butterflies: React.FC<Level4ButterfliesProps> = ({
  lang,
  moodVibe,
  onScoreChange,
  onNext,
  onBack,
}) => {
  const [score, setScore] = useState(0);
  const [unlockedMessages, setUnlockedMessages] = useState<string[]>([]);
  const [envelopeVisible, setEnvelopeVisible] = useState(false);
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [envelopeMsgIndex, setEnvelopeMsgIndex] = useState(0);
  const [envelopeSlideKey, setEnvelopeSlideKey] = useState(0);

  const [butterflies, setButterflies] = useState<ActiveButterfly[]>(() =>
    Array.from({ length: 6 }, (_, i) => ({
      uid: i + 1,
      x: 12 + ((i * 17) % 76),
      y: 15 + ((i * 23) % 68),
      colorA: COLORS[i % COLORS.length][0],
      colorB: COLORS[i % COLORS.length][1],
      wishIndex: i % LEVEL_4_BUTTERFLIES.length,
      scale: 0.95 + (i % 3) * 0.12,
    }))
  );

  useEffect(() => {
    const interval = window.setInterval(() => {
      setButterflies((prev) =>
        prev.map((b) => ({
          ...b,
          x: Math.max(8, Math.min(86, b.x + (Math.random() - 0.5) * 34)),
          y: Math.max(10, Math.min(80, b.y + (Math.random() - 0.5) * 32)),
        }))
      );
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const catchButterfly = (b: ActiveButterfly) => {
    const nextScore = score + 1;
    setScore(nextScore);
    onScoreChange(nextScore);

    const msg = LEVEL_4_BUTTERFLIES[b.wishIndex][lang];
    setUnlockedMessages((prev) => [msg, ...prev].slice(0, 5));

    // Slide in the heart-sealed letter envelope from the side
    const nextEnvelopeIdx = (nextScore - 1) % BUTTERFLY_ENVELOPE_MESSAGES.length;
    setEnvelopeMsgIndex(nextEnvelopeIdx);
    setEnvelopeOpened(false);
    setEnvelopeVisible(true);
    setEnvelopeSlideKey((k) => k + 1);

    setButterflies((prev) =>
      prev.map((item) =>
        item.uid === b.uid
          ? {
              ...item,
              x: 10 + Math.random() * 76,
              y: 12 + Math.random() * 70,
              wishIndex: (item.wishIndex + 3) % LEVEL_4_BUTTERFLIES.length,
            }
          : item
      )
    );
  };

  const currentLetter = BUTTERFLY_ENVELOPE_MESSAGES[envelopeMsgIndex];

  return (
    <section className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
      <div className="glass-panel rounded-3xl p-5 sm:p-8">
        <div className="mb-5 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              {lang === 'en' ? 'Butterfly Challenge' : 'প্রজাপতির খেলা'}
            </h2>
            <p className="mt-1 text-sm text-rose-100/80">
              {lang === 'en'
                ? `Catch ${TARGET_SCORE} fluttering butterflies — each butterfly sends a sealed heart letter!`
                : `উড়ন্ত প্রজাপতি ধরো — প্রতিটি প্রজাপতি তোমার জন্য হৃদয়-সিল করা একটি গোপন চিঠি নিয়ে আসবে!`}
            </p>
          </div>
          <div className="tabular-nums text-sm font-semibold text-amber-200 whitespace-nowrap shrink-0">
            {lang === 'en' ? `Caught: ${score} / ${TARGET_SCORE}` : `ধরা হয়েছে: ${score} / ${TARGET_SCORE}`}
          </div>
        </div>

        {/* Interactive Garden Arena */}
        <div className="relative h-80 w-full overflow-hidden rounded-2xl border border-rose-200/20 bg-gradient-to-b from-[#1f1035]/80 via-[#2a1242]/75 to-[#160b29]/90 shadow-inner sm:h-96">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-35"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 80%, rgba(244,114,182,0.28), transparent 40%), radial-gradient(circle at 80% 25%, rgba(56,189,248,0.22), transparent 45%)',
            }}
          />

          {butterflies.map((b) => (
            <button
              key={b.uid}
              type="button"
              onClick={() => catchButterfly(b)}
              aria-label={lang === 'en' ? 'Catch butterfly' : 'প্রজাপতি ধরো'}
              style={{
                left: `${b.x}%`,
                top: `${b.y}%`,
                transform: `translate(-50%, -50%) scale(${b.scale})`,
              }}
              className="absolute flex h-14 w-14 cursor-pointer items-center justify-center rounded-full transition-all duration-1000 ease-in-out hover:scale-125 focus-visible:outline-2 focus-visible:outline-amber-300"
            >
              <ButterflySvg
                colorA={b.colorA}
                colorB={b.colorB}
                className="h-11 w-11 drop-shadow-[0_4px_12px_rgba(244,114,182,0.55)]"
              />
            </button>
          ))}
        </div>

        {/* Unlocked Messages */}
        <div className="mt-5 space-y-2.5">
          {unlockedMessages.length > 0 ? (
            <div className="glass-card rounded-2xl p-4">
              <p className="text-xs font-medium text-amber-200">
                {lang === 'en' ? 'Latest Butterfly Secret' : 'সর্বশেষ প্রজাপতির বার্তা'}
              </p>
              <p className="mt-1 text-base font-medium text-white">
                {unlockedMessages[0]}
              </p>
              {unlockedMessages.length > 1 && (
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 border-t border-white/10 pt-2.5 text-xs text-rose-100/75">
                  {unlockedMessages.slice(1, 4).map((m, i) => (
                    <span key={i}>· {m}</span>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="glass-card rounded-2xl p-4 text-center text-sm text-rose-100/70">
              {lang === 'en'
                ? 'Tap any flying butterfly above to receive a sliding heart-sealed letter!'
                : 'ভালোবাসার সিল করা চিঠি পেতে উপরের যেকোনো উড়ন্ত প্রজাপতিতে ট্যাপ করো!'}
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

          {score >= TARGET_SCORE && (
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

      {/* Side-Sliding Floating Letter Envelope Window */}
      {envelopeVisible && (
        <div
          key={envelopeSlideKey}
          className="animate-slide-in-side fixed right-4 bottom-4 z-50 w-[min(92vw,390px)] sm:right-6 sm:bottom-6"
        >
          {!envelopeOpened ? (
            <div className="relative overflow-hidden rounded-2xl border border-rose-200/50 bg-gradient-to-br from-[#fff5f8] via-[#ffe4ee] to-[#fde6d8] p-5 text-[#3a162b] shadow-[0_24px_60px_-10px_rgba(244,114,182,0.55)]">
              <button
                type="button"
                onClick={() => setEnvelopeVisible(false)}
                aria-label={UI_TEXT.close[lang]}
                className="absolute top-2.5 right-2.5 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-rose-900/10 text-rose-900 hover:bg-rose-900/20"
              >
                <X className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setEnvelopeOpened(true)}
                className="group relative flex w-full cursor-pointer flex-col items-center justify-center pt-3 pb-2 text-center focus-visible:outline-2 focus-visible:outline-rose-500"
              >
                {/* Envelope Shape with Triangular Flap Lines */}
                <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border border-rose-300/70 bg-gradient-to-b from-[#fff0f5] to-[#ffe1ec] shadow-inner">
                  <svg
                    viewBox="0 0 320 180"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    {/* Bottom side flaps */}
                    <polygon points="0,180 160,86 320,180" fill="#ffd4e5" fillOpacity="0.65" />
                    <line x1="0" y1="180" x2="160" y2="86" stroke="#f43f5e" strokeOpacity="0.28" strokeWidth="1.5" />
                    <line x1="320" y1="180" x2="160" y2="86" stroke="#f43f5e" strokeOpacity="0.28" strokeWidth="1.5" />
                    {/* Top envelope flap */}
                    <polygon
                      points="0,0 320,0 160,104"
                      fill="#ffe8f1"
                      stroke="#f43f5e"
                      strokeOpacity="0.35"
                      strokeWidth="1.8"
                    />
                  </svg>

                  {/* Heart Wax Seal */}
                  <div className="relative z-10 mt-3 flex h-14 w-14 items-center justify-center rounded-full border-2 border-rose-200 bg-gradient-to-br from-rose-500 to-pink-600 text-white shadow-[0_6px_20px_rgba(225,29,72,0.5)] transition-transform duration-200 group-hover:scale-110">
                    <Heart className="h-6 w-6 fill-white text-white" />
                  </div>
                </div>

                <p className="mt-3 font-display text-base font-semibold text-[#5b173c]">
                  {lang === 'en'
                    ? `Butterfly Letter #${currentLetter.id} · For Mitali`
                    : `প্রজাপতির চিঠি #${currentLetter.id} · মিতালির জন্য`}
                </p>
                <p className="mt-0.5 text-xs font-medium text-rose-700">
                  {lang === 'en' ? 'Tap the envelope to open' : 'চিঠিটি খুলতে খামে ট্যাপ করো'}
                </p>
              </button>
            </div>
          ) : (
            <div className="relative overflow-hidden rounded-2xl border border-amber-200/60 bg-gradient-to-br from-[#2a123e]/95 via-[#391648]/95 to-[#210d32]/95 p-5 text-white shadow-[0_24px_60px_-10px_rgba(12,4,24,0.85)] backdrop-blur-xl">
              {/* Opened Top Flap Accent */}
              <div className="mb-3 flex items-center justify-between gap-2 border-b border-white/15 pb-3">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-rose-500/80 text-white">
                    <Heart className="h-3.5 w-3.5 fill-white" />
                  </span>
                  <span className="font-display text-sm font-semibold text-amber-200">
                    {currentLetter.label[lang]} ({currentLetter.id}/4)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setEnvelopeVisible(false)}
                  aria-label={UI_TEXT.close[lang]}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-rose-100 hover:bg-white/15"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="text-sm leading-relaxed text-rose-50/95">
                {currentLetter.body[lang]}
              </p>

              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                <span className="text-xs text-rose-200/75">
                  {lang === 'en' ? 'From Sham-shine ♥' : 'শাম-শাইনের পক্ষ থেকে ♥'}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setEnvelopeMsgIndex(
                        (prev) =>
                          (prev - 1 + BUTTERFLY_ENVELOPE_MESSAGES.length) %
                          BUTTERFLY_ENVELOPE_MESSAGES.length
                      )
                    }
                    aria-label={lang === 'en' ? 'Previous letter' : 'আগের চিঠি'}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-rose-100 hover:bg-white/15"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setEnvelopeMsgIndex(
                        (prev) => (prev + 1) % BUTTERFLY_ENVELOPE_MESSAGES.length
                      )
                    }
                    aria-label={lang === 'en' ? 'Next letter' : 'পরের চিঠি'}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-rose-100 hover:bg-white/15"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
