import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Crown, Images, Moon, Sparkles, X } from 'lucide-react';
import {
  BISMILLAH_OPENING,
  Lang,
  LEVEL_1_DATA,
  PERMANENT_HERO_PHOTO_URL,
  UI_TEXT,
} from '../../data/birthdayContent';
import {
  DRINK_OPTIONS,
  DrinkChoice,
  MoodVibe,
} from '../../data/personalJourneyData';
import { soundEngine } from '../../utils/soundEngine';
import { ButterflySvg } from '../FloatingDecorations';

interface Level1WelcomeProps {
  lang: Lang;
  customHeadline: string;
  customSubheadline: string;
  selectedDrink: DrinkChoice | null;
  moodVibe: MoodVibe | null;
  onSelectDrink: (drink: DrinkChoice) => void;
  onStart: () => void;
  onUnlockEasterEgg: (id: string) => void;
  onOpenGallery?: () => void;
}

export const Level1Welcome: React.FC<Level1WelcomeProps> = ({
  lang,
  customHeadline,
  customSubheadline,
  selectedDrink,
  moodVibe,
  onSelectDrink,
  onStart,
  onUnlockEasterEgg,
  onOpenGallery,
}) => {
  const [crownTaps, setCrownTaps] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [needChoiceHint, setNeedChoiceHint] = useState(false);
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [heroError, setHeroError] = useState(false);
  const heroImgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = heroImgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setHeroLoaded(true);
    }
  }, []);

  const handleCrownTap = () => {
    const next = crownTaps + 1;
    setCrownTaps(next);
    if (next >= 3) {
      onUnlockEasterEgg('crown');
      setCrownTaps(0);
    }
  };

  const handleStartClick = () => {
    if (!selectedDrink) {
      soundEngine.playTap();
      setNeedChoiceHint(true);
      return;
    }
    onStart();
  };

  return (
    <section className="relative mx-auto max-w-5xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
      {/* Bismillahir Rahmanir Rahim Spiritual Opening Banner */}
      <div className="glass-panel relative overflow-hidden rounded-3xl border border-amber-300/30 px-6 py-6 text-center sm:px-10 sm:py-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-teal-400/10 via-amber-300/10 to-rose-400/10"
        />
        <div className="relative z-10 mx-auto max-w-2xl space-y-2">
          <div className="flex items-center justify-center gap-3 text-amber-200/80">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-amber-300/60 sm:w-16" />
            <Moon className="h-4 w-4 fill-amber-200/35 text-amber-200" />
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-amber-300/60 sm:w-16" />
          </div>
          <p
            dir="rtl"
            lang="ar"
            className="font-arabic text-2xl leading-relaxed font-semibold tracking-wide text-amber-200 drop-shadow-[0_0_20px_rgba(251,191,36,0.35)] sm:text-3xl md:text-4xl"
          >
            {BISMILLAH_OPENING.arabic}
          </p>
          <p className="font-display text-sm font-semibold tracking-wide text-amber-100/95 sm:text-base">
            {BISMILLAH_OPENING.transliteration}
          </p>
          <p className="text-xs text-teal-100/85 sm:text-sm">
            {BISMILLAH_OPENING.meaning[lang]}
          </p>
          <p className="pt-1 text-xs leading-relaxed text-amber-50/75 sm:text-sm">
            {BISMILLAH_OPENING.blessing[lang]}
          </p>
        </div>
      </div>

      <div
        className="glass-panel relative w-full overflow-hidden rounded-3xl p-6 transition-all duration-500 sm:p-10 md:p-12"
        style={{ borderColor: moodVibe?.borderTint ?? undefined }}
      >
        {/* Corner Ambient Butterflies */}
        <div className="animate-float-sway pointer-events-none absolute top-5 right-6 opacity-75">
          <ButterflySvg colorA="#f4a2b8" colorB="#f5c76b" className="h-10 w-10" />
        </div>
        <div
          className="animate-float-sway pointer-events-none absolute bottom-6 left-6 opacity-65"
          style={{ animationDelay: '1.6s' }}
        >
          <ButterflySvg colorA="#5eead4" colorB="#f9a8d4" className="h-9 w-9" />
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          {/* Left Hero Copy + Question 1 of 3 */}
          <div className="space-y-5 text-center lg:text-left">
            <div className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
              <button
                type="button"
                onClick={handleCrownTap}
                title={lang === 'en' ? 'Sweet 16 Crown' : 'ষোড়শী মুকুট'}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-300/30 bg-amber-300/10 px-3 py-1.5 text-xs font-medium text-amber-200 transition-transform hover:scale-105 active:scale-95"
              >
                <Crown className="h-4 w-4 text-amber-300" />
                <span>{lang === 'en' ? 'Sweet 16 · Lunar Edition' : '১৬তম জন্মদিন · চাঁদের আলো'}</span>
              </button>
              <span className="text-xs text-amber-100/80">
                {LEVEL_1_DATA.kicker[lang]}
              </span>
            </div>

            <div className="space-y-2">
              <p className="font-display text-sm font-medium tracking-wider text-amber-200/95 sm:text-base">
                {lang === 'en'
                  ? 'Onward to Brighter Horizons'
                  : 'উজ্জ্বল দিগন্তের পথে শুভযাত্রা'}
              </p>
              <h1
                className="font-display text-4xl leading-tight font-semibold tracking-tight text-white sm:text-5xl md:text-6xl"
                style={{ textWrap: 'balance' }}
              >
                {lang === 'en' ? customHeadline : LEVEL_1_DATA.headline.bn}
              </h1>
            </div>

            <p className="mx-auto max-w-xl text-base leading-relaxed text-amber-50/85 sm:text-lg lg:mx-0">
              {lang === 'en' ? customSubheadline : LEVEL_1_DATA.subheadline.bn}
            </p>

            {/* Quick Pick 1 of 3: Tea vs Coffee */}
            <div className="glass-card rounded-2xl border border-white/15 p-4 text-left">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-semibold tracking-wide text-amber-200/90">
                    {lang === 'en' ? 'Quick Pick · 1 of 3' : 'সহজ পছন্দ · ১ / ৩'}
                  </p>
                  <p className="font-display text-sm font-semibold text-white sm:text-base">
                    {lang === 'en'
                      ? 'Tea or Coffee — which cup feels most like you?'
                      : 'চা নাকি কফি — কোন কাপটি তোমার সবচেয়ে প্রিয়?'}
                  </p>
                </div>
                {selectedDrink && (
                  <span
                    className="inline-flex items-center gap-1 text-xs font-semibold"
                    style={{ color: moodVibe?.accentHex ?? '#fde68a' }}
                  >
                    <Check className="h-3.5 w-3.5" />
                    {lang === 'en' ? 'Picked' : 'নির্বাচিত'}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                {DRINK_OPTIONS.map((opt) => {
                  const active = selectedDrink === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        soundEngine.playTap();
                        setNeedChoiceHint(false);
                        onSelectDrink(opt.value);
                      }}
                      style={{
                        borderColor: active ? opt.vibe.accentHex : undefined,
                        boxShadow: active
                          ? `0 10px 24px -10px ${opt.vibe.auraTint}`
                          : undefined,
                      }}
                      className={`group flex min-h-[68px] items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all duration-200 ${
                        active
                          ? 'bg-white/15 scale-[1.01]'
                          : 'border-white/15 bg-white/[0.04] hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.08]'
                      }`}
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-xl transition-transform duration-200 group-hover:scale-110">
                        {opt.emoji}
                      </span>
                      <div className="min-w-0 flex-1">
                        <span className="block font-display text-sm font-semibold text-white sm:text-base">
                          {opt.label[lang]}
                        </span>
                        <span className="block text-[11px] text-amber-100/70 line-clamp-1">
                          {opt.hint[lang]}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {needChoiceHint && !selectedDrink && (
                <p className="mt-2.5 text-xs font-medium text-amber-200">
                  {lang === 'en'
                    ? 'Tap Tea or Coffee above to start the adventure.'
                    : 'অ্যাডভেঞ্চার শুরু করতে চা বা কফি বেছে নাও।'}
                </p>
              )}
            </div>

            {/* Primary CTA */}
            <div className="flex flex-col items-center gap-4 pt-1 sm:flex-row lg:justify-start">
              <button
                type="button"
                onClick={handleStartClick}
                style={moodVibe ? { background: moodVibe.buttonGradient } : undefined}
                className={`group relative inline-flex min-h-[48px] items-center justify-center gap-3 overflow-hidden rounded-2xl px-8 py-3.5 text-base font-semibold text-white shadow-[0_12px_35px_-8px_rgba(245,199,107,0.55)] transition-all duration-200 whitespace-nowrap shrink-0 ${
                  selectedDrink
                    ? 'bg-gradient-to-r from-amber-400 via-rose-400 to-pink-500 hover:-translate-y-0.5 active:translate-y-0'
                    : 'bg-white/15 text-amber-100/80 hover:bg-white/20'
                }`}
              >
                {selectedDrink && (
                  <span className="animate-shimmer pointer-events-none absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                )}
                <Sparkles className="h-5 w-5" />
                <span>{LEVEL_1_DATA.startButton[lang]}</span>
                <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Single Permanent Top-Frame Photo (Always Visible to Every Visitor) */}
          <div className="order-first flex flex-col items-center justify-center lg:order-last">
            <div className="animate-float-slow animate-frame-glow relative flex h-64 w-56 flex-col items-center justify-center overflow-hidden rounded-[2rem] border border-pink-200/45 bg-gradient-to-br from-pink-400/25 via-purple-400/20 to-sky-400/25 p-3 shadow-[0_24px_60px_-14px_rgba(236,72,153,0.45)] sm:h-72 sm:w-64">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={lang === 'en' ? 'View Mitali portrait' : 'মিতালির ছবি দেখো'}
                className="group relative h-full w-full overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#12263a] via-[#1c354c] to-[#261a36]"
              >
                {!heroError ? (
                  <img
                    ref={heroImgRef}
                    src={PERMANENT_HERO_PHOTO_URL}
                    alt={lang === 'en' ? 'Mitali portrait' : 'মিতালির ছবি'}
                    referrerPolicy="no-referrer"
                    loading="eager"
                    decoding="sync"
                    fetchPriority="high"
                    onLoad={() => setHeroLoaded(true)}
                    onError={() => setHeroError(true)}
                    className={`h-full w-full object-cover transition-all duration-300 ease-out group-hover:scale-105 ${
                      heroLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.01]'
                    }`}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center">
                    <Crown className="h-9 w-9 text-amber-200/90" />
                    <span className="font-display text-sm font-semibold text-amber-100">
                      {lang === 'en' ? 'Mitali · Sweet 16' : 'মিতালি · ১৬তম জন্মদিন'}
                    </span>
                  </div>
                )}
              </button>
              <div className="pointer-events-none absolute -top-1 -right-1 text-xl">🌙</div>
              <div className="pointer-events-none absolute -bottom-1 -left-1 text-xl">✨</div>
            </div>
            <p className="mt-3 text-center text-xs text-amber-100/70">
              {lang === 'en'
                ? 'Tap the crown 3 times for a hidden du’a note'
                : 'গোপন বার্তার জন্য মুকুটে ৩ বার ট্যাপ করো'}
            </p>
            {onOpenGallery && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  onOpenGallery();
                }}
                className="mt-2.5 inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-pink-200/30 bg-pink-400/10 px-3.5 py-1.5 text-xs font-medium text-pink-100 transition-colors hover:bg-pink-400/20"
              >
                <Images className="h-3.5 w-3.5 text-pink-200" />
                <span>{lang === 'en' ? 'Keepsake Photo Gallery' : 'স্মৃতির ফটো গ্যালারি'}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* View-Only Photo Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md">
          <div className="glass-panel relative w-full max-w-2xl rounded-3xl p-4 sm:p-6">
            <div className="mb-3 flex items-center justify-between gap-4">
              <p className="truncate font-display text-lg font-semibold text-white">
                {lang === 'en' ? 'Mitali · Sweet 16' : 'মিতালি · ১৬তম জন্মদিন'}
              </p>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label={UI_TEXT.close[lang]}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              src={PERMANENT_HERO_PHOTO_URL}
              alt={lang === 'en' ? 'Mitali portrait' : 'মিতালির ছবি'}
              referrerPolicy="no-referrer"
              className="mx-auto max-h-[70vh] w-auto rounded-2xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
};
