import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Check,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { Lang, LEVEL_10_FINALE, UI_TEXT } from '../../data/birthdayContent';
import {
  computePersonalityProfile,
  DRINK_OPTIONS,
  EVERYDAY_FAVORITE_OPTIONS,
  FLOWER_OPTIONS,
  JourneyAnswers,
  MoodVibe,
  PersonalityProfile,
} from '../../data/personalJourneyData';
import { soundEngine } from '../../utils/soundEngine';
import { ClosingLetterEmblems } from '../ClosingLetterEmblems';
import { FinalSecretNote } from '../FinalSecretNote';
import { ButterflySvg } from '../FloatingDecorations';
import { PhotoGallery } from '../PhotoGallery';

interface Level10FinaleProps {
  lang: Lang;
  answers: JourneyAnswers;
  moodVibe: MoodVibe | null;
  isSubmitted: boolean;
  unlockedBadgeCount: number;
  onToggleEverydayFavorite: (item: string) => void;
  onSubmitJourney: (profile: PersonalityProfile) => void;
  onLaunchFireworks: () => void;
  onOpenBadges: () => void;
  onReplay: () => void;
  onBack: () => void;
}

export const Level10Finale: React.FC<Level10FinaleProps> = ({
  lang,
  answers,
  moodVibe,
  isSubmitted,
  unlockedBadgeCount,
  onToggleEverydayFavorite,
  onSubmitJourney,
  onLaunchFireworks,
  onOpenBadges,
  onReplay,
  onBack,
}) => {
  const [phase, setPhase] = useState<'favorites' | 'complete'>(() =>
    isSubmitted ? 'complete' : 'favorites'
  );

  const profile = computePersonalityProfile(answers);
  const accentHex = moodVibe?.accentHex ?? '#fbbf24';
  const accentBorder = moodVibe?.borderTint ?? 'rgba(251, 191, 36, 0.4)';

  useEffect(() => {
    if (phase === 'complete') {
      onLaunchFireworks();
    }
  }, [phase, onLaunchFireworks]);

  const hasFavorites = answers.everydayFavorites.length > 0;

  const handleComplete = () => {
    if (!hasFavorites) return;
    soundEngine.playFanfare();
    onSubmitJourney(profile);
    setPhase('complete');
  };

  if (phase === 'favorites') {
    return (
      <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <div
          className="glass-panel rounded-3xl border p-6 sm:p-10"
          style={{ borderColor: accentBorder }}
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold tracking-wide" style={{ color: accentHex }}>
              {lang === 'en' ? 'Quick Pick · 3 of 3' : 'সহজ পছন্দ · ৩ / ৩'}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                hasFavorites ? 'text-emerald-200' : 'text-amber-100/65'
              }`}
            >
              <Check className={`h-3.5 w-3.5 ${hasFavorites ? 'text-emerald-300' : 'opacity-40'}`} />
              <span>
                {hasFavorites
                  ? lang === 'en'
                    ? `${answers.everydayFavorites.length} selected · Ready`
                    : `${answers.everydayFavorites.length}টি নির্বাচিত`
                  : lang === 'en'
                  ? 'Tap one or more favorites'
                  : 'এক বা একাধিক বেছে নাও'}
              </span>
            </span>
          </div>

          <h2
            className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl"
            style={{ textWrap: 'balance' }}
          >
            {lang === 'en'
              ? 'Which simple everyday moments make you smile?'
              : 'প্রতিদিনের কোন ছোট ছোট মুহূর্তগুলো তোমার মন ভালো করে দেয়?'}
          </h2>
          <p className="mt-1.5 text-sm text-amber-100/80">
            {lang === 'en'
              ? 'Tap one or more everyday favorites — no typing needed.'
              : 'শুধু ট্যাপ করে এক বা একাধিক প্রিয় মুহূর্ত বেছে নাও।'}
          </p>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {EVERYDAY_FAVORITE_OPTIONS.map((opt) => {
              const selected = answers.everydayFavorites.includes(opt.value);
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    onToggleEverydayFavorite(opt.value);
                  }}
                  style={{
                    borderColor: selected ? accentHex : undefined,
                    boxShadow: selected
                      ? `0 10px 26px -10px ${moodVibe?.auraTint ?? 'rgba(251,191,36,0.4)'}`
                      : undefined,
                  }}
                  className={`group flex items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-all duration-200 ${
                    selected
                      ? 'bg-white/15 scale-[1.01]'
                      : 'border-white/15 bg-white/[0.04] hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.08]'
                  }`}
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-2xl transition-transform duration-200 group-hover:scale-110">
                    {opt.emoji}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-sm font-semibold text-white sm:text-base">
                      {opt.label[lang]}
                    </p>
                    <p className="mt-0.5 text-xs text-amber-100/75">
                      {opt.hint[lang]}
                    </p>
                  </div>
                  {selected && (
                    <span
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[#121622]"
                      style={{ backgroundColor: accentHex }}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                onBack();
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-rose-100 transition-colors hover:bg-white/10 whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{UI_TEXT.back[lang]}</span>
            </button>

            <button
              type="button"
              disabled={!hasFavorites}
              onClick={handleComplete}
              style={
                hasFavorites && moodVibe
                  ? { background: moodVibe.buttonGradient }
                  : undefined
              }
              className={`inline-flex min-h-[46px] items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold shadow-lg transition-all whitespace-nowrap shrink-0 ${
                hasFavorites
                  ? 'bg-gradient-to-r from-amber-400 via-rose-400 to-pink-500 text-white hover:-translate-y-0.5'
                  : 'cursor-not-allowed bg-white/10 text-amber-100/45'
              }`}
            >
              <Check className="h-4 w-4" />
              <span>
                {lang === 'en' ? 'Finish & Celebrate' : 'সম্পন্ন করে উদযাপন দেখো'}
              </span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  const drinkInfo = DRINK_OPTIONS.find((d) => d.value === answers.drink);
  const flowerLabels = answers.flowers
    .map((v) => {
      const f = FLOWER_OPTIONS.find((item) => item.value === v);
      return f ? `${f.emoji} ${f.label[lang]}` : v;
    })
    .join(', ');
  const favoriteLabels = answers.everydayFavorites
    .map((v) => {
      const fav = EVERYDAY_FAVORITE_OPTIONS.find((item) => item.value === v);
      return fav ? `${fav.emoji} ${fav.label[lang]}` : v;
    })
    .join(', ');

  return (
    <section className="relative mx-auto max-w-5xl space-y-6 px-4 py-6 sm:px-6">
      {/* Personality Summary Card */}
      <div
        className="animate-gift-reveal glass-panel relative overflow-hidden rounded-3xl border p-6 sm:p-10"
        style={{ borderColor: accentBorder }}
      >
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
          <div
            className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl border border-amber-300/40 bg-white/10 text-5xl shadow-xl"
            style={{
              boxShadow: `0 0 40px ${moodVibe?.auraTint ?? 'rgba(251, 191, 36, 0.35)'}`,
            }}
          >
            {profile.icon}
          </div>

          <div className="flex-1 space-y-2.5">
            <p className="text-xs font-semibold tracking-wide" style={{ color: accentHex }}>
              {lang === 'en' ? 'Your Sweet 16 Summary Card' : 'তোমার জন্মদিনের সারসংক্ষেপ কার্ড'}
            </p>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              {profile.title[lang]}
            </h2>
            <p className="text-sm leading-relaxed text-amber-50/90 sm:text-base">
              {profile.description[lang]}
            </p>

            {/* Unboxed Metadata Traits */}
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 pt-1 text-xs text-amber-200/90 md:justify-start">
              {profile.traits.map((t, idx) => (
                <React.Fragment key={idx}>
                  <span>{t[lang]}</span>
                  {idx < profile.traits.length - 1 && <span aria-hidden="true">·</span>}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* Clean 3-Question Summary */}
        <div className="mt-6 grid grid-cols-1 gap-3 border-t border-white/10 pt-5 sm:grid-cols-3">
          <div className="glass-card rounded-xl p-3.5 text-center sm:text-left">
            <p className="text-[11px] text-amber-100/70">
              {lang === 'en' ? 'Favorite Cup' : 'পছন্দের পানীয়'}
            </p>
            <p className="mt-1 font-display text-sm font-semibold text-white">
              {drinkInfo ? `${drinkInfo.emoji} ${drinkInfo.label[lang]}` : '—'}
            </p>
          </div>
          <div className="glass-card rounded-xl p-3.5 text-center sm:text-left">
            <p className="text-[11px] text-amber-100/70">
              {lang === 'en' ? 'Favorite Flowers' : 'প্রিয় ফুল'}
            </p>
            <p className="mt-1 font-display text-sm font-semibold text-white">
              {flowerLabels || '—'}
            </p>
          </div>
          <div className="glass-card rounded-xl p-3.5 text-center sm:text-left">
            <p className="text-[11px] text-amber-100/70">
              {lang === 'en' ? 'Everyday Favorites' : 'প্রতিদিনের আনন্দ'}
            </p>
            <p className="mt-1 font-display text-sm font-semibold text-white">
              {favoriteLabels || '—'}
            </p>
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-emerald-200/90">
          {lang === 'en'
            ? `${unlockedBadgeCount}/10 Milestone Badges earned along the journey.`
            : `এই যাত্রায় ${unlockedBadgeCount}/১০ ব্যাজ অর্জিত হয়েছে।`}
        </p>
      </div>

      {/* Main Grand Celebration Panel */}
      <div className="glass-panel relative overflow-hidden rounded-3xl p-6 text-center sm:p-12">
        <div className="animate-float-sway pointer-events-none absolute top-6 left-6 opacity-80">
          <ButterflySvg colorA="#f4a2b8" colorB="#f5c76b" className="h-10 w-10" />
        </div>
        <div
          className="animate-float-sway pointer-events-none absolute top-8 right-8 opacity-80"
          style={{ animationDelay: '1.3s' }}
        >
          <ButterflySvg colorA="#5eead4" colorB="#f4a2b8" className="h-10 w-10" />
        </div>

        <p className="text-xs font-medium text-amber-200 sm:text-sm">
          {LEVEL_10_FINALE.subBadge[lang]}
        </p>

        <h1
          className="mt-4 bg-gradient-to-r from-amber-200 via-rose-200 to-amber-300 bg-clip-text font-display text-4xl font-bold tracking-tight text-transparent drop-shadow-[0_6px_28px_rgba(251,191,36,0.45)] sm:text-6xl"
          style={{ textWrap: 'balance' }}
        >
          🎉 {LEVEL_10_FINALE.headline[lang]} ✨
        </h1>

        {/* Sweet 16 Crest */}
        <div className="my-8 flex justify-center">
          <div className="animate-float-slow animate-frame-glow flex h-44 w-44 flex-col items-center justify-center rounded-full border-2 border-pink-300/55 bg-gradient-to-br from-pink-500/20 via-purple-400/20 to-sky-400/25 shadow-[0_0_55px_rgba(244,114,182,0.38)]">
            <span className="font-display text-5xl font-bold text-amber-200">
              {lang === 'en' ? '16' : '১৬'}
            </span>
            <span className="mt-1 font-display text-base text-white">
              {lang === 'en' ? 'Mitali' : 'মিতালি'}
            </span>
          </div>
        </div>

        <p className="mx-auto max-w-2xl text-base leading-relaxed text-rose-50/95 sm:text-lg">
          {LEVEL_10_FINALE.message[lang]}
        </p>

        {/* Celebratory Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onLaunchFireworks();
            }}
            style={moodVibe ? { background: moodVibe.buttonGradient } : undefined}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 via-rose-400 to-pink-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5 whitespace-nowrap shrink-0"
          >
            <Sparkles className="h-4 w-4" />
            <span>{LEVEL_10_FINALE.launchFireworks[lang]}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onOpenBadges();
            }}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-2xl border border-amber-300/35 bg-amber-300/10 px-5 py-3 text-sm font-medium text-amber-100 transition-colors hover:bg-amber-300/20 whitespace-nowrap shrink-0"
          >
            <Award className="h-4 w-4 text-amber-300" />
            <span>{UI_TEXT.badges[lang]}</span>
          </button>
        </div>

        {/* Footer Navigation */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onBack();
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-rose-100 transition-colors hover:bg-white/10 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{UI_TEXT.back[lang]}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onReplay();
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-rose-100 transition-colors hover:bg-white/10 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-4 w-4" />
            <span>{LEVEL_10_FINALE.replay[lang]}</span>
          </button>
        </div>
      </div>

      {/* Upgraded Keepsake Photo Gallery with Multi-Upload & Auto Slideshow */}
      <PhotoGallery lang={lang} />

      {/* 5 Themed Closing Letter Emblems with Static Top Photos */}
      <ClosingLetterEmblems lang={lang} />

      {/* Quiet Final Secret Feeling for Mitali */}
      <FinalSecretNote lang={lang} />
    </section>
  );
};
