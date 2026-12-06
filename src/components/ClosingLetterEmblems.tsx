import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Flower2,
  Heart,
  Home,
  MailOpen,
  PartyPopper,
  Sparkles,
} from 'lucide-react';
import { Lang } from '../data/birthdayContent';
import {
  CLOSING_LETTER_EMBLEMS,
  ClosingEmblemId,
  DEFAULT_HAPPINESS_ASSET,
} from '../data/closingEmblemsData';
import { soundEngine } from '../utils/soundEngine';

interface ClosingLetterEmblemsProps {
  lang: Lang;
}

const renderEmblemIcon = (
  id: ClosingEmblemId,
  className: string,
  color?: string
) => {
  const style = color ? { color } : undefined;
  switch (id) {
    case 'family':
      return <Home className={className} style={style} />;
    case 'friendship':
      return <Heart className={className} style={style} />;
    case 'lifestyle':
      return <Flower2 className={className} style={style} />;
    case 'future':
      return <Sparkles className={className} style={style} />;
    case 'happiness':
      return <PartyPopper className={className} style={style} />;
  }
};

export const ClosingLetterEmblems: React.FC<ClosingLetterEmblemsProps> = ({
  lang,
}) => {
  const [activeId, setActiveId] = useState<ClosingEmblemId>('family');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeIndex = CLOSING_LETTER_EMBLEMS.findIndex(
    (item) => item.id === activeId
  );
  const activeEmblem =
    CLOSING_LETTER_EMBLEMS[activeIndex >= 0 ? activeIndex : 0];

  const handleSelectEmblem = (id: ClosingEmblemId) => {
    soundEngine.playTap();
    setActiveId(id);
  };

  const handleStep = (direction: -1 | 1) => {
    const nextIdx =
      (activeIndex + direction + CLOSING_LETTER_EMBLEMS.length) %
      CLOSING_LETTER_EMBLEMS.length;
    handleSelectEmblem(CLOSING_LETTER_EMBLEMS[nextIdx].id);
  };

  return (
    <section
      aria-label={
        lang === 'en'
          ? 'Five Closing Letter Emblems'
          : 'পাঁচটি সমাপনী চিঠির প্রতীক'
      }
      className="glass-panel relative overflow-hidden rounded-3xl p-5 sm:p-8"
    >
      {/* Section Header */}
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold tracking-wider text-amber-200/90 uppercase">
          {lang === 'en'
            ? 'Five Keepsake Letters · Tap Any Emblem'
            : 'পাঁচটি স্মরণীয় চিঠি · যেকোনো প্রতীকে ট্যাপ করো'}
        </p>
        <h2
          className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl"
          style={{ textWrap: 'balance' }}
        >
          {lang === 'en'
            ? 'Closing Letters for Your Sweet 16'
            : 'তোমার ১৬তম জন্মদিনের পাঁচটি বিশেষ চিঠি'}
        </h2>
        <p className="mt-2 text-sm text-amber-100/80">
          {lang === 'en'
            ? 'Each emblem carries its own theme, keepsake photo, and a heartfelt letter written just for you.'
            : 'প্রতিটি প্রতীকের ওপরে রয়েছে স্থির ছবি, নিজস্ব আবহ এবং শুধু তোমার জন্য লেখা হৃদয়ছোঁয়া চিঠি।'}
        </p>
      </div>

      {/* Responsive 5-Card Grid */}
      <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {CLOSING_LETTER_EMBLEMS.map((emblem) => {
          const isActive = emblem.id === activeEmblem.id;
          const isBroken = Boolean(failedImages[emblem.id]);
          const shouldCropDefaultJoy =
            emblem.isDefaultHappinessCrop &&
            emblem.photoUrl === DEFAULT_HAPPINESS_ASSET;

          return (
            <button
              key={emblem.id}
              type="button"
              onClick={() => handleSelectEmblem(emblem.id)}
              aria-pressed={isActive}
              style={{
                background: emblem.theme.cardBg,
                borderColor: isActive
                  ? emblem.theme.borderActive
                  : emblem.theme.borderIdle,
                boxShadow: isActive ? emblem.theme.glowShadow : undefined,
              }}
              className={`group relative flex flex-col overflow-hidden rounded-2xl border text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 ${
                isActive
                  ? '-translate-y-1 ring-1 ring-white/35'
                  : 'hover:-translate-y-1 hover:border-white/40'
              }`}
            >
              {/* Static Proportioned Photo Frame Right Above Emblem */}
              <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-slate-950/60">
                {!isBroken ? (
                  <img
                    src={emblem.photoUrl}
                    alt={emblem.photoAlt[lang]}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [emblem.id]: true,
                      }))
                    }
                    className={`h-full w-full object-cover transition-transform duration-500 ${
                      shouldCropDefaultJoy
                        ? 'scale-[1.26] origin-[24%_46%] group-hover:scale-[1.32]'
                        : 'group-hover:scale-105'
                    }`}
                  />
                ) : (
                  <div
                    className="flex h-full w-full flex-col items-center justify-center gap-2 p-4"
                    style={{ background: emblem.theme.badgeBg }}
                  >
                    {renderEmblemIcon(
                      emblem.id,
                      'h-9 w-9 opacity-90',
                      emblem.theme.accentHex
                    )}
                    <span className="text-xs font-medium text-white/80">
                      {emblem.title[lang]}
                    </span>
                  </div>
                )}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
                <span className="pointer-events-none absolute top-2.5 left-2.5 text-[11px] font-semibold tracking-widest text-white/90 drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
                  {emblem.orderLabel}
                </span>
              </div>

              {/* Emblem Medallion & Card Title */}
              <div className="flex flex-1 flex-col items-center px-3.5 pt-1 pb-4 text-center">
                <div
                  className={`relative -mt-6 flex h-12 w-12 items-center justify-center rounded-2xl border shadow-lg transition-transform duration-300 ${
                    isActive
                      ? 'scale-105 border-white/60'
                      : 'border-white/25 group-hover:scale-105'
                  }`}
                  style={{ background: emblem.theme.badgeBg }}
                >
                  {renderEmblemIcon(
                    emblem.id,
                    'h-5 w-5 transition-transform duration-300 group-hover:scale-110',
                    emblem.theme.accentHex
                  )}
                </div>

                <h3
                  className={`mt-3 font-display text-base font-bold leading-snug ${emblem.theme.titleColorClass}`}
                >
                  {emblem.title[lang]}
                </h3>
                <p
                  className={`mt-1 text-xs leading-snug ${emblem.theme.subtitleColorClass}`}
                >
                  {emblem.tagline[lang]}
                </p>

                <div className="mt-auto pt-3">
                  <span
                    className="inline-flex items-center gap-1.5 text-xs font-semibold transition-opacity"
                    style={{
                      color: isActive ? emblem.theme.accentHex : 'rgba(255,255,255,0.72)',
                    }}
                  >
                    <MailOpen className="h-3.5 w-3.5" />
                    <span>
                      {isActive
                        ? lang === 'en'
                          ? 'Reading Letter'
                          : 'চিঠি খোলা আছে'
                        : lang === 'en'
                        ? 'Open Letter'
                        : 'চিঠি পড়ো'}
                    </span>
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Opened Full Letter Reader Panel */}
      <article
        key={activeEmblem.id}
        style={{
          background: activeEmblem.theme.readerBg,
          borderColor: activeEmblem.theme.borderActive,
          boxShadow: activeEmblem.theme.glowShadow,
        }}
        className="animate-gift-reveal mt-6 rounded-3xl border p-5 sm:p-8 md:p-10"
      >
        {/* Letter Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5">
          <div className="flex items-center gap-3.5">
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/30 shadow-md"
              style={{ background: activeEmblem.theme.badgeBg }}
            >
              {renderEmblemIcon(
                activeEmblem.id,
                'h-6 w-6',
                activeEmblem.theme.accentHex
              )}
            </div>
            <div>
              <p
                className="text-xs font-semibold tracking-wider uppercase"
                style={{ color: activeEmblem.theme.accentHex }}
              >
                {lang === 'en'
                  ? `Letter ${activeEmblem.orderLabel} of 05 · ${activeEmblem.tagline.en}`
                  : `চিঠি ${activeEmblem.orderLabel} / ০৫ · ${activeEmblem.tagline.bn}`}
              </p>
              <h3
                className={`mt-0.5 font-display text-2xl font-bold sm:text-3xl ${activeEmblem.theme.titleColorClass}`}
              >
                {activeEmblem.title[lang]}
              </h3>
            </div>
          </div>

          <span className="text-xs font-medium text-white/70">
            {lang === 'en'
              ? 'Switch freely using the emblems or buttons below'
              : 'নিচের বাটন বা ওপরের প্রতীক থেকে সহজেই চিঠি বদলাও'}
          </span>
        </div>

        {/* Full Letter Body */}
        <div className="mx-auto mt-6 max-w-3xl space-y-4">
          <p
            className="font-display text-lg font-semibold sm:text-xl"
            style={{ color: activeEmblem.theme.accentHex }}
          >
            {activeEmblem.salutation[lang]}
          </p>

          {activeEmblem.paragraphs[lang].map((paragraph, idx) => (
            <p
              key={idx}
              className="text-sm leading-relaxed text-amber-50/95 sm:text-base sm:leading-7"
            >
              {paragraph}
            </p>
          ))}

          {/* Closing Blessing & Signature */}
          <div className="mt-6 border-t border-white/15 pt-5">
            <p className="font-display text-base italic text-white/90">
              “{activeEmblem.closingBlessing[lang]}”
            </p>
            <p
              className="mt-3 whitespace-pre-line font-display text-base font-semibold sm:text-lg"
              style={{ color: activeEmblem.theme.accentHex }}
            >
              {activeEmblem.signature[lang]}
            </p>
          </div>
        </div>

        {/* Easy Prev / Next Letter Navigation */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={() => handleStep(-1)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/15 whitespace-nowrap shrink-0"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>
              {lang === 'en' ? 'Previous Letter' : 'আগের চিঠি'}
            </span>
          </button>

          <div
            className="flex flex-wrap items-center justify-center gap-1.5"
            aria-label="Letter progress"
          >
            {CLOSING_LETTER_EMBLEMS.map((item) => {
              const current = item.id === activeEmblem.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectEmblem(item.id)}
                  aria-label={item.title[lang]}
                  aria-current={current ? 'true' : undefined}
                  style={{
                    borderColor: current
                      ? item.theme.borderActive
                      : 'rgba(255,255,255,0.14)',
                    backgroundColor: current
                      ? 'rgba(255,255,255,0.14)'
                      : 'rgba(255,255,255,0.04)',
                    color: current
                      ? item.theme.accentHex
                      : 'rgba(255,255,255,0.72)',
                  }}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border text-xs font-semibold transition-all duration-200 hover:bg-white/10"
                >
                  {item.orderLabel}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => handleStep(1)}
            style={{ background: activeEmblem.theme.buttonGradient }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-transform hover:-translate-y-0.5 whitespace-nowrap shrink-0"
          >
            <span>{lang === 'en' ? 'Next Letter' : 'পরের চিঠি'}</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </article>
    </section>
  );
};
