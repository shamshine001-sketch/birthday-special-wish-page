import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, MailOpen } from 'lucide-react';
import { Lang, LEVEL_9_LETTER, UI_TEXT } from '../../data/birthdayContent';
import { MoodVibe } from '../../data/personalJourneyData';
import { soundEngine } from '../../utils/soundEngine';

interface Level9LetterProps {
  lang: Lang;
  customLetter?: string;
  moodVibe: MoodVibe | null;
  onLetterOpened: () => void;
  onTypeTick: () => void;
  onNext: () => void;
  onBack: () => void;
}

export const Level9Letter: React.FC<Level9LetterProps> = ({
  lang,
  customLetter,
  moodVibe,
  onLetterOpened,
  onTypeTick,
  onNext,
  onBack,
}) => {
  const [opened, setOpened] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const fullBody =
    lang === 'en' && customLetter && customLetter.trim()
      ? customLetter
      : LEVEL_9_LETTER.body[lang];
  const isFinished = charCount >= fullBody.length;

  useEffect(() => {
    setCharCount(0);
  }, [lang]);

  useEffect(() => {
    if (!opened || isFinished) return;
    const timer = window.setTimeout(() => {
      setCharCount((prev) => {
        const next = Math.min(prev + 2, fullBody.length);
        if (next % 8 === 0) onTypeTick();
        return next;
      });
    }, 24);
    return () => clearTimeout(timer);
  }, [opened, charCount, isFinished, fullBody.length, onTypeTick]);

  const handleOpenEnvelope = () => {
    if (opened) return;
    setOpened(true);
    onLetterOpened();
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <div className="glass-panel rounded-3xl p-5 sm:p-9">
        <div className="mb-6 text-center">
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
            {lang === 'en' ? 'Secret Birthday Letter' : 'গোপন জন্মদিনের চিঠি'}
          </h2>
          <p className="mt-1 text-sm text-rose-100/80">
            {lang === 'en'
              ? 'A heartfelt note sealed specially for Mitaly from Sham-shine.'
              : 'শাম-শাইনের পক্ষ থেকে মিতালির জন্য বিশেষভাবে লেখা একটি হৃদয়ছোঁয়া চিঠি।'}
          </p>
        </div>

        {!opened ? (
          <div className="flex flex-col items-center justify-center py-10">
            <button
              type="button"
              onClick={handleOpenEnvelope}
              className="group relative flex w-full max-w-md cursor-pointer flex-col items-center justify-center rounded-3xl border border-rose-200/35 bg-gradient-to-br from-rose-500/25 via-fuchsia-500/15 to-amber-400/20 p-10 text-center shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:border-amber-300/60"
            >
              <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full border-2 border-amber-300/60 bg-rose-500/40 text-amber-100 shadow-[0_0_30px_rgba(244,114,182,0.5)] transition-transform duration-300 group-hover:scale-110">
                <MailOpen className="h-9 w-9" />
              </div>
              <p className="font-display text-2xl font-semibold text-white">
                {lang === 'en' ? 'For Mitaly' : 'মিতালির জন্য'}
              </p>
              <p className="mt-1 text-sm text-rose-100/80">
                {lang === 'en' ? 'From Sham-shine · Tap to break the wax seal' : 'শাম-শাইন · সিল ভেঙে চিঠিটি খুলতে ট্যাপ করো'}
              </p>
            </button>
          </div>
        ) : (
          <div className="glass-card rounded-2xl border border-amber-200/25 p-5 sm:p-8">
            <div className="flex flex-col gap-6 md:flex-row">
              <div className="flex-1 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-2xl font-semibold text-amber-200">
                    {LEVEL_9_LETTER.salutation[lang]}
                  </h3>
                  {!isFinished && (
                    <button
                      type="button"
                      onClick={() => setCharCount(fullBody.length)}
                      className="rounded-lg border border-white/15 bg-white/5 px-3 py-1 text-xs text-rose-100 hover:bg-white/10 whitespace-nowrap shrink-0"
                    >
                      {lang === 'en' ? 'Show Full Letter' : 'পুরো চিঠি দেখো'}
                    </button>
                  )}
                </div>

                <p className="whitespace-pre-line text-sm leading-relaxed text-rose-50/95 sm:text-base sm:leading-7">
                  {fullBody.slice(0, charCount)}
                  {!isFinished && (
                    <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-amber-300 align-middle" />
                  )}
                </p>

                {isFinished && (
                  <div className="border-t border-white/10 pt-4">
                    <p className="whitespace-pre-line font-display text-lg font-medium text-amber-200">
                      {LEVEL_9_LETTER.signature[lang]}
                    </p>
                  </div>
                )}
              </div>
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
              <span>{lang === 'en' ? 'Enter Final Chapter' : 'শেষ পর্বে প্রবেশ করো'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
