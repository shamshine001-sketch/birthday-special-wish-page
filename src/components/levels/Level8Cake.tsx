import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Flame, Mic, MicOff, Sparkles, Wind } from 'lucide-react';
import { Lang, UI_TEXT } from '../../data/birthdayContent';
import { MoodVibe } from '../../data/personalJourneyData';
import { soundEngine } from '../../utils/soundEngine';

interface Level8CakeProps {
  lang: Lang;
  moodVibe: MoodVibe | null;
  onCandleLit: (litCount: number, allLit: boolean) => void;
  onCandlesBlownOut: () => void;
  onSingleCandleBlow: () => void;
  onNext: () => void;
  onBack: () => void;
}

type CandleState = 'unlit' | 'lit' | 'blown';

const TOTAL_CANDLES = 16;

const STAGE_CONFETTI = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${4 + ((i * 13) % 92)}%`,
  delay: `${(i % 6) * 0.4}s`,
  duration: `${3.2 + (i % 4) * 0.6}s`,
  color: ['#fb7185', '#fbbf24', '#f472b6', '#38bdf8', '#c084fc', '#34d399'][i % 6],
}));

export const Level8Cake: React.FC<Level8CakeProps> = ({
  lang,
  moodVibe,
  onCandleLit,
  onCandlesBlownOut,
  onSingleCandleBlow,
  onNext,
  onBack,
}) => {
  const [candles, setCandles] = useState<CandleState[]>(() =>
    Array.from({ length: TOTAL_CANDLES }, () => 'unlit')
  );
  const [smokeKeys, setSmokeKeys] = useState<number[]>(() =>
    Array.from({ length: TOTAL_CANDLES }, () => 0)
  );
  const [hasLitAll, setHasLitAll] = useState(false);
  const [crowdCelebrating, setCrowdCelebrating] = useState(false);
  const [micActive, setMicActive] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);

  const micStreamRef = useRef<MediaStream | null>(null);
  const micRafRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const litCount = candles.filter((c) => c === 'lit').length;
  const blownCount = candles.filter((c) => c === 'blown').length;
  const allLit = litCount === TOTAL_CANDLES;

  const stopMic = useCallback(() => {
    if (micRafRef.current !== null) {
      cancelAnimationFrame(micRafRef.current);
      micRafRef.current = null;
    }
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((t) => t.stop());
      micStreamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setMicActive(false);
  }, []);

  useEffect(() => {
    return () => stopMic();
  }, [stopMic]);

  const triggerBlowCelebrationIfReady = useCallback(
    (nextCandles: CandleState[]) => {
      const remainingLit = nextCandles.filter((c) => c === 'lit').length;
      const extinguished = nextCandles.filter((c) => c === 'blown').length;
      if (remainingLit === 0 && extinguished > 0) {
        setCrowdCelebrating(true);
        onCandlesBlownOut();
        stopMic();
      }
    },
    [onCandlesBlownOut, stopMic]
  );

  const handleCandleTap = (idx: number) => {
    const current = candles[idx];
    if (current === 'unlit' || current === 'blown') {
      const next = [...candles];
      next[idx] = 'lit';
      setCandles(next);
      setCrowdCelebrating(false);
      const newLitCount = next.filter((c) => c === 'lit').length;
      const reachedAll = newLitCount === TOTAL_CANDLES;
      if (reachedAll) setHasLitAll(true);
      onCandleLit(newLitCount, reachedAll);
    } else {
      // Tap a lit candle to blow it out with smoke
      const next = [...candles];
      next[idx] = 'blown';
      setCandles(next);
      setSmokeKeys((prev) => prev.map((k, i) => (i === idx ? k + 1 : k)));
      onSingleCandleBlow();
      triggerBlowCelebrationIfReady(next);
    }
  };

  const handleLightAll = () => {
    const next: CandleState[] = Array.from({ length: TOTAL_CANDLES }, () => 'lit');
    setCandles(next);
    setCrowdCelebrating(false);
    setHasLitAll(true);
    onCandleLit(TOTAL_CANDLES, true);
  };

  const handleBlowAll = useCallback(() => {
    const litIndices = candles
      .map((state, idx) => (state === 'lit' ? idx : -1))
      .filter((idx) => idx !== -1);
    if (litIndices.length === 0) return;

    onSingleCandleBlow();
    const next: CandleState[] = candles.map((c) => (c === 'lit' ? 'blown' : c));
    setCandles(next);
    setSmokeKeys((prev) =>
      prev.map((k, idx) => (candles[idx] === 'lit' ? k + 1 : k))
    );
    triggerBlowCelebrationIfReady(next);
  }, [candles, onSingleCandleBlow, triggerBlowCelebrationIfReady]);

  const toggleMicrophoneBlow = async () => {
    if (micActive) {
      stopMic();
      return;
    }
    setMicError(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      setMicError(
        lang === 'en'
          ? 'Microphone is unavailable here—use the Blow Out button or tap candles!'
          : 'এখানে মাইক্রোফোন ব্যবহারযোগ্য নয়—ফুঁ দেওয়ার বাটনে বা মোমবাতিতে ট্যাপ করো!'
      );
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStreamRef.current = stream;
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      setMicActive(true);

      const detectBlow = () => {
        analyser.getByteTimeDomainData(dataArray);
        let maxDeviation = 0;
        for (let i = 0; i < dataArray.length; i++) {
          const dev = Math.abs(dataArray[i] - 128);
          if (dev > maxDeviation) maxDeviation = dev;
        }
        if (maxDeviation > 26) {
          handleBlowAll();
          return;
        }
        micRafRef.current = requestAnimationFrame(detectBlow);
      };
      micRafRef.current = requestAnimationFrame(detectBlow);
    } catch {
      setMicError(
        lang === 'en'
          ? 'Mic permission declined—tap any lit candle or click Blow Out Candles.'
          : 'মাইক্রোফোনের অনুমতি মেলেনি—জ্বলন্ত মোমবাতিতে বা ফুঁ দেওয়ার বাটনে ট্যাপ করো।'
      );
      stopMic();
    }
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <div className="glass-panel rounded-3xl p-5 sm:p-8">
        <div className="mb-6 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              {lang === 'en' ? 'Sweet 16 Birthday Cake' : '১৬তম জন্মদিনের কেক'}
            </h2>
            <p className="mt-1 text-sm text-rose-100/80">
              {litCount === 0 && !crowdCelebrating
                ? lang === 'en'
                  ? 'Tap each candle on Mitali’s cake to light it up, then blow or tap to extinguish!'
                  : 'মিতালির কেকের প্রতিটি মোমবাতিতে ট্যাপ করে জ্বালাও, তারপর ফুঁ দিয়ে বা ট্যাপ করে নেভাও!'
                : litCount > 0
                ? lang === 'en'
                  ? 'Tap any lit candle (or use Blow Out) to extinguish it with smoke & start the cheer!'
                  : 'ধোঁয়া তুলে নেভাতে এবং সবার শুভেচ্ছা উদযাপন শুরু করতে জ্বলন্ত মোমবাতিতে ট্যাপ করো!'
                : lang === 'en'
                ? 'Everyone is cheering for Mitali! Tap any candle anytime to relight.'
                : 'সবাই মিতালিকে জন্মদিনের শুভেচ্ছা জানাচ্ছে! চাইলে মোমবাতি আবারও জ্বালাতে পারো।'}
            </p>
          </div>
          <div className="tabular-nums text-sm font-semibold text-amber-200 whitespace-nowrap shrink-0">
            {crowdCelebrating
              ? lang === 'en'
                ? 'Wishes Sent ✨'
                : 'শুভেচ্ছা পাঠানো হয়েছে ✨'
              : lang === 'en'
              ? `Lit: ${litCount} / ${TOTAL_CANDLES}`
              : `জ্বলেছে: ${litCount} / ${TOTAL_CANDLES}`}
          </div>
        </div>

        {/* Interactive Cake Stage */}
        <div
          className={`relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border px-4 pt-12 pb-10 transition-all duration-700 ${
            crowdCelebrating
              ? 'border-amber-300/45 bg-gradient-to-b from-amber-500/20 via-rose-900/55 to-[#1b0b28]/95 shadow-[inset_0_0_90px_rgba(251,191,36,0.25)]'
              : 'border-rose-200/15 bg-gradient-to-b from-[#1f1035]/70 to-[#140922]/90'
          }`}
        >
          {/* Floating Confetti + Cheering Silhouettes Background Celebration when Blown Out */}
          {crowdCelebrating && (
            <>
              {/* Stage Floating Confetti */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                {STAGE_CONFETTI.map((c) => (
                  <span
                    key={c.id}
                    className="animate-float-sway absolute h-2.5 w-2.5 rounded-sm opacity-80"
                    style={{
                      left: c.left,
                      top: `${12 + ((c.id * 11) % 65)}%`,
                      backgroundColor: c.color,
                      animationDelay: c.delay,
                      animationDuration: c.duration,
                    }}
                  />
                ))}
              </div>

              {/* Chorus Speech Banner */}
              <div className="relative z-10 mb-5 rounded-2xl border border-amber-300/60 bg-gradient-to-r from-rose-500/35 via-amber-400/25 to-pink-500/35 px-6 py-3 text-center shadow-[0_0_35px_rgba(251,191,36,0.35)] backdrop-blur-md">
                <p className="font-display text-xl font-bold tracking-wide text-amber-100 sm:text-2xl">
                  🎉 {lang === 'en' ? '“Happy Birthday Mitali!”' : '“শুভ জন্মদিন মিতালি!”'} 🎂
                </p>
                <p className="mt-0.5 text-xs text-rose-100/90">
                  {lang === 'en'
                    ? 'Everyone cheering together as your wish rises with the smoke'
                    : 'ধোঁয়ার সাথে তোমার ইচ্ছা আকাশে ওড়ার সাথে সাথে সবাই একসাথে উল্লাস করছে'}
                </p>
              </div>

              {/* Animated Cheering Crowd Silhouettes */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-0 flex items-end justify-around px-2 opacity-35"
              >
                {[0, 1, 2, 3, 4, 5].map((person) => (
                  <svg
                    key={person}
                    viewBox="0 0 80 120"
                    className="animate-crowd-cheer h-28 w-16 text-amber-200 sm:h-36 sm:w-20"
                    style={{ animationDelay: `${person * 0.14}s` }}
                    fill="currentColor"
                  >
                    <circle cx="40" cy="24" r="11" />
                    <path d="M26 42 C26 36, 54 36, 54 42 L58 84 L48 84 L48 118 L32 118 L32 84 L22 84 Z" />
                    <path
                      d="M27 46 L10 18 L18 14 L32 40 Z"
                      className="animate-arm-cheer"
                      style={{ animationDelay: `${person * 0.12}s` }}
                    />
                    <path
                      d="M53 46 L70 18 L62 14 L48 40 Z"
                      className="animate-arm-cheer"
                      style={{ animationDelay: `${person * 0.18}s` }}
                    />
                  </svg>
                ))}
              </div>
            </>
          )}

          {/* Glowing 16 Topper */}
          <div
            className={`relative z-10 mb-4 flex items-center gap-2 rounded-2xl border px-5 py-2 font-display text-3xl font-bold transition-all duration-500 ${
              allLit || crowdCelebrating
                ? 'scale-110 border-amber-300 bg-amber-400/20 text-amber-200 shadow-[0_0_40px_rgba(251,191,36,0.7)]'
                : 'border-white/15 bg-white/5 text-rose-200/60'
            }`}
          >
            <Sparkles className="h-5 w-5" />
            <span>{lang === 'en' ? '16' : '১৬'}</span>
          </div>

          {/* 16 Interactive Candles (2 Symmetrical Rows of 8 for Sweet 16) */}
          <div className="relative z-10 -mb-2 grid w-full max-w-[20rem] grid-cols-8 items-end justify-items-center gap-x-1 gap-y-1 sm:max-w-[25rem] sm:gap-x-2">
            {candles.map((state, idx) => {
              const stripeColors = [
                'from-rose-300 to-pink-500',
                'from-amber-200 to-amber-500',
                'from-sky-200 to-indigo-400',
                'from-fuchsia-200 to-purple-500',
              ];
              const isBackRow = idx < 8;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleCandleTap(idx)}
                  aria-label={
                    state === 'lit'
                      ? lang === 'en'
                        ? `Blow out candle ${idx + 1}`
                        : `মোমবাতি ${idx + 1} নেভাও`
                      : lang === 'en'
                      ? `Light candle ${idx + 1}`
                      : `মোমবাতি ${idx + 1} জ্বালাও`
                  }
                  className={`group relative flex w-full min-w-[34px] cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-amber-300 ${
                    isBackRow ? 'pt-6' : '-mt-4 pt-6'
                  }`}
                >
                  {/* Realistic Rising Smoke When Extinguished */}
                  {state === 'blown' && smokeKeys[idx] > 0 && (
                    <div
                      key={smokeKeys[idx]}
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2"
                    >
                      <span className="animate-smoke-a block h-4 w-4 rounded-full bg-slate-200/55 blur-[4px]" />
                      <span className="animate-smoke-b -mt-3 block h-5 w-3.5 rounded-full bg-rose-100/45 blur-[5px]" />
                      <span
                        className="animate-smoke-a -mt-3 block h-3.5 w-5 rounded-full bg-white/40 blur-[5px]"
                        style={{ animationDelay: '0.35s' }}
                      />
                    </div>
                  )}

                  {/* Flame or Unlit Icon */}
                  <div className="flex h-8 items-end justify-center">
                    {state === 'lit' ? (
                      <div className="animate-candle relative flex items-center justify-center">
                        <span
                          aria-hidden="true"
                          className="absolute -inset-2 rounded-full bg-amber-300/40 blur-md"
                        />
                        <span className="relative h-6 w-3.5 rounded-full bg-gradient-to-t from-orange-500 via-amber-300 to-yellow-100 shadow-[0_0_22px_rgba(251,191,36,0.95)]" />
                        <span
                          aria-hidden="true"
                          className="absolute bottom-1 h-3 w-1.5 rounded-full bg-white/95 blur-[0.4px]"
                        />
                      </div>
                    ) : (
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full border border-dashed transition-colors ${
                          state === 'blown'
                            ? 'border-slate-300/40 text-slate-300/60 group-hover:border-amber-200 group-hover:text-amber-200'
                            : 'border-amber-200/45 text-amber-200/55 group-hover:border-amber-200 group-hover:text-amber-200'
                        }`}
                      >
                        <Flame className="h-3 w-3" />
                      </span>
                    )}
                  </div>

                  {/* Wick */}
                  <span
                    className={`h-1.5 w-0.5 ${
                      state === 'blown' ? 'bg-slate-400' : 'bg-amber-100/80'
                    }`}
                  />

                  {/* Candle Body */}
                  <span
                    className={`${
                      isBackRow ? 'h-12' : 'h-11'
                    } w-3 rounded-t-md bg-gradient-to-b sm:w-3.5 ${
                      stripeColors[idx % stripeColors.length]
                    } shadow-md transition-transform duration-200 group-hover:-translate-y-0.5`}
                  />
                </button>
              );
            })}
          </div>

          {/* Cake Top Tier */}
          <div
            className={`relative z-10 h-16 w-full max-w-[16rem] rounded-t-2xl border border-rose-200/45 bg-gradient-to-b from-pink-300 via-rose-400 to-fuchsia-500 shadow-lg transition-shadow duration-500 sm:max-w-[20rem] ${
              litCount > 0 ? 'shadow-[0_-10px_40px_rgba(251,191,36,0.35)]' : ''
            }`}
          >
            <div className="absolute inset-x-0 top-0 h-5 rounded-t-2xl bg-gradient-to-b from-white/90 via-rose-50/85 to-rose-100/75" />
            <div className="flex h-full items-end justify-center pb-2 text-xs font-semibold tracking-wider text-white/95 drop-shadow">
              {lang === 'en' ? 'MITALI · SWEET 16' : 'মিতালি · শুভ ১৬'}
            </div>
          </div>

          {/* Cake Bottom Tier */}
          <div className="relative z-10 h-20 w-full max-w-[19rem] rounded-t-xl rounded-b-lg border border-amber-200/40 bg-gradient-to-b from-fuchsia-400/90 via-purple-500/90 to-indigo-600/90 shadow-2xl sm:max-w-[24rem]">
            <div className="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-amber-100/90 via-pink-100/80 to-rose-200/70" />
            <div className="flex h-full items-center justify-around px-6 pt-3 text-base">
              <span>✨</span>
              <span>🌸</span>
              <span>💖</span>
              <span>🦋</span>
              <span>✨</span>
            </div>
          </div>

          {/* Cake Plate */}
          <div className="relative z-10 h-4 w-full max-w-[21rem] rounded-full bg-gradient-to-r from-pink-200/60 via-white/85 to-sky-200/60 shadow-xl sm:max-w-[27rem]" />

          {/* Interactive Candle Controls (Light All / Blow Out / Blow via Mic) */}
          <div className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-3">
            {!allLit && (
              <button
                type="button"
                onClick={handleLightAll}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-amber-300/40 bg-amber-300/15 px-4 py-2 text-xs font-semibold text-amber-100 transition-colors hover:bg-amber-300/25 whitespace-nowrap shrink-0"
              >
                <Flame className="h-4 w-4 text-amber-300" />
                <span>{lang === 'en' ? 'Light All 16 Candles' : '১৬টি মোমবাতি জ্বালাও'}</span>
              </button>
            )}

            {litCount > 0 && (
              <>
                <button
                  type="button"
                  onClick={handleBlowAll}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-rose-400 px-5 py-2 text-xs font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                >
                  <Wind className="h-4 w-4" />
                  <span>{lang === 'en' ? 'Blow Out Candles' : 'ফুঁ দিয়ে নেভাও'}</span>
                </button>

                <button
                  type="button"
                  onClick={toggleMicrophoneBlow}
                  className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    micActive
                      ? 'border-emerald-300/60 bg-emerald-400/20 text-emerald-100'
                      : 'border-white/20 bg-white/5 text-rose-100 hover:bg-white/10'
                  }`}
                >
                  {micActive ? <Mic className="h-4 w-4 text-emerald-300" /> : <MicOff className="h-4 w-4" />}
                  <span>
                    {micActive
                      ? lang === 'en'
                        ? 'Listening… Blow into Mic!'
                        : 'শুনছি… মাইকে ফুঁ দাও!'
                      : lang === 'en'
                      ? 'Blow Using Mic'
                      : 'মাইক্রোফোনে ফুঁ দাও'}
                  </span>
                </button>
              </>
            )}
          </div>

          {micError && (
            <p className="relative z-10 mt-2 text-center text-xs text-rose-200/80">{micError}</p>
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

          {(hasLitAll || blownCount > 0 || crowdCelebrating) && (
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
