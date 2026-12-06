import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Crown, Sparkles } from 'lucide-react';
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

export const Level7Treasure: React.FC<Level7TreasureProps> = ({
  lang,
  moodVibe,
  onChestOpened,
  onNext,
  onBack,
}) => {
  const [opened, setOpened] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const handleOpenChest = () => {
    if (opened) return;
    setOpened(true);
    onChestOpened();
  };

  const selectedWish = LEVEL_7_TREASURE_WISHES.find((w) => w.id === selectedId);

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
                ? 'Unlock the enchanted chest to reveal 30 radiant birthday wishes crafted for Mitaly.'
                : 'মিতালির জন্য সাজানো ৩০টি উজ্জ্বল জন্মদিনের শুভেচ্ছা দেখতে জাদুকরী সিন্দুকটি খোলো।'}
            </p>
          </div>
          {opened && (
            <div className="tabular-nums text-sm font-semibold text-amber-200 whitespace-nowrap shrink-0">
              {lang === 'en' ? '30 Wishes Unlocked' : '৩০টি শুভেচ্ছা উন্মোচিত'}
            </div>
          )}
        </div>

        {!opened ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <button
              type="button"
              onClick={handleOpenChest}
              className="group relative flex flex-col items-center justify-center rounded-3xl border border-amber-300/45 bg-gradient-to-b from-amber-300/20 via-rose-500/20 to-purple-900/40 p-10 shadow-[0_0_60px_rgba(251,191,36,0.28)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_80px_rgba(251,191,36,0.45)]"
            >
              {/* Custom Treasure Chest Illustration */}
              <div className="relative mb-5 h-32 w-44">
                <div className="absolute inset-x-2 top-0 h-14 rounded-t-3xl border-2 border-amber-300 bg-gradient-to-b from-amber-500/80 to-rose-700/80 shadow-inner transition-transform duration-300 group-hover:-translate-y-2" />
                <div className="absolute inset-x-0 top-12 h-20 rounded-b-2xl border-2 border-amber-300 bg-gradient-to-b from-rose-800/90 to-[#2b0c2e] shadow-xl" />
                <div className="absolute top-10 left-1/2 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border-2 border-amber-200 bg-amber-400 text-[#2b0c2e] shadow-lg">
                  <Crown className="h-5 w-5" />
                </div>
              </div>
              <span className="inline-flex items-center gap-2 font-display text-2xl font-semibold text-amber-100">
                <Sparkles className="h-5 w-5 text-amber-300" />
                {lang === 'en' ? 'Open the Treasure Chest' : 'গুপ্তধনের সিন্দুক খোলো'}
              </span>
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            {selectedWish && (
              <div className="glass-card flex items-start justify-between gap-4 rounded-2xl border border-amber-300/45 p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <span className="text-3xl" aria-hidden="true">{selectedWish.icon}</span>
                  <div>
                    <p className="text-xs font-medium text-amber-200">
                      {lang === 'en' ? `Wish #${selectedWish.id} of 30` : `শুভেচ্ছা #${selectedWish.id} / ৩০`}
                    </p>
                    <h3 className="font-display text-xl font-semibold text-white">
                      {selectedWish.title[lang]}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-rose-100/90 sm:text-base">
                      {selectedWish.message[lang]}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="rounded-lg border border-white/15 px-3 py-1.5 text-xs text-rose-100 hover:bg-white/10 whitespace-nowrap shrink-0"
                >
                  {UI_TEXT.close[lang]}
                </button>
              </div>
            )}

            {/* 30 Premium Glowing Wish Cards Grid */}
            <div className="grid max-h-[460px] grid-cols-1 gap-3 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3">
              {LEVEL_7_TREASURE_WISHES.map((wish) => {
                const isSelected = selectedId === wish.id;
                return (
                  <button
                    key={wish.id}
                    type="button"
                    onClick={() => setSelectedId(wish.id)}
                    className={`glass-card group flex flex-col items-start rounded-2xl p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-300/50 ${
                      isSelected ? 'border-amber-300/70 bg-white/15' : ''
                    }`}
                  >
                    <div className="mb-2 flex w-full items-center justify-between">
                      <span className="text-2xl" aria-hidden="true">{wish.icon}</span>
                      <span className="tabular-nums text-xs text-amber-200/75">#{wish.id}</span>
                    </div>
                    <h3 className="font-display text-base font-semibold text-white group-hover:text-amber-200">
                      {wish.title[lang]}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-rose-100/80 sm:text-sm">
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
