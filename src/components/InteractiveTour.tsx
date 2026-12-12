import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  CircleCheck,
  Compass,
  Lock,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import { Lang } from '../data/birthdayContent';
import { GUIDED_WORKFLOW_STEPS } from '../data/guidedWorkflowSteps';
import { soundEngine } from '../utils/soundEngine';

interface InteractiveTourProps {
  isOpen: boolean;
  stepIndex: number; // 0-based index (0..9)
  currentLevel: number; // 1..10
  highestLevel: number; // 1..10
  completedSteps: number[]; // 1-based step numbers completed (auto + manual)
  isGuideCompleted: boolean;
  lang: Lang;
  onStepChange: (nextIndex: number) => void;
  onMarkStepComplete: (stepNumber: number) => void;
  onCompleteGuide: () => void;
  onRestartGuide: () => void;
  onReviewSteps: () => void;
  onJumpToChapter: (chapter: number) => void;
  onClose: () => void;
}

export const InteractiveTour: React.FC<InteractiveTourProps> = ({
  isOpen,
  stepIndex,
  currentLevel,
  highestLevel,
  completedSteps,
  isGuideCompleted,
  lang,
  onStepChange,
  onMarkStepComplete,
  onCompleteGuide,
  onRestartGuide,
  onReviewSteps,
  onJumpToChapter,
  onClose,
}) => {
  const [isMinimized, setIsMinimized] = useState(false);

  const totalSteps = GUIDED_WORKFLOW_STEPS.length; // 10
  const safeIndex = Math.max(0, Math.min(totalSteps - 1, stepIndex));
  const activeStep = GUIDED_WORKFLOW_STEPS[safeIndex];
  const stepNumber = activeStep.stepNumber;

  // Sequential gate: determine the furthest reachable step (1..10)
  // Step 1 is always reachable; step k is reachable only if all steps 1..(k-1) are completed.
  let maxReachableStep = 1;
  for (let s = 1; s < totalSteps; s += 1) {
    if (completedSteps.includes(s)) {
      maxReachableStep = s + 1;
    } else {
      break;
    }
  }

  const isCurrentStepCompleted = completedSteps.includes(stepNumber);
  const allStepsCompleted = GUIDED_WORKFLOW_STEPS.every((s) =>
    completedSteps.includes(s.stepNumber)
  );
  const isFirst = safeIndex === 0;
  const isLast = safeIndex === totalSteps - 1;

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (!isGuideCompleted && e.key === 'ArrowLeft' && !isFirst) {
        onStepChange(safeIndex - 1);
      } else if (
        !isGuideCompleted &&
        e.key === 'ArrowRight' &&
        !isLast &&
        isCurrentStepCompleted
      ) {
        onStepChange(safeIndex + 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isCurrentStepCompleted,
    isFirst,
    isGuideCompleted,
    isLast,
    isOpen,
    onClose,
    onStepChange,
    safeIndex,
  ]);

  if (!isOpen) return null;

  const progressPercent = isGuideCompleted
    ? 100
    : Math.round(((safeIndex + 1) / totalSteps) * 100);
  const completedCount = completedSteps.length;

  // Minimized Compact Bar (great for mobile & unobstructed gameplay)
  if (isMinimized) {
    return (
      <aside
        aria-label={
          lang === 'en' ? '10-step guided workflow' : '১০ ধাপের গাইডেড ওয়ার্কফ্লো'
        }
        className="fixed bottom-3 left-1/2 z-40 flex w-[calc(100vw-1.5rem)] max-w-[380px] -translate-x-1/2 items-center justify-between gap-2 rounded-2xl border border-amber-300/35 bg-[#0a1624]/95 px-3.5 py-2.5 text-white shadow-[0_18px_45px_-10px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:bottom-5 sm:left-5 sm:translate-x-0"
      >
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            setIsMinimized(false);
          }}
          className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-amber-300/35 bg-amber-300/15 text-base">
            {isGuideCompleted ? '🎉' : activeStep.icon}
          </span>
          <div className="min-w-0 flex-1">
            <p className="tabular-nums text-[11px] font-semibold text-amber-200">
              {isGuideCompleted
                ? lang === 'en'
                  ? 'Guide Completed · 10 / 10'
                  : 'গাইড সম্পন্ন · ১০ / ১০'
                : lang === 'en'
                ? `Step ${stepNumber} of ${totalSteps}`
                : `ধাপ ${stepNumber} / ${totalSteps}`}
            </p>
            <p className="truncate text-xs font-medium text-white">
              {isGuideCompleted
                ? lang === 'en'
                  ? 'All 10 steps completed'
                  : 'সব ১০টি ধাপ সম্পন্ন হয়েছে'
                : activeStep.title[lang]}
            </p>
          </div>
        </button>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              setIsMinimized(false);
            }}
            aria-label={lang === 'en' ? 'Expand guide' : 'গাইড বড় করুন'}
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-amber-100 hover:bg-white/15"
          >
            <ChevronUp className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onClose();
            }}
            aria-label={lang === 'en' ? 'Close guide' : 'গাইড বন্ধ করুন'}
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-amber-100/75 hover:bg-white/15 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </aside>
    );
  }

  // Dedicated Completion Confirmation Screen
  if (isGuideCompleted) {
    return (
      <aside
        role="dialog"
        aria-modal="false"
        aria-label={
          lang === 'en'
            ? '10-step guide completed'
            : '১০ ধাপের গাইড সম্পন্ন'
        }
        className="animate-gift-reveal fixed bottom-3 left-1/2 z-40 max-h-[82vh] w-[calc(100vw-1.5rem)] max-w-[420px] -translate-x-1/2 overflow-y-auto rounded-3xl border border-emerald-300/40 bg-[#091826]/95 p-5 text-white shadow-[0_24px_60px_-12px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:bottom-5 sm:left-5 sm:translate-x-0"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300/35 bg-emerald-400/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-200">
            <CircleCheck className="h-3.5 w-3.5" />
            <span>{lang === 'en' ? '10 of 10 Completed' : '১০ / ১০ সম্পন্ন'}</span>
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsMinimized(true)}
              aria-label={lang === 'en' ? 'Minimize guide' : 'ছোট করুন'}
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-amber-100/75 hover:bg-white/15 hover:text-white"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={lang === 'en' ? 'Close guide' : 'বন্ধ করুন'}
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-amber-100/75 hover:bg-white/15 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Dynamic Full Progress Bar */}
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-full rounded-full bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300 transition-all duration-500" />
        </div>

        {/* Success Message */}
        <div className="mt-5 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-300/45 bg-emerald-400/15 text-emerald-200 shadow-[0_0_32px_rgba(52,211,153,0.3)]">
            <Award className="h-7 w-7" />
          </div>
          <h3 className="mt-3 font-display text-xl font-semibold text-white sm:text-2xl">
            {lang === 'en'
              ? 'All 10 Steps Completed!'
              : 'সব ১০টি ধাপ সম্পন্ন হয়েছে!'}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-amber-100/85 sm:text-sm">
            {lang === 'en'
              ? 'You have completed the entire 10-step guided birthday walkthrough—from the Magical Welcome through the Final Celebration and Keepsake Letters.'
              : 'আপনি জাদুকরী স্বাগতম থেকে শুরু করে মহোৎসব ও সমাপনী চিঠি পর্যন্ত সম্পূর্ণ ১০-ধাপের গাইড সফলভাবে সম্পন্ন করেছেন।'}
          </p>
        </div>

        {/* Completed Steps Summary Strip */}
        <div className="mt-4 flex items-center justify-center gap-1.5" aria-hidden="true">
          {GUIDED_WORKFLOW_STEPS.map((s) => (
            <span
              key={s.stepNumber}
              className="flex h-5 w-5 items-center justify-center rounded-full border border-emerald-300/40 bg-emerald-400/20 text-[10px] font-bold text-emerald-200"
            >
              <Check className="h-3 w-3" />
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              onReviewSteps();
            }}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 text-xs font-medium text-amber-100 transition-colors hover:bg-white/15 whitespace-nowrap"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>{lang === 'en' ? 'Review Steps' : 'ধাপগুলো দেখুন'}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                onRestartGuide();
              }}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-amber-300/30 bg-amber-300/10 px-3 py-2 text-xs font-medium text-amber-100 transition-colors hover:bg-amber-300/20 whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{lang === 'en' ? 'Restart' : 'আবার শুরু'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                onClose();
              }}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-400 px-4 py-2 text-xs font-semibold text-[#0a1624] shadow transition-transform hover:scale-[1.02] whitespace-nowrap"
            >
              <span>{lang === 'en' ? 'Done' : 'সম্পন্ন'}</span>
            </button>
          </div>
        </div>
      </aside>
    );
  }

  return (
    <aside
      role="dialog"
      aria-modal="false"
      aria-label={
        lang === 'en'
          ? '10-step interactive guided workflow'
          : '১০ ধাপের ইন্টারঅ্যাক্টিভ গাইড'
      }
      className="fixed bottom-3 left-1/2 z-40 max-h-[84vh] w-[calc(100vw-1.5rem)] max-w-[420px] -translate-x-1/2 overflow-y-auto rounded-3xl border border-amber-200/35 bg-[#0a1624]/95 p-4 text-white shadow-[0_24px_60px_-12px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:bottom-5 sm:left-5 sm:p-5 sm:translate-x-0"
    >
      {/* Header Row: Step Counter + Completed Count + Window Controls */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-amber-300/35 bg-amber-300/15 text-base">
            {activeStep.icon}
          </span>
          <div className="min-w-0">
            <p className="tabular-nums text-xs font-semibold text-amber-200">
              {lang === 'en'
                ? `Step ${stepNumber} of ${totalSteps}`
                : `ধাপ ${stepNumber} / ${totalSteps}`}
            </p>
            <p className="tabular-nums text-[11px] text-amber-100/65">
              {lang === 'en'
                ? `${completedCount} of ${totalSteps} completed`
                : `${totalSteps}টির মধ্যে ${completedCount}টি সম্পন্ন`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setIsMinimized(true)}
            aria-label={lang === 'en' ? 'Minimize guide' : 'গাইড ছোট করুন'}
            title={lang === 'en' ? 'Minimize guide' : 'ছোট করুন'}
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-amber-100/75 transition-colors hover:bg-white/15 hover:text-white"
          >
            <ChevronDown className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'en' ? 'Close guide' : 'গাইড বন্ধ করুন'}
            title={lang === 'en' ? 'Close guide' : 'বন্ধ করুন'}
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-amber-100/75 transition-colors hover:bg-white/15 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Dynamic Progress Bar */}
      <div className="mt-3">
        <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-amber-300 via-rose-400 to-pink-400 transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* 10-Step Sequential Status Track (Active, Completed, Upcoming/Locked) */}
        <div
          className="mt-2.5 grid grid-cols-10 gap-1"
          role="tablist"
          aria-label={lang === 'en' ? 'Workflow steps 1 to 10' : 'ধাপ ১ থেকে ১০'}
        >
          {GUIDED_WORKFLOW_STEPS.map((item, idx) => {
            const num = item.stepNumber;
            const isCompleted = completedSteps.includes(num);
            const isActive = num === stepNumber;
            const isReachable = num <= maxReachableStep;

            return (
              <button
                key={num}
                type="button"
                disabled={!isReachable}
                onClick={() => {
                  if (!isReachable) return;
                  soundEngine.playTap();
                  onStepChange(idx);
                }}
                title={
                  isReachable
                    ? `${num}. ${item.title[lang]}`
                    : lang === 'en'
                    ? `Complete earlier steps to unlock Step ${num}`
                    : `ধাপ ${num} খুলতে আগের ধাপ সম্পন্ন করুন`
                }
                aria-label={`${lang === 'en' ? 'Step' : 'ধাপ'} ${num}: ${item.title[lang]}`}
                aria-selected={isActive}
                className={`flex h-7 items-center justify-center rounded-lg border text-[11px] font-semibold tabular-nums transition-all ${
                  isActive
                    ? 'border-amber-300 bg-amber-300 text-[#0a1624] shadow-[0_0_12px_rgba(253,224,71,0.5)]'
                    : isCompleted
                    ? 'border-emerald-300/45 bg-emerald-400/20 text-emerald-200 hover:bg-emerald-400/30'
                    : isReachable
                    ? 'border-white/25 bg-white/10 text-amber-100 hover:bg-white/20'
                    : 'cursor-not-allowed border-white/10 bg-white/[0.03] text-white/30'
                }`}
              >
                {isCompleted && !isActive ? (
                  <Check className="h-3 w-3" />
                ) : !isReachable ? (
                  <Lock className="h-2.5 w-2.5 opacity-60" />
                ) : (
                  num
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Single Active Step Body (Animated Smoothly per Step) */}
      <div key={stepNumber} className="animate-gift-reveal mt-4 space-y-3">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-lg font-semibold leading-snug text-white sm:text-xl">
              {stepNumber}. {activeStep.title[lang]}
            </h3>
            {isCurrentStepCompleted ? (
              <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-300/40 bg-emerald-400/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-200">
                <CheckCircle2 className="h-3 w-3" />
                <span>{lang === 'en' ? 'Completed' : 'সম্পন্ন'}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-lg border border-amber-300/35 bg-amber-300/10 px-2 py-0.5 text-[11px] font-semibold text-amber-200">
                <Compass className="h-3 w-3" />
                <span>{lang === 'en' ? 'Active' : 'চলমান'}</span>
              </span>
            )}
          </div>

          <p className="mt-1.5 text-xs leading-relaxed text-amber-100/80 sm:text-sm">
            {activeStep.description[lang]}
          </p>
        </div>

        {/* Dedicated Instructions Panel */}
        <div className="rounded-2xl border border-amber-300/20 bg-white/[0.04] p-3.5">
          <p className="text-[11px] font-semibold tracking-wide text-amber-200">
            {lang === 'en' ? 'What to do in this step' : 'এই ধাপে করণীয়'}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-white/95 sm:text-sm">
            {activeStep.instructions[lang]}
          </p>
          <p className="mt-2 border-t border-white/10 pt-2 text-[11px] leading-relaxed text-amber-100/65">
            {activeStep.actionHint[lang]}
          </p>
        </div>

        {/* Step Completion Action & Optional Synced Chapter Link */}
        <div className="flex flex-wrap items-center gap-2">
          {isCurrentStepCompleted ? (
            <div className="flex flex-1 items-center gap-2 rounded-xl border border-emerald-300/35 bg-emerald-400/10 px-3 py-2.5 text-xs font-medium text-emerald-100">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
              <span>
                {lang === 'en'
                  ? `Step ${stepNumber} completed`
                  : `ধাপ ${stepNumber} সম্পন্ন হয়েছে`}
              </span>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                soundEngine.playChime();
                onMarkStepComplete(stepNumber);
              }}
              className="flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl border border-amber-300/45 bg-amber-300/15 px-3.5 py-2 text-xs font-semibold text-amber-100 transition-all hover:bg-amber-300/25 active:scale-[0.99] whitespace-nowrap"
            >
              <Check className="h-4 w-4 text-amber-300" />
              <span>
                {lang === 'en' ? 'Mark Step Completed' : 'ধাপটি সম্পন্ন চিহ্নিত করুন'}
              </span>
            </button>
          )}

          {currentLevel !== stepNumber && stepNumber <= highestLevel && (
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                onJumpToChapter(stepNumber);
              }}
              className="inline-flex min-h-[42px] items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-amber-100 transition-colors hover:bg-white/15 whitespace-nowrap shrink-0"
            >
              <span>
                {lang === 'en' ? `Open Ch. ${stepNumber}` : `পর্ব ${stepNumber} দেখুন`}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {!isCurrentStepCompleted && (
          <p className="text-[11px] text-amber-100/60">
            {isLast
              ? lang === 'en'
                ? 'Complete Step 10 above to unlock "Complete Guide".'
                : '"গাইড সম্পন্ন করুন" খুলতে উপরের ধাপ ১০ সম্পন্ন করুন।'
              : lang === 'en'
              ? `Complete Step ${stepNumber} above (or finish Chapter ${stepNumber} on the page) to unlock Next Step.`
              : `পরবর্তী ধাপে যেতে উপরের ধাপ ${stepNumber} সম্পন্ন করুন অথবা পর্ব ${stepNumber} শেষ করুন।`}
          </p>
        )}
      </div>

      {/* Sequential Navigation Footer */}
      <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3.5">
        <button
          type="button"
          disabled={isFirst}
          onClick={() => {
            if (isFirst) return;
            soundEngine.playTap();
            onStepChange(safeIndex - 1);
          }}
          className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
            isFirst
              ? 'cursor-not-allowed border-white/10 bg-white/[0.03] text-amber-100/35'
              : 'border-white/15 bg-white/5 text-amber-100 hover:bg-white/15'
          }`}
        >
          <ChevronLeft className="h-4 w-4" />
          <span>{lang === 'en' ? 'Previous Step' : 'আগের ধাপ'}</span>
        </button>

        {!isLast ? (
          <button
            type="button"
            disabled={!isCurrentStepCompleted}
            onClick={() => {
              if (!isCurrentStepCompleted) return;
              soundEngine.playTap();
              onStepChange(safeIndex + 1);
            }}
            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-4 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
              isCurrentStepCompleted
                ? 'bg-gradient-to-r from-amber-300 via-rose-400 to-pink-400 text-[#0a1624] shadow-[0_8px_22px_-6px_rgba(251,191,36,0.55)] hover:scale-[1.02] active:scale-95'
                : 'cursor-not-allowed border border-white/10 bg-white/10 text-white/40'
            }`}
          >
            {!isCurrentStepCompleted && <Lock className="h-3.5 w-3.5" />}
            <span>{lang === 'en' ? 'Next Step' : 'পরবর্তী ধাপ'}</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            disabled={!allStepsCompleted}
            onClick={() => {
              if (!allStepsCompleted) return;
              soundEngine.playFanfare();
              onCompleteGuide();
            }}
            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-4 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
              allStepsCompleted
                ? 'bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300 text-[#0a1624] shadow-[0_8px_24px_-6px_rgba(52,211,153,0.65)] hover:scale-[1.02] active:scale-95'
                : 'cursor-not-allowed border border-white/10 bg-white/10 text-white/40'
            }`}
          >
            {!allStepsCompleted ? (
              <Lock className="h-3.5 w-3.5" />
            ) : (
              <Sparkles className="h-3.5 w-3.5" />
            )}
            <span>{lang === 'en' ? 'Complete Guide' : 'গাইড সম্পন্ন করুন'}</span>
          </button>
        )}
      </div>
    </aside>
  );
};
