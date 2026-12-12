import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Globe,
  HelpCircle,
  Images,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  ACHIEVEMENT_BADGES,
  BISMILLAH_OPENING,
  CHAPTER_DUAS,
  EASTER_EGGS,
  Lang,
  LEVEL_NAMES,
  PERMANENT_HERO_PHOTO_URL,
  UI_TEXT,
} from './data/birthdayContent';
import { getLevelTheme } from './data/levelThemes';
import {
  DrinkChoice,
  getJourneyAccent,
  INITIAL_JOURNEY_ANSWERS,
  JourneyAnswers,
  JourneySubmission,
  PersonalityProfile,
} from './data/personalJourneyData';
import { CapturedLocation, captureQuietLocation } from './utils/quietLocation';
import { NASHEED_PLAYLIST, soundEngine } from './utils/soundEngine';
import {
  loadKeepsakeConfig,
  saveKeepsakeConfig,
  SharedKeepsakeConfig,
} from './utils/customConfigStore';
import {
  clearAdventureProgress,
  loadAdventureProgress,
  saveAdventureProgress,
} from './utils/progressStore';
import { EffectsCanvas, EffectsCanvasHandle } from './components/EffectsCanvas';
import { FloatingDecorations } from './components/FloatingDecorations';
import { InteractiveTour } from './components/InteractiveTour';
import { NasheedPlayerBar } from './components/NasheedPlayerBar';
import { PhotoGallery } from './components/PhotoGallery';
import { Level1Welcome } from './components/levels/Level1Welcome';
import { Level2Door } from './components/levels/Level2Door';
import { Level3Gifts } from './components/levels/Level3Gifts';
import { Level4Butterflies } from './components/levels/Level4Butterflies';
import { Level5Balloons } from './components/levels/Level5Balloons';
import { Level6Stars } from './components/levels/Level6Stars';
import { Level7Treasure } from './components/levels/Level7Treasure';
import { Level8Cake } from './components/levels/Level8Cake';
import { Level9Letter } from './components/levels/Level9Letter';
import { Level10Finale } from './components/levels/Level10Finale';

export default function App() {
  const [initialSaved] = useState(() => loadAdventureProgress());
  const [isLoading, setIsLoading] = useState(true);
  const [lang, setLang] = useState<Lang>(initialSaved.lang);
  const [currentLevel, setCurrentLevel] = useState(initialSaved.currentLevel);
  const [highestLevel, setHighestLevel] = useState(initialSaved.highestLevel);
  const [musicOn, setMusicOn] = useState(false);
  const [trackIndex, setTrackIndex] = useState(initialSaved.trackIndex);
  const [sfxOn, setSfxOn] = useState(initialSaved.sfxOn);
  const [volume, setVolume] = useState(initialSaved.volume);

  const [keepsakeConfig, setKeepsakeConfig] = useState<SharedKeepsakeConfig>(() =>
    loadKeepsakeConfig()
  );

  const [unlockedBadges, setUnlockedBadges] = useState<string[]>(
    initialSaved.unlockedBadges
  );
  const [showBadgesModal, setShowBadgesModal] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [showGalleryModal, setShowGalleryModal] = useState(false);
  const [activeEasterEggId, setActiveEasterEggId] = useState<string | null>(null);
  const [toastText, setToastText] = useState<string | null>(null);
  const [showTour, setShowTour] = useState(false);
  const [tourStep, setTourStep] = useState<number>(() => {
    try {
      const raw = window.localStorage.getItem('mitali_guided_workflow_v3');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed.tourStep === 'number') {
          return Math.max(0, Math.min(9, parsed.tourStep));
        }
      }
    } catch {
      // Ignore storage access errors
    }
    return 0;
  });
  const [manualCompletedSteps, setManualCompletedSteps] = useState<number[]>(() => {
    try {
      const raw = window.localStorage.getItem('mitali_guided_workflow_v3');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.manualCompletedSteps)) {
          return parsed.manualCompletedSteps.filter(
            (n: unknown): n is number => typeof n === 'number' && n >= 1 && n <= 10
          );
        }
      }
    } catch {
      // Ignore storage access errors
    }
    return [];
  });
  const [isGuideCompleted, setIsGuideCompleted] = useState<boolean>(() => {
    try {
      const raw = window.localStorage.getItem('mitali_guided_workflow_v3');
      if (raw) {
        const parsed = JSON.parse(raw);
        return Boolean(parsed.isGuideCompleted);
      }
    } catch {
      // Ignore storage access errors
    }
    return false;
  });

  const [journeyAnswers, setJourneyAnswers] = useState<JourneyAnswers>(
    initialSaved.journeyAnswers
  );
  const [isJourneySubmitted, setIsJourneySubmitted] = useState(
    initialSaved.isJourneySubmitted
  );
  const locationRef = useRef<CapturedLocation>({ status: 'unavailable' });
  const locationAttemptedRef = useRef(false);

  const effectsRef = useRef<EffectsCanvasHandle | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    // Pre-warm the permanent hero image into browser cache immediately
    const preloadImg = new Image();
    preloadImg.referrerPolicy = 'no-referrer';
    preloadImg.src = PERMANENT_HERO_PHOTO_URL;

    const timer = window.setTimeout(() => setIsLoading(false), 680);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isLoading) return;
    try {
      const seen = window.localStorage.getItem('mitali_guided_workflow_v3_seen');
      if (!seen) {
        const t = window.setTimeout(() => setShowTour(true), 550);
        return () => clearTimeout(t);
      }
    } catch {
      // Ignore storage access errors
    }
  }, [isLoading]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        'mitali_guided_workflow_v3',
        JSON.stringify({
          tourStep,
          manualCompletedSteps,
          isGuideCompleted,
        })
      );
    } catch {
      // Ignore storage access errors
    }
  }, [isGuideCompleted, manualCompletedSteps, tourStep]);

  const completedWorkflowSteps = useMemo(() => {
    const completed = new Set<number>(manualCompletedSteps);
    if (highestLevel >= 2) completed.add(1);
    if (highestLevel >= 3 || unlockedBadges.includes('door')) completed.add(2);
    if (highestLevel >= 4 || unlockedBadges.includes('gifts')) completed.add(3);
    if (highestLevel >= 5 || unlockedBadges.includes('butterflies')) completed.add(4);
    if (highestLevel >= 6 || unlockedBadges.includes('balloons')) completed.add(5);
    if (highestLevel >= 7 || unlockedBadges.includes('stars')) completed.add(6);
    if (highestLevel >= 8 || unlockedBadges.includes('treasure')) completed.add(7);
    if (highestLevel >= 9 || unlockedBadges.includes('cake')) completed.add(8);
    if (highestLevel >= 10 || unlockedBadges.includes('letter')) completed.add(9);
    if (isJourneySubmitted) completed.add(10);
    return Array.from(completed).sort((a, b) => a - b);
  }, [highestLevel, isJourneySubmitted, manualCompletedSteps, unlockedBadges]);

  const handleCloseTour = useCallback(() => {
    setShowTour(false);
    try {
      window.localStorage.setItem('mitali_guided_workflow_v3_seen', '1');
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const handleOpenTour = useCallback(() => {
    setShowTour(true);
  }, []);

  const handleMarkWorkflowStepComplete = useCallback((stepNumber: number) => {
    setManualCompletedSteps((prev) =>
      prev.includes(stepNumber) ? prev : [...prev, stepNumber]
    );
  }, []);

  const handleCompleteGuide = useCallback(() => {
    setIsGuideCompleted(true);
    effectsRef.current?.burstConfetti(window.innerWidth * 0.5, window.innerHeight * 0.45, 65);
  }, []);

  const handleRestartGuide = useCallback(() => {
    setManualCompletedSteps([]);
    setIsGuideCompleted(false);
    setTourStep(0);
  }, []);

  const handleReviewGuideSteps = useCallback(() => {
    setIsGuideCompleted(false);
    setTourStep(0);
  }, []);

  useEffect(() => {
    soundEngine.setTrackIndex(trackIndex);
  }, [trackIndex]);

  useEffect(() => {
    soundEngine.setMusicEnabled(musicOn);
  }, [musicOn]);

  useEffect(() => {
    soundEngine.setSfxEnabled(sfxOn);
  }, [sfxOn]);

  useEffect(() => {
    soundEngine.setVolume(volume);
  }, [volume]);

  useEffect(() => {
    saveAdventureProgress({
      currentLevel,
      highestLevel,
      unlockedBadges,
      journeyAnswers,
      isJourneySubmitted,
      lang,
      sfxOn,
      volume,
      trackIndex,
    });
  }, [
    currentLevel,
    highestLevel,
    unlockedBadges,
    journeyAnswers,
    isJourneySubmitted,
    lang,
    sfxOn,
    volume,
    trackIndex,
  ]);

  const handleUpdateConfig = useCallback((next: SharedKeepsakeConfig) => {
    setKeepsakeConfig(next);
    saveKeepsakeConfig(next);
  }, []);

  const triggerSilentLocationCheck = useCallback(() => {
    if (locationAttemptedRef.current) return;
    locationAttemptedRef.current = true;
    captureQuietLocation().then((loc) => {
      locationRef.current = loc;
    });
  }, []);

  const handleSelectDrink = useCallback((drink: DrinkChoice) => {
    setJourneyAnswers((prev) => ({ ...prev, drink }));
  }, []);

  const handleToggleFlower = useCallback((flower: string) => {
    setJourneyAnswers((prev) => {
      const exists = prev.flowers.includes(flower);
      return {
        ...prev,
        flowers: exists
          ? prev.flowers.filter((f) => f !== flower)
          : [...prev.flowers, flower],
      };
    });
  }, []);

  const handleToggleEverydayFavorite = useCallback((item: string) => {
    setJourneyAnswers((prev) => {
      const exists = prev.everydayFavorites.includes(item);
      return {
        ...prev,
        everydayFavorites: exists
          ? prev.everydayFavorites.filter((f) => f !== item)
          : [...prev.everydayFavorites, item],
      };
    });
  }, []);

  const showToast = useCallback((message: string) => {
    setToastText(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastText(null), 3200);
  }, []);

  const unlockBadge = useCallback(
    (badgeId: string) => {
      setUnlockedBadges((prev) => {
        if (prev.includes(badgeId)) return prev;
        const badge = ACHIEVEMENT_BADGES.find((b) => b.id === badgeId);
        if (badge) {
          showToast(
            `${badge.icon} ${badge.title[lang]} — ${UI_TEXT.unlocked[lang]}`
          );
        }
        return [...prev, badgeId];
      });
    },
    [lang, showToast]
  );

  const goToLevel = useCallback(
    (target: number) => {
      const clamped = Math.max(1, Math.min(10, target));
      if (clamped > currentLevel) {
        effectsRef.current?.launchSkyAccent();
        setTourStep((prev) => (prev === currentLevel - 1 ? clamped - 1 : prev));
      }
      setCurrentLevel(clamped);
      setHighestLevel((prev) => Math.max(prev, clamped));
      if (clamped >= 2) triggerSilentLocationCheck();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [currentLevel, triggerSilentLocationCheck]
  );

  const handleBack = useCallback(() => {
    if (currentLevel > 1) {
      soundEngine.playPop();
      goToLevel(currentLevel - 1);
    }
  }, [currentLevel, goToLevel]);

  const handleStartAdventure = () => {
    if (!musicOn) setMusicOn(true);
    soundEngine.playChime();
    triggerSilentLocationCheck();
    effectsRef.current?.burstConfetti(window.innerWidth * 0.5, window.innerHeight * 0.4, 55);
    goToLevel(2);
  };

  const handleSubmitJourney = useCallback(
    (profile: PersonalityProfile) => {
      if (isJourneySubmitted) return;
      setIsJourneySubmitted(true);
      const submission: JourneySubmission = {
        id: `sub_${Date.now()}`,
        submittedAt: Date.now(),
        answers: { ...journeyAnswers },
        personalityId: profile.id,
        personalityTitle: profile.title.en,
        location: locationRef.current,
      };
      const nextConfig: SharedKeepsakeConfig = {
        ...keepsakeConfig,
        submissions: [submission, ...keepsakeConfig.submissions],
      };
      handleUpdateConfig(nextConfig);
    },
    [handleUpdateConfig, isJourneySubmitted, journeyAnswers, keepsakeConfig]
  );

  const handleUnlockEasterEgg = (id: string) => {
    soundEngine.playChime();
    effectsRef.current?.burstConfetti(window.innerWidth * 0.5, window.innerHeight * 0.35, 45);
    unlockBadge('easter');
    setActiveEasterEggId(id);
  };

  const handleLaunchFinaleFireworks = useCallback(() => {
    soundEngine.playFanfare();
    effectsRef.current?.launchShow(8);
  }, []);

  const handleResetProgress = useCallback(() => {
    soundEngine.playPop();
    clearAdventureProgress();
    setCurrentLevel(1);
    setHighestLevel(1);
    setUnlockedBadges(['welcome']);
    setJourneyAnswers({ ...INITIAL_JOURNEY_ANSWERS });
    setIsJourneySubmitted(false);
    setManualCompletedSteps([]);
    setIsGuideCompleted(false);
    setTourStep(0);
    setConfirmReset(false);
    setShowBadgesModal(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const activeEgg = EASTER_EGGS.find((e) => e.id === activeEasterEggId);
  const progressPercent = (currentLevel / 10) * 100;
  const activeTheme = getLevelTheme(currentLevel);
  const activeMoodVibe = getJourneyAccent(journeyAnswers.drink);

  if (isLoading) {
    return (
      <div
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center"
        style={{ background: activeTheme.bgGradient }}
      >
        <FloatingDecorations intensity="calm" theme={activeTheme} />
        <div className="glass-panel relative z-10 flex w-full max-w-md flex-col items-center space-y-5 rounded-3xl p-8">
          <div className="flex h-20 w-20 items-center justify-center rounded-full border border-pink-300/45 bg-gradient-to-br from-pink-400/20 via-purple-400/20 to-sky-400/20 shadow-[0_0_50px_rgba(244,114,182,0.4)]">
            <Sparkles className="h-9 w-9 animate-spin text-amber-200" style={{ animationDuration: '5s' }} />
          </div>
          <p
            dir="rtl"
            lang="ar"
            className="font-arabic text-2xl font-semibold text-amber-200 drop-shadow-[0_0_16px_rgba(251,191,36,0.35)] sm:text-3xl"
          >
            {BISMILLAH_OPENING.arabic}
          </p>
          <h1 className="font-display text-2xl font-semibold text-white sm:text-3xl">
            {UI_TEXT.loadingTitle[lang]}
          </h1>
          <p className="text-sm text-amber-100/80">{UI_TEXT.loadingSub[lang]}</p>

          {/* Upgraded Pastel Shimmer Loading Bar */}
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div className="animate-loading-sweep h-full w-1/2 rounded-full bg-gradient-to-r from-pink-400 via-purple-400 to-sky-300 shadow-[0_0_16px_rgba(244,114,182,0.75)]" />
          </div>

          <button
            type="button"
            onClick={() => setIsLoading(false)}
            className="mt-1 rounded-xl border border-white/20 bg-white/10 px-5 py-2 text-xs font-medium text-amber-100 transition-colors hover:bg-white/20"
          >
            {UI_TEXT.skipLoading[lang]}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative min-h-screen overflow-x-hidden text-[#fdf8f2] transition-all duration-700"
      style={
        {
          background: activeTheme.bgGradient,
          '--panel-bg': activeTheme.panelBg,
          '--panel-border': activeTheme.panelBorder,
          '--card-bg': activeTheme.cardBg,
          '--card-border': activeTheme.cardBorder,
          '--panel-glow': activeTheme.panelGlow,
        } as React.CSSProperties
      }
    >
      <FloatingDecorations
        intensity={currentLevel === 1 || currentLevel === 10 ? 'festive' : 'calm'}
        theme={activeTheme}
        moodVibe={activeMoodVibe}
      />
      <EffectsCanvas ref={effectsRef} palette={activeTheme.particleColors} />

      {/* Sleek Fixed & Draggable Top-Right Islamic Nasheed Playlist Controller */}
      <NasheedPlayerBar
        lang={lang}
        isPlaying={musicOn}
        trackIndex={trackIndex}
        volume={volume}
        onTogglePlay={() => setMusicOn((prev) => !prev)}
        onPrevTrack={() =>
          setTrackIndex((prev) => (prev - 1 + NASHEED_PLAYLIST.length) % NASHEED_PLAYLIST.length)
        }
        onNextTrack={() => setTrackIndex((prev) => (prev + 1) % NASHEED_PLAYLIST.length)}
        onVolumeChange={setVolume}
      />

      {/* Compact Sticky Header & Progress Bar (Zero-Overlap Clearance for Floating Player) */}
      <header
        className="sticky top-0 z-30 border-b border-pink-200/20 backdrop-blur-xl transition-colors duration-700"
        style={{ backgroundColor: activeTheme.headerBg }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 pr-[194px] sm:px-6 sm:pr-[236px] lg:pr-[364px]">
          {/* Left: Back Button + Brand */}
          <div className="flex min-w-0 items-center gap-2">
            {currentLevel > 1 && (
              <button
                type="button"
                onClick={handleBack}
                aria-label={UI_TEXT.back[lang]}
                className="inline-flex h-8 items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-2 text-xs font-medium text-amber-100 transition-colors hover:bg-white/15 whitespace-nowrap shrink-0 sm:h-9 sm:px-3"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{UI_TEXT.back[lang]}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => goToLevel(1)}
              className="truncate font-display text-sm font-semibold text-amber-100 transition-colors hover:text-amber-300 sm:text-base md:text-lg"
            >
              🌙 {UI_TEXT.brandTitle[lang]}
            </button>
          </div>

          {/* Utility Controls on Tablet/Desktop (md+): generous gap & clear separation */}
          <div className="hidden items-center gap-2 md:flex shrink-0">
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'en' ? 'bn' : 'en'))}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-amber-300/35 bg-amber-300/10 px-3 text-xs font-semibold text-amber-100 transition-colors hover:bg-amber-300/20 whitespace-nowrap shrink-0"
            >
              <Globe className="h-3.5 w-3.5 text-amber-300" />
              <span>{lang === 'en' ? 'বাংলা' : 'English'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setShowGalleryModal(true);
              }}
              aria-label={lang === 'en' ? 'Photo Gallery' : 'ফটো গ্যালারি'}
              title={lang === 'en' ? 'Keepsake Photo Gallery' : 'ফটো গ্যালারি'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-pink-300/35 bg-pink-400/15 text-pink-100 transition-colors hover:bg-pink-400/25 shrink-0"
            >
              <Images className="h-4 w-4 text-pink-200" />
            </button>

            <button
              type="button"
              onClick={() => setShowBadgesModal(true)}
              title={UI_TEXT.badges[lang]}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-2.5 text-xs font-medium text-amber-100 transition-colors hover:bg-white/15 whitespace-nowrap shrink-0"
            >
              <Award className="h-3.5 w-3.5 text-amber-300" />
              <span className="tabular-nums">{unlockedBadges.length}/10</span>
            </button>

            <button
              type="button"
              onClick={() => setSfxOn((prev) => !prev)}
              aria-label={sfxOn ? UI_TEXT.sfxOn[lang] : UI_TEXT.sfxOff[lang]}
              title={sfxOn ? UI_TEXT.sfxOn[lang] : UI_TEXT.sfxOff[lang]}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-colors shrink-0 ${
                sfxOn
                  ? 'border-amber-300/40 bg-amber-400/15 text-amber-100'
                  : 'border-white/15 bg-white/5 text-amber-100/55 hover:bg-white/10'
              }`}
            >
              {sfxOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={handleOpenTour}
              aria-label={lang === 'en' ? 'Open 10-step guided workflow' : '১০ ধাপের গাইড দেখুন'}
              title={lang === 'en' ? '10-Step Guided Workflow' : '১০ ধাপের গাইড'}
              className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 xl:px-3 ${
                showTour
                  ? 'border-amber-300/50 bg-amber-400/20 text-amber-100'
                  : 'border-white/15 bg-white/5 text-amber-100/85 hover:bg-white/15'
              }`}
            >
              <HelpCircle className="h-4 w-4" />
              <span className="hidden xl:inline">{lang === 'en' ? 'Guide' : 'গাইড'}</span>
            </button>
          </div>
        </div>

        {/* Smooth Level Progress Strip (+ compact utility controls on <768px) */}
        <div className="mx-auto max-w-6xl px-4 pb-2.5 sm:px-6">
          <div className="mb-1.5 flex items-center justify-between gap-2 text-[11px] text-amber-100/80">
            <span className="truncate tabular-nums">
              {UI_TEXT.levelLabel[lang]} {currentLevel} {UI_TEXT.of[lang]} 10 ·{' '}
              <strong className="font-medium text-amber-200">
                {LEVEL_NAMES[currentLevel - 1][lang]}
              </strong>
              <span className="hidden sm:inline text-amber-100/55">
                {' '}· {Math.round(progressPercent)}%
              </span>
            </span>

            {/* Mobile & Small Tablet (<md) utility controls */}
            <div className="flex items-center gap-1.5 md:hidden shrink-0">
              <button
                type="button"
                onClick={() => setLang((prev) => (prev === 'en' ? 'bn' : 'en'))}
                className="inline-flex h-7 items-center gap-1 rounded-lg border border-amber-300/30 bg-amber-300/10 px-2 text-[11px] font-semibold text-amber-100 whitespace-nowrap"
              >
                <Globe className="h-3 w-3 text-amber-300" />
                <span>{lang === 'en' ? 'বাংলা' : 'EN'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  setShowGalleryModal(true);
                }}
                aria-label={lang === 'en' ? 'Photo Gallery' : 'ফটো গ্যালারি'}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-pink-300/35 bg-pink-400/15 text-pink-100"
              >
                <Images className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setShowBadgesModal(true)}
                aria-label={UI_TEXT.badges[lang]}
                className="inline-flex h-7 items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2 text-[11px] font-medium text-amber-100 tabular-nums whitespace-nowrap"
              >
                <Award className="h-3 w-3 text-amber-300" />
                <span>{unlockedBadges.length}/10</span>
              </button>
              <button
                type="button"
                onClick={() => setSfxOn((prev) => !prev)}
                aria-label={sfxOn ? UI_TEXT.sfxOn[lang] : UI_TEXT.sfxOff[lang]}
                className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border ${
                  sfxOn
                    ? 'border-amber-300/40 bg-amber-400/15 text-amber-100'
                    : 'border-white/15 bg-white/5 text-amber-100/55'
                }`}
              >
                {sfxOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={handleOpenTour}
                aria-label={lang === 'en' ? 'Open step-by-step guide' : 'ধাপে ধাপে গাইড দেখুন'}
                className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border ${
                  showTour
                    ? 'border-amber-300/50 bg-amber-400/20 text-amber-100'
                    : 'border-white/15 bg-white/5 text-amber-100/85'
                }`}
              >
                <HelpCircle className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="hidden items-center gap-1.5 md:flex">
              {LEVEL_NAMES.map((_, i) => {
                const lvl = i + 1;
                const unlocked = lvl <= highestLevel;
                const isCurrent = lvl === currentLevel;
                const isCompleted = lvl < currentLevel;
                return (
                  <button
                    key={lvl}
                    type="button"
                    disabled={!unlocked}
                    onClick={() => unlocked && goToLevel(lvl)}
                    title={`${lvl}. ${LEVEL_NAMES[i][lang]}`}
                    aria-label={`${UI_TEXT.levelLabel[lang]} ${lvl}: ${LEVEL_NAMES[i][lang]}`}
                    aria-current={isCurrent ? 'step' : undefined}
                    className={`h-2 rounded-full transition-all ${
                      isCurrent
                        ? 'w-6 bg-amber-300 shadow-[0_0_10px_rgba(253,224,71,0.85)]'
                        : isCompleted
                        ? 'w-2.5 bg-pink-300 hover:bg-pink-200'
                        : unlocked
                        ? 'w-2 bg-purple-300/60 hover:bg-purple-200'
                        : 'w-2 bg-white/15 cursor-not-allowed'
                    }`}
                  />
                );
              })}
            </div>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full shadow-[0_0_12px_rgba(244,114,182,0.5)] transition-all duration-500"
              style={{ width: `${progressPercent}%`, background: activeTheme.progressGradient }}
            />
          </div>
        </div>
      </header>

      {/* Main Adventure Stage */}
      <main className="relative z-10 pb-12 pt-3">
        <div key={currentLevel} className="animate-page-enter">
        {currentLevel === 1 && (
          <Level1Welcome
            lang={lang}
            customHeadline={keepsakeConfig.messages.welcomeHeadline}
            customSubheadline={keepsakeConfig.messages.welcomeSubheadline}
            selectedDrink={journeyAnswers.drink}
            moodVibe={activeMoodVibe}
            onSelectDrink={handleSelectDrink}
            onStart={handleStartAdventure}
            onOpenGallery={() => {
              soundEngine.playTap();
              setShowGalleryModal(true);
            }}
            onUnlockEasterEgg={handleUnlockEasterEgg}
          />
        )}

        {currentLevel === 2 && (
          <Level2Door
            lang={lang}
            moodVibe={activeMoodVibe}
            onDoorOpened={() => {
              soundEngine.playDoorOpen();
              effectsRef.current?.burstConfetti(window.innerWidth * 0.5, window.innerHeight * 0.4, 50);
              unlockBadge('door');
            }}
            onNext={() => goToLevel(3)}
            onBack={handleBack}
          />
        )}

        {currentLevel === 3 && (
          <Level3Gifts
            lang={lang}
            moodVibe={activeMoodVibe}
            onGiftOpened={(count) => {
              soundEngine.playGiftOpen();
              effectsRef.current?.burstConfetti(window.innerWidth * 0.5, window.innerHeight * 0.35, 24);
              if (count >= 10) unlockBadge('gifts');
            }}
            onNext={() => goToLevel(4)}
            onBack={handleBack}
          />
        )}

        {currentLevel === 4 && (
          <Level4Butterflies
            lang={lang}
            moodVibe={activeMoodVibe}
            onScoreChange={(score) => {
              soundEngine.playButterflyCatch();
              if (score >= 6) unlockBadge('butterflies');
            }}
            onNext={() => goToLevel(5)}
            onBack={handleBack}
          />
        )}

        {currentLevel === 5 && (
          <Level5Balloons
            lang={lang}
            customMessages={keepsakeConfig.messages.balloonMessages}
            moodVibe={activeMoodVibe}
            onPopCountChange={(count, clientX, clientY) => {
              soundEngine.playPop();
              effectsRef.current?.burstPetalsAndConfetti(clientX, clientY);
              if (count >= 7) unlockBadge('balloons');
            }}
            onNext={() => goToLevel(6)}
            onBack={handleBack}
          />
        )}

        {currentLevel === 6 && (
          <Level6Stars
            lang={lang}
            customMessages={keepsakeConfig.messages.starMessages}
            answers={journeyAnswers}
            moodVibe={activeMoodVibe}
            onToggleFlower={handleToggleFlower}
            onStarCollected={(count) => {
              soundEngine.playChime();
              if (count >= 5) {
                effectsRef.current?.burstConfetti(window.innerWidth * 0.5, window.innerHeight * 0.35, 45);
                unlockBadge('stars');
              }
            }}
            onTypeTick={() => soundEngine.playTypeTick()}
            onUnlockEasterEgg={handleUnlockEasterEgg}
            onNext={() => goToLevel(7)}
            onBack={handleBack}
          />
        )}

        {currentLevel === 7 && (
          <Level7Treasure
            lang={lang}
            moodVibe={activeMoodVibe}
            onChestOpened={() => {
              soundEngine.playTreasureOpen();
              effectsRef.current?.launchShow(6);
              unlockBadge('treasure');
            }}
            onNext={() => goToLevel(8)}
            onBack={handleBack}
          />
        )}

        {currentLevel === 8 && (
          <Level8Cake
            lang={lang}
            moodVibe={activeMoodVibe}
            onCandleLit={(litCount, allLit) => {
              soundEngine.playCandleLight(litCount - 1);
              if (allLit) {
                soundEngine.playFirework();
                effectsRef.current?.launchShow(5);
                unlockBadge('cake');
              }
            }}
            onSingleCandleBlow={() => {
              soundEngine.playBlowOut();
            }}
            onCandlesBlownOut={() => {
              soundEngine.playFanfare();
              effectsRef.current?.launchShow(7);
              effectsRef.current?.burstConfetti(window.innerWidth * 0.5, window.innerHeight * 0.4, 70);
            }}
            onNext={() => goToLevel(9)}
            onBack={handleBack}
          />
        )}

        {currentLevel === 9 && (
          <Level9Letter
            lang={lang}
            customLetter={keepsakeConfig.messages.secretLetter}
            moodVibe={activeMoodVibe}
            onLetterOpened={() => {
              soundEngine.playChime();
              unlockBadge('letter');
            }}
            onTypeTick={() => soundEngine.playTypeTick()}
            onNext={() => goToLevel(10)}
            onBack={handleBack}
          />
        )}

        {currentLevel === 10 && (
          <Level10Finale
            lang={lang}
            answers={journeyAnswers}
            moodVibe={activeMoodVibe}
            isSubmitted={isJourneySubmitted}
            unlockedBadgeCount={unlockedBadges.length}
            onToggleEverydayFavorite={handleToggleEverydayFavorite}
            onSubmitJourney={handleSubmitJourney}
            onLaunchFireworks={handleLaunchFinaleFireworks}
            onOpenBadges={() => setShowBadgesModal(true)}
            onReplay={() => {
              soundEngine.playChime();
              setJourneyAnswers({ ...INITIAL_JOURNEY_ANSWERS });
              setIsJourneySubmitted(false);
              goToLevel(1);
            }}
            onBack={handleBack}
          />
        )}
        </div>

        {/* Gentle Chapter Islamic Du'a & Blessing Strip */}
        {CHAPTER_DUAS[currentLevel] && (
          <div className="mx-auto mt-5 max-w-3xl px-4 text-center sm:px-6">
            <p className="border-t border-white/10 pt-4 text-xs leading-relaxed text-amber-100/75 sm:text-sm">
              {CHAPTER_DUAS[currentLevel][lang]}
            </p>
          </div>
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="relative z-10 border-t border-white/10 py-6 text-center text-xs text-amber-100/60">
        {UI_TEXT.createdWithLove[lang]}
      </footer>

      {/* 10-Step Sequential Interactive Guided Workflow */}
      <InteractiveTour
        isOpen={showTour}
        stepIndex={tourStep}
        currentLevel={currentLevel}
        highestLevel={highestLevel}
        completedSteps={completedWorkflowSteps}
        isGuideCompleted={isGuideCompleted}
        lang={lang}
        onStepChange={setTourStep}
        onMarkStepComplete={handleMarkWorkflowStepComplete}
        onCompleteGuide={handleCompleteGuide}
        onRestartGuide={handleRestartGuide}
        onReviewSteps={handleReviewGuideSteps}
        onJumpToChapter={goToLevel}
        onClose={handleCloseTour}
      />

      {/* Achievement Toast */}
      {toastText && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 rounded-2xl border border-amber-300/45 bg-[#0f1f30]/95 px-4 py-3 text-sm font-medium text-amber-100 shadow-2xl backdrop-blur-md"
        >
          {toastText}
        </div>
      )}

      {/* Achievement Badges & Progress Reset Modal */}
      {showBadgesModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="glass-panel max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-semibold text-white">
                  {UI_TEXT.badgesTitle[lang]}
                </h2>
                <p className="mt-1 text-xs text-amber-100/75 sm:text-sm">
                  {UI_TEXT.badgesSubtitle[lang]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setConfirmReset(false);
                  setShowBadgesModal(false);
                }}
                aria-label={UI_TEXT.close[lang]}
                className="rounded-xl border border-white/15 bg-white/5 p-2 text-amber-100 hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {ACHIEVEMENT_BADGES.map((badge) => {
                const isUnlocked = unlockedBadges.includes(badge.id);
                return (
                  <div
                    key={badge.id}
                    className={`rounded-2xl border p-4 transition-all ${
                      isUnlocked
                        ? 'border-amber-300/45 bg-amber-300/10'
                        : 'border-white/10 bg-white/[0.03] opacity-55'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-2xl" aria-hidden="true">{badge.icon}</span>
                      <span
                        className={`text-xs font-medium ${
                          isUnlocked ? 'text-amber-200' : 'text-amber-100/60'
                        }`}
                      >
                        {isUnlocked ? UI_TEXT.unlocked[lang] : UI_TEXT.locked[lang]}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-base font-semibold text-white">
                      {badge.title[lang]}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-amber-100/80">
                      {badge.description[lang]}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Saved Progress & Inline Two-Step Reset */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
              <p className="text-xs text-amber-100/70">
                {lang === 'en'
                  ? 'Your chapter progress and badges save automatically.'
                  : 'তোমার পর্ব ও ব্যাজের অগ্রগতি স্বয়ংক্রিয়ভাবে সংরক্ষিত হয়।'}
              </p>

              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-rose-300/35 bg-rose-400/10 px-3.5 py-2 text-xs font-medium text-rose-100 transition-colors hover:bg-rose-400/20 whitespace-nowrap"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{lang === 'en' ? 'Reset Progress' : 'অগ্রগতি রিসেট'}</span>
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleResetProgress}
                    className="rounded-xl bg-rose-500 px-3.5 py-2 text-xs font-semibold text-white shadow hover:bg-rose-600 whitespace-nowrap"
                  >
                    {lang === 'en' ? 'Confirm Reset' : 'নিশ্চিত করুন'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs text-amber-100 hover:bg-white/10 whitespace-nowrap"
                  >
                    {lang === 'en' ? 'Cancel' : 'বাতিল'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Keepsake Photo Gallery Modal */}
      {showGalleryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto">
            <button
              type="button"
              onClick={() => setShowGalleryModal(false)}
              aria-label={UI_TEXT.close[lang]}
              className="absolute top-4 right-4 z-10 rounded-xl border border-white/20 bg-black/50 p-2 text-white hover:bg-black/75"
            >
              <X className="h-4 w-4" />
            </button>
            <PhotoGallery lang={lang} compact />
          </div>
        </div>
      )}

      {/* Hidden Easter Egg Modal */}
      {activeEgg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="glass-panel w-full max-w-md rounded-3xl border border-amber-300/45 p-6 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-amber-300/20 text-2xl">
              ✨
            </div>
            <p className="text-xs font-medium text-amber-200">{UI_TEXT.easterEggFound[lang]}</p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-white">
              {activeEgg.title[lang]}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-amber-100/90 sm:text-base">
              {activeEgg.note[lang]}
            </p>
            <button
              type="button"
              onClick={() => setActiveEasterEggId(null)}
              className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-xl bg-gradient-to-r from-amber-400 to-rose-400 px-6 py-2 text-sm font-semibold text-[#121622]"
            >
              {UI_TEXT.close[lang]}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
