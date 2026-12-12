import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Crown, Sparkles } from 'lucide-react';
import { Lang, LEVEL_7_TREASURE_WISHES, UI_TEXT } from '../../data/birthdayContent';
import { MoodVibe } from '../../data/personalJourneyData';
import { soundEngine } from '../../utils/soundEngine';

interface Level7TreasureProps {
  lang: Lang;
  moodVibe: MoodVibe | null;
  onChestOpened: () => void;
  onNext: () => void;
  onBack: () => void;
}

type WishFilter = 'all' | '1-10' | '11-20' | '21-30';

export const Level7Treasure: React.FC<Level7TreasureProps> = ({
  lang,
  moodVibe,
  onChestOpened,
  onNext,
  onBack,
}) => {
  const [opened, setOpened] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [selectedId, setSelectedId] = useState<number>(1);
  const [filter, setFilter] = useState<WishFilter>('all');

  const handleOpenChest = () => {
    if (opened || isOpening) return;
    setIsOpening(true);
    onChestOpened();
    window.setTimeout(() => {
      setOpened(true);
      setIsOpening(false);
      setSelectedId(1);
    }, 650);
  };

  const selectedWish =
    LEVEL_7_TREASURE_WISHES.find((w) => w.id === selectedId) ?? LEVEL_7_TREASURE_WISHES[0];

  const visibleWishes = LEVEL_7_TREASURE_WISHES.filter((w) => {
    if (filter === '1-10') return w.id >= 1 && w.id <= 10;
    if (filter === '11-20') return w.id >= 11 && w.id <= 20;
    if (filter === '21-30') return w.id >= 21 && w.id <= 30;
    return true;
  });

  const stepWish = (delta: -1 | 1) => {
    soundEngine.playTap();
    const total = LEVEL_7_TREASURE_WISHES.length;
    const currentIndex = LEVEL_7_TREASURE_WISHES.findIndex((w) => w.id === selectedWish.id);
    const nextIndex = (currentIndex + delta + total) % total;
    setSelectedId(LEVEL_7_TREASURE_WISHES[nextIndex].id);
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <div className="glass-panel rounded-3xl p-5 sm:p-8">
        <div className="mb-6 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              {lang === 'en' ? 'Royal Treasure Chest' : 'রাজকীয় গুপ্তধনের সিন্দুক'}
            </h2>
            <p className="mt-1 text-sm text-rose-100/80">
              {lang === 'en'
                ? 'Unlock the enchanted chest to reveal 30 radiant birthday wishes crafted for Mitali.'
                : 'মিতালির জন্য সাজানো ৩০টি উজ্জ্বল জন্মদিনের শুভেচ্ছা দেখতে জাদুকরী সিন্দুকটি খোলো।'}
            </p>
          </div>
          {opened && (
            <div className="tabular-nums text-sm font-semibold text-amber-200 whitespace-nowrap shrink-0">
              {lang === 'en' ? '30 / 30 Wishes Unlocked' : '৩০ / ৩০ শুভেচ্ছা উন্মোচিত'}
            </div>
          )}
        </div>

        {!opened ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <button
              type="button"
              onClick={handleOpenChest}
              disabled={isOpening}
              className={`group relative flex flex-col items-center justify-center overflow-hidden rounded-3xl border border-amber-300/45 bg-gradient-to-b from-amber-300/20 via-rose-500/20 to-purple-900/40 p-10 shadow-[0_0_60px_rgba(251,191,36,0.28)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_80px_rgba(251,191,36,0.45)] ${
                isOpening ? 'scale-105 shadow-[0_0_95px_rgba(251,191,36,0.7)]' : ''
              }`}
            >
              {isOpening && (
                <div
                  aria-hidden="true"
                  className="animate-chest-beam pointer-events-none absolute inset-x-4 bottom-12 top-0 rounded-full bg-gradient-to-t from-amber-300/75 via-pink-300/35 to-transparent blur-xl"
                />
              )}

              {/* Custom Treasure Chest Illustration */}
              <div className="relative z-10 mb-5 h-32 w-44">
                <div
                  className={`absolute inset-x-2 top-0 h-14 rounded-t-3xl border-2 border-amber-300 bg-gradient-to-b from-amber-400/90 to-rose-700/85 shadow-inner transition-all duration-500 ${
                    isOpening
                      ? '-translate-y-7 -rotate-12 opacity-95'
                      : 'group-hover:-translate-y-2'
                  }`}
                />
                <div className="absolute inset-x-0 top-12 h-20 rounded-b-2xl border-2 border-amber-300 bg-gradient-to-b from-rose-800/90 to-[#2b0c2e] shadow-xl" />
                <div
                  className={`absolute top-10 left-1/2 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border-2 border-amber-200 bg-amber-400 text-[#2b0c2e] shadow-lg transition-transform duration-500 ${
                    isOpening ? 'scale-125 rotate-12' : ''
                  }`}
                >
                  <Crown className="h-5 w-5" />
                </div>
              </div>
              <span className="relative z-10 inline-flex items-center gap-2 font-display text-2xl font-semibold text-amber-100">
                <Sparkles className={`h-5 w-5 text-amber-300 ${isOpening ? 'animate-spin' : ''}`} />
                {isOpening
                  ? lang === 'en'
                    ? 'Unlocking Wishes…'
                    : 'শুভেচ্ছা উন্মোচিত হচ্ছে…'
                  : lang === 'en'
                  ? 'Open the Treasure Chest'
                  : 'গুপ্তধনের সিন্দুক খোলো'}
              </span>
            </button>
          </div>
        ) : (
          <div className="animate-gift-reveal space-y-5">
            {/* Featured Spotlight Wish Reader with Prev/Next */}
            <div className="glass-card rounded-2xl border border-amber-300/45 p-5 sm:p-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex items-start gap-3.5">
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-300/15 text-3xl"
                    aria-hidden="true"
                  >
                    {selectedWish.icon}
                  </span>
                  <div>
                    <p className="tabular-nums text-xs font-medium text-amber-200">
                      {lang === 'en'
                        ? `Wish ${selectedWish.id} of 30`
                        : `শুভেচ্ছা ${selectedWish.id} / ৩০`}
                    </p>
                    <h3 className="mt-0.5 font-display text-xl font-semibold text-white sm:text-2xl">
                      {selectedWish.title[lang]}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-rose-100/95 sm:text-base">
                      {selectedWish.message[lang]}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-start shrink-0">
                  <button
                    type="button"
                    onClick={() => stepWish(-1)}
                    aria-label={lang === 'en' ? 'Previous wish' : 'আগের শুভেচ্ছা'}
                    className="inline-flex h-10 items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 text-xs font-medium text-amber-100 hover:bg-white/15 whitespace-nowrap"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>{lang === 'en' ? 'Prev' : 'আগের'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => stepWish(1)}
                    aria-label={lang === 'en' ? 'Next wish' : 'পরের শুভেচ্ছা'}
                    className="inline-flex h-10 items-center gap-1 rounded-xl border border-amber-300/35 bg-amber-300/15 px-3 text-xs font-semibold text-amber-100 hover:bg-amber-300/25 whitespace-nowrap"
                  >
                    <span>{lang === 'en' ? 'Next' : 'পরের'}</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Organized Segmented Range Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label={lang === 'en' ? 'Filter wishes by range' : 'শুভেচ্ছার তালিকা ভাগ'}
                className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-1"
              >
                {(
                  [
                    { id: 'all', label: lang === 'en' ? 'All 30' : 'সব ৩০টি' },
                    { id: '1-10', label: lang === 'en' ? '1 – 10' : '১ – ১০' },
                    { id: '11-20', label: lang === 'en' ? '11 – 20' : '১১ – ২০' },
                    { id: '21-30', label: lang === 'en' ? '21 – 30' : '২১ – ৩০' },
                  ] as const
                ).map((tab) => {
                  const active = filter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        soundEngine.playTap();
                        setFilter(tab.id);
                      }}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-amber-300/20 text-amber-100 shadow-sm'
                          : 'text-rose-100/75 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <span className="tabular-nums text-xs text-rose-100/70">
                {lang === 'en'
                  ? `Showing ${visibleWishes.length} wishes · Tap any card to focus`
                  : `${visibleWishes.length}টি শুভেচ্ছা দেখানো হচ্ছে`}
              </span>
            </div>

            {/* Readable, Organized Wish Cards Grid */}
            <div className="grid max-h-[430px] grid-cols-1 gap-3.5 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3">
              {visibleWishes.map((wish) => {
                const isSelected = selectedWish.id === wish.id;
                return (
                  <button
                    key={wish.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playTap();
                      setSelectedId(wish.id);
                    }}
                    className={`glass-card group flex flex-col items-start rounded-2xl p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-300/50 ${
                      isSelected
                        ? 'border-amber-300/75 bg-white/15 shadow-[0_10px_28px_-10px_rgba(251,191,36,0.35)]'
                        : ''
                    }`}
                  >
                    <div className="mb-2 flex w-full items-center justify-between">
                      <span className="text-2xl" aria-hidden="true">{wish.icon}</span>
                      <span className="tabular-nums text-xs text-amber-200/80">#{wish.id}</span>
                    </div>
                    <h3 className="font-display text-base font-semibold text-white group-hover:text-amber-200">
                      {wish.title[lang]}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-rose-100/85 sm:text-sm">
                      {wish.message[lang]}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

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

          {opened && (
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
