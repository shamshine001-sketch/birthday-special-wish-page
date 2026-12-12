import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Gift, Sparkles } from 'lucide-react';
import { Lang, LEVEL_3_GIFTS, UI_TEXT } from '../../data/birthdayContent';
import { MoodVibe } from '../../data/personalJourneyData';
import { soundEngine } from '../../utils/soundEngine';

interface Level3GiftsProps {
  lang: Lang;
  moodVibe: MoodVibe | null;
  onGiftOpened: (count: number) => void;
  onNext: () => void;
  onBack: () => void;
}

export const Level3Gifts: React.FC<Level3GiftsProps> = ({
  lang,
  moodVibe,
  onGiftOpened,
  onNext,
  onBack,
}) => {
  const [openedIds, setOpenedIds] = useState<number[]>([]);

  const handleOpenGift = (id: number) => {
    if (!openedIds.includes(id)) {
      const next = [...openedIds, id];
      setOpenedIds(next);
      onGiftOpened(next.length);
    }
  };

  const handleOpenAll = () => {
    const allIds = LEVEL_3_GIFTS.map((g) => g.id);
    if (openedIds.length < allIds.length) {
      setOpenedIds(allIds);
      onGiftOpened(allIds.length);
    }
  };

  const allOpened = openedIds.length === LEVEL_3_GIFTS.length;

  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <div className="glass-panel rounded-3xl p-5 sm:p-8">
        <div className="mb-6 flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              {lang === 'en' ? 'The Gift Kingdom' : 'উপহারের রাজ্য'}
            </h2>
            <p className="mt-1 text-sm text-rose-100/85">
              {lang === 'en'
                ? 'Tap each gift box on top to unwrap its unique icon and reveal the blessing beneath.'
                : 'প্রতিটি উপহারের বাক্সে ট্যাপ করে উপরের অনন্য চিহ্ন ও নিচের হৃদয়ছোঁয়া শুভেচ্ছাটি উন্মোচন করো।'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="h-2 w-24 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-pink-400 via-amber-300 to-emerald-300 transition-all duration-500"
                  style={{ width: `${(openedIds.length / LEVEL_3_GIFTS.length) * 100}%` }}
                />
              </div>
              <div className="tabular-nums text-sm font-semibold text-amber-200 whitespace-nowrap">
                {openedIds.length} / 10
              </div>
            </div>
            {!allOpened && (
              <button
                type="button"
                onClick={handleOpenAll}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-amber-300/35 bg-amber-300/15 px-3.5 py-1.5 text-xs font-semibold text-amber-100 transition-colors hover:bg-amber-300/25 whitespace-nowrap"
              >
                <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                <span>{lang === 'en' ? 'Open All' : 'সবগুলো খোলো'}</span>
              </button>
            )}
          </div>
        </div>

        {/* 10 Gifts: Gift Box on Top, Message Revealed Smoothly Below */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {LEVEL_3_GIFTS.map((gift, idx) => {
            const isOpened = openedIds.includes(gift.id);
            return (
              <button
                key={gift.id}
                type="button"
                onClick={() => handleOpenGift(gift.id)}
                style={{ animationDelay: `${(idx % 5) * 0.25}s` }}
                className={`group relative flex flex-col items-center rounded-2xl border p-4 text-center transition-all duration-300 ${
                  isOpened
                    ? 'border-amber-300/50 bg-white/[0.11] shadow-[0_14px_34px_-12px_rgba(251,191,36,0.3)]'
                    : 'border-white/20 bg-white/[0.05] hover:-translate-y-1 hover:border-amber-300/45 hover:bg-white/[0.10]'
                }`}
              >
                {/* Gift Box Always on Top */}
                <div className="relative mb-3 flex flex-col items-center pt-2">
                  {/* Soft Radial Glow Halo & Unwrap Ring When Opened */}
                  {isOpened && (
                    <>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 left-1/2 h-16 w-16 -translate-x-1/2 rounded-full bg-amber-300/25 blur-xl"
                      />
                      <span
                        aria-hidden="true"
                        className="animate-catch-ripple pointer-events-none absolute top-7 left-1/2 h-12 w-12 rounded-full border border-amber-300/60"
                      />
                    </>
                  )}

                  {/* Floating Unique Meaning-Matched Emoji When Opened */}
                  <div
                    className={`relative z-10 mb-1.5 flex h-11 w-11 items-center justify-center rounded-full text-2xl transition-all duration-500 ${
                      isOpened
                        ? 'animate-float-slow scale-110 bg-gradient-to-br from-amber-300/30 to-pink-400/25 opacity-100 shadow-[0_0_24px_rgba(251,191,36,0.55)]'
                        : 'scale-75 opacity-0 h-0 mb-0 overflow-hidden'
                    }`}
                    aria-hidden={!isOpened}
                  >
                    {gift.emoji}
                  </div>

                  {/* Gift Box Visual (Lid pops and tilts open once unwrapped) */}
                  <div className="relative flex flex-col items-center">
                    {/* Ribbon Lid */}
                    <div
                      className={`relative z-20 h-3.5 w-16 rounded-md bg-gradient-to-r ${gift.boxColor} border border-white/30 shadow-md transition-transform duration-500 ${
                        isOpened
                          ? 'animate-gift-lid-pop opacity-90'
                          : 'group-hover:-translate-y-0.5'
                      }`}
                    >
                      <span
                        className={`absolute inset-y-0 left-1/2 w-2.5 -translate-x-1/2 ${gift.ribbonColor} opacity-90`}
                      />
                    </div>

                    {/* Box Base */}
                    <div
                      className={`relative -mt-0.5 flex h-12 w-14 items-center justify-center overflow-hidden rounded-b-xl bg-gradient-to-br ${gift.boxColor} shadow-lg transition-transform duration-300 ${
                        isOpened ? 'scale-95 opacity-95' : 'group-hover:scale-105'
                      }`}
                    >
                      {!isOpened && (
                        <span className="animate-shimmer pointer-events-none absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                      )}
                      <span
                        className={`absolute inset-y-0 left-1/2 w-2.5 -translate-x-1/2 ${gift.ribbonColor} opacity-85`}
                      />
                      <span
                        className={`absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 ${gift.ribbonColor} opacity-75`}
                      />
                      <Gift className="relative z-10 h-5 w-5 text-white drop-shadow" />
                    </div>
                  </div>
                </div>

                {/* Message Area Directly Below the Gift Box */}
                <div className="w-full border-t border-white/10 pt-3">
                  {!isOpened ? (
                    <div className="space-y-1 py-1">
                      <p className="font-display text-sm font-semibold text-amber-100">
                        {lang === 'en' ? `Gift #${gift.id}` : `উপহার #${gift.id}`}
                      </p>
                      <p className="text-xs text-rose-100/75">
                        {lang === 'en' ? 'Tap box to open' : 'খুলতে বাক্সে ট্যাপ করো'}
                      </p>
                    </div>
                  ) : (
                    <div className="animate-gift-reveal space-y-1.5">
                      <h3 className="font-display text-sm font-semibold text-amber-200 leading-snug">
                        {gift.title[lang]}
                      </h3>
                      <p className="text-xs leading-relaxed text-amber-50/90">
                        {gift.wish[lang]}
                      </p>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer Controls */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-rose-100 transition-colors hover:bg-white/10 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{UI_TEXT.back[lang]}</span>
          </button>

          <div className="flex flex-wrap items-center justify-end gap-3">
            {!allOpened && (
              <span className="text-xs text-rose-200/80">
                {lang === 'en'
                  ? `Open all 10 to earn the Royal Gift badge (${10 - openedIds.length} left)`
                  : `রাজকীয় উপহার ব্যাজ পেতে সবগুলো খোলো (আরও ${10 - openedIds.length}টি বাকি)`}
              </span>
            )}
            {openedIds.length >= 1 && (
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
      </div>
    </section>
  );
};
