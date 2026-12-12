import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, KeyRound, Sparkles } from 'lucide-react';
import { Lang, LEVEL_2_DATA, UI_TEXT } from '../../data/birthdayContent';
import { MoodVibe } from '../../data/personalJourneyData';
import { soundEngine } from '../../utils/soundEngine';

interface Level2DoorProps {
  lang: Lang;
  moodVibe: MoodVibe | null;
  onDoorOpened: () => void;
  onNext: () => void;
  onBack: () => void;
}

export const Level2Door: React.FC<Level2DoorProps> = ({
  lang,
  moodVibe,
  onDoorOpened,
  onNext,
  onBack,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenDoor = () => {
    if (isOpen) return;
    setIsOpen(true);
    onDoorOpened();
  };

  const canProceed = isOpen;

  return (
    <section className="mx-auto flex min-h-[calc(100vh-8.5rem)] max-w-4xl flex-col items-center justify-center px-4 py-8 sm:px-6">
      <div className="glass-panel w-full rounded-3xl p-6 sm:p-10">
        <div className="mb-8 text-center">
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
            {LEVEL_2_DATA.title[lang]}
          </h2>
          <p className="mt-2 text-sm text-rose-100/80 sm:text-base">
            {LEVEL_2_DATA.instruction[lang]}
          </p>
        </div>

        <div className="flex flex-col items-center justify-center gap-8 md:flex-row md:gap-12">
          {/* Interactive 3D Arched Door */}
          <div className="relative flex items-center justify-center" style={{ perspective: '1250px' }}>
            {isOpen && (
              <div
                aria-hidden="true"
                className="animate-pulse-soft pointer-events-none absolute -inset-6 rounded-t-[8rem] rounded-b-3xl bg-gradient-to-t from-amber-300/20 via-pink-400/15 to-purple-400/10 blur-2xl"
              />
            )}
            <div className="relative h-80 w-56 rounded-t-[7rem] rounded-b-xl border-4 border-amber-300/45 bg-gradient-to-b from-amber-200/30 via-rose-400/25 to-fuchsia-900/40 p-2 shadow-[0_0_65px_rgba(251,191,36,0.3)] sm:h-96 sm:w-64">
              {/* Glowing Portal Inside */}
              <div
                className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-t-[6.5rem] rounded-b-lg p-4 text-center transition-all duration-700 ${
                  isOpen
                    ? 'bg-gradient-to-b from-amber-200/45 via-pink-400/30 to-purple-900/60 shadow-[inset_0_0_55px_rgba(253,230,138,0.55)]'
                    : 'bg-gradient-to-b from-amber-100/25 via-rose-300/20 to-purple-900/50'
                }`}
              >
                {isOpen && (
                  <>
                    <span
                      aria-hidden="true"
                      className="animate-chest-beam pointer-events-none absolute inset-0 bg-gradient-to-t from-amber-300/40 via-pink-200/20 to-transparent"
                    />
                    {[0, 1, 2, 3, 4].map((mote) => (
                      <span
                        key={mote}
                        aria-hidden="true"
                        style={{
                          left: `${22 + mote * 14}%`,
                          bottom: `${16 + (mote % 3) * 22}%`,
                          animationDelay: `${mote * 0.35}s`,
                        }}
                        className="animate-float-slow pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-amber-100/80 shadow-[0_0_8px_#fde68a]"
                      />
                    ))}
                  </>
                )}
                <Sparkles className="relative z-10 mb-3 h-10 w-10 animate-pulse-soft text-amber-200" />
                <p className="relative z-10 font-display text-2xl font-semibold text-amber-100">
                  {lang === 'en' ? 'Sweet 16' : '১৬তম জন্মদিন'}
                </p>
                <p className="relative z-10 mt-1 text-xs text-rose-100/85">
                  {lang === 'en' ? 'For Mitali' : 'মিতালির জন্য'}
                </p>
              </div>

              {/* Swinging Door Leaf */}
              <button
                type="button"
                onClick={handleOpenDoor}
                aria-label={LEVEL_2_DATA.doorLabel[lang]}
                style={{
                  transformOrigin: 'left center',
                  transform: isOpen ? 'rotateY(-116deg)' : 'rotateY(0deg)',
                }}
                className="group absolute inset-2 flex cursor-pointer flex-col items-center justify-center rounded-t-[6.3rem] rounded-b-lg border border-amber-200/50 bg-gradient-to-br from-[#3b154c] via-[#5b1d5c] to-[#2b0f3a] shadow-inner transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:brightness-110"
              >
                {/* Decorative Inner Arch */}
                <div className="flex h-[84%] w-[82%] flex-col items-center justify-center gap-3 rounded-t-[5.2rem] rounded-b-md border border-amber-300/35 bg-white/[0.03] px-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-amber-300/50 bg-amber-300/15 text-amber-200 shadow-[0_0_24px_rgba(251,191,36,0.4)] transition-transform duration-300 group-hover:scale-110">
                    <KeyRound className="h-5 w-5" />
                  </div>
                  <span className="font-display text-lg font-medium text-amber-100">
                    {LEVEL_2_DATA.doorLabel[lang]}
                  </span>
                </div>
                {/* Golden Handle */}
                <span className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-amber-300 shadow-[0_0_14px_rgba(252,211,77,0.95)] transition-transform duration-300 group-hover:scale-125" />
              </button>
            </div>
          </div>

          {/* Personalized Reveal Panel */}
          <div className="flex-1 text-center md:text-left">
            {isOpen ? (
              <div className="animate-gift-reveal glass-card space-y-4 rounded-2xl p-6 transition-all duration-500">
                <p className="text-xs font-medium text-amber-200">
                  {lang === 'en' ? 'Door Unlocked · Welcome Inside' : 'দরজা খুলে গেছে · ভেতরে স্বাগতম'}
                </p>
                <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                  {LEVEL_2_DATA.revealTitle[lang]}
                </h3>
                <p className="text-sm leading-relaxed text-rose-100/90 sm:text-base">
                  {LEVEL_2_DATA.revealBody[lang]}
                </p>
              </div>
            ) : (
              <div className="glass-card space-y-3 rounded-2xl p-6 text-rose-100/75">
                <p className="font-display text-xl text-white">
                  {lang === 'en' ? 'A Secret Awaits Inside…' : 'ভেতরে একটি গোপন সারপ্রাইজ অপেক্ষা করছে…'}
                </p>
                <p className="text-sm leading-relaxed">
                  {lang === 'en'
                    ? 'Click the glowing door to reveal a birthday message crafted exclusively for Mitali by Sham-shine.'
                    : 'শাম-শাইনের তৈরি মিতালির জন্য বিশেষ জন্মদিনের বার্তাটি দেখতে উজ্জ্বল দরজায় ক্লিক করো।'}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Row */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-rose-100 transition-colors hover:bg-white/10 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{UI_TEXT.back[lang]}</span>
          </button>

          {canProceed && (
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
