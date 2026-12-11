import React from 'react';
import { Lock, Moon } from 'lucide-react';
import { FINAL_SECRET_MESSAGE, Lang } from '../data/birthdayContent';

interface FinalSecretNoteProps {
  lang: Lang;
}

export const FinalSecretNote: React.FC<FinalSecretNoteProps> = ({ lang }) => {
  return (
    <section
      aria-label={FINAL_SECRET_MESSAGE.title[lang]}
      className="glass-panel relative overflow-hidden rounded-3xl border border-amber-200/25 p-6 sm:p-10 md:p-12"
      style={{
        background:
          'linear-gradient(155deg, rgba(16, 20, 38, 0.72), rgba(10, 14, 26, 0.88))',
      }}
    >
      {/* Subtle Ambient Crescent Watermark Glow (Pure Radial Gradient, No Ghost Text) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-amber-300/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-2xl">
        {/* Quiet Archival Header */}
        <div className="flex flex-col items-center text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-200/30 bg-amber-300/10 text-amber-200 shadow-[0_0_28px_rgba(251,191,36,0.2)]">
            <Lock className="h-5 w-5" />
          </div>

          <p className="text-xs font-medium tracking-wider text-amber-200/85">
            {FINAL_SECRET_MESSAGE.kicker[lang]}
          </p>

          <h2
            className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl"
            style={{ textWrap: 'balance' }}
          >
            {FINAL_SECRET_MESSAGE.title[lang]}
          </h2>
        </div>

        {/* Hairline Divider */}
        <div className="my-6 flex items-center justify-center gap-3">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-amber-200/25" />
          <Moon className="h-3.5 w-3.5 text-amber-200/70" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-amber-200/25" />
        </div>

        {/* Pure, Unhurried Editorial Letter */}
        <div className="space-y-4 text-left">
          {FINAL_SECRET_MESSAGE.paragraphs[lang].map((paragraph, idx) => (
            <p
              key={idx}
              className="text-sm leading-relaxed text-amber-50/92 sm:text-base sm:leading-8"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Quiet Closing Seal */}
        <div className="mt-8 flex items-center justify-center gap-2 border-t border-white/10 pt-5 text-center text-xs font-medium text-amber-200/80 sm:text-sm">
          <Lock className="h-3.5 w-3.5 shrink-0 text-amber-300/80" />
          <span>{FINAL_SECRET_MESSAGE.closingSeal[lang]}</span>
        </div>
      </div>
    </section>
  );
};
