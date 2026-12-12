import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Flower2, Heart, X } from 'lucide-react';
import { Lang, LEVEL_5_BALLOONS, UI_TEXT } from '../../data/birthdayContent';
import { MoodVibe } from '../../data/personalJourneyData';
import { soundEngine } from '../../utils/soundEngine';

interface Level5BalloonsProps {
  lang: Lang;
  customMessages: string[];
  moodVibe: MoodVibe | null;
  onPopCountChange: (count: number, clientX: number, clientY: number) => void;
  onNext: () => void;
  onBack: () => void;
}

interface BalloonPaletteItem {
  gradient: string;
  glow: string;
  spark: string;
}

interface BalloonMeta {
  id: number;
  paletteIndex: number;
  msgIndex: number;
}

interface BalloonPhysics {
  id: number;
  baseX: number;
  x: number;
  y: number;
  speed: number;
  swayPhase: number;
  swaySpeed: number;
  swayAmp: number;
  bobPhase: number;
  scale: number;
  tilt: number;
  trailTick: number;
}

interface TrailParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
  twinklePhase: number;
}

interface PopRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
}

const BALLOON_PALETTES: BalloonPaletteItem[] = [
  { gradient: 'from-rose-400 to-pink-600', glow: '#fb7185', spark: '#fda4af' },
  { gradient: 'from-amber-300 to-orange-500', glow: '#fbbf24', spark: '#fde68a' },
  { gradient: 'from-emerald-300 to-teal-600', glow: '#34d399', spark: '#a7f3d0' },
  { gradient: 'from-sky-400 to-indigo-500', glow: '#60a5fa', spark: '#bae6fd' },
  { gradient: 'from-fuchsia-400 to-purple-600', glow: '#e879f9', spark: '#f5d0fe' },
  { gradient: 'from-pink-300 to-rose-500', glow: '#f472b6', spark: '#fbcfe8' },
];

const TARGET_POPS = 7;

const createBalloonPhysics = (id: number, index: number, randomY = false): BalloonPhysics => ({
  id,
  baseX: 10 + ((index * 11.5) % 80),
  x: 10 + ((index * 11.5) % 80),
  y: randomY ? 108 + Math.random() * 14 : 22 + ((index * 15) % 68),
  speed: 0.16 + (index % 4) * 0.045 + Math.random() * 0.03,
  swayPhase: index * 1.15 + Math.random() * Math.PI,
  swaySpeed: 0.016 + (index % 3) * 0.005,
  swayAmp: 3.2 + (index % 3) * 1.4,
  bobPhase: index * 0.9,
  scale: 0.88 + (index % 3) * 0.1,
  tilt: 0,
  trailTick: index * 2,
});

export const Level5Balloons: React.FC<Level5BalloonsProps> = ({
  lang,
  customMessages,
  moodVibe,
  onPopCountChange,
  onNext,
  onBack,
}) => {
  const [popCount, setPopCount] = useState(0);
  const [revealed, setRevealed] = useState<string[]>([]);
  const [popupCardText, setPopupCardText] = useState<string | null>(null);
  const [popupKey, setPopupKey] = useState(0);

  const activePool =
    lang === 'en' && customMessages.length > 0
      ? customMessages
      : LEVEL_5_BALLOONS.map((m) => m[lang]);

  const [balloons, setBalloons] = useState<BalloonMeta[]>(() =>
    Array.from({ length: 8 }, (_, i) => ({
      id: i + 1,
      paletteIndex: i % BALLOON_PALETTES.length,
      msgIndex: i,
    }))
  );

  const arenaRef = useRef<HTMLDivElement | null>(null);
  const trailCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const balloonRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const balloonsMetaRef = useRef<BalloonMeta[]>(balloons);
  balloonsMetaRef.current = balloons;

  const physicsRef = useRef<BalloonPhysics[]>(
    Array.from({ length: 8 }, (_, i) => createBalloonPhysics(i + 1, i, false))
  );
  const trailParticlesRef = useRef<TrailParticle[]>([]);
  const popRingsRef = useRef<PopRing[]>([]);

  useEffect(() => {
    const arena = arenaRef.current;
    const canvas = trailCanvasRef.current;
    if (!arena || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resizeCanvas = () => {
      const rect = arena.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let rafId = 0;

    const step = () => {
      const w = arena.clientWidth;
      const h = arena.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const metaList = balloonsMetaRef.current;
      const physicsList = physicsRef.current;
      const trails = trailParticlesRef.current;

      for (let i = 0; i < physicsList.length; i++) {
        const p = physicsList[i];
        const meta = metaList[i];
        const palette = BALLOON_PALETTES[meta ? meta.paletteIndex : i % BALLOON_PALETTES.length];

        if (!prefersReducedMotion) {
          p.swayPhase += p.swaySpeed;
          p.bobPhase += 0.028;

          const prevX = p.x;
          // Multi-harmonic breeze drift for organic floating movement
          const horizontalWave =
            Math.sin(p.swayPhase) * p.swayAmp +
            Math.sin(p.swayPhase * 0.45 + 1.4) * (p.swayAmp * 0.45);
          p.x = Math.min(93, Math.max(7, p.baseX + horizontalWave));

          // Gentle buoyancy rise with subtle bobbing modulation
          const riseSpeed = p.speed + Math.sin(p.bobPhase) * 0.025;
          p.y -= riseSpeed;

          // Tilt naturally in direction of horizontal drift
          const dx = p.x - prevX;
          const targetTilt = Math.max(-11, Math.min(11, dx * 22 + Math.cos(p.swayPhase) * 3.5));
          p.tilt += (targetTilt - p.tilt) * 0.14;

          if (p.y < -18) {
            p.y = 112;
            p.baseX = 10 + Math.random() * 80;
            p.x = p.baseX;
            p.swayPhase = Math.random() * Math.PI * 2;
          }
        }

        const px = (p.x / 100) * w;
        const py = (p.y / 100) * h;

        const btn = balloonRefs.current[p.id];
        if (btn) {
          btn.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%) rotate(${p.tilt.toFixed(2)}deg) scale(${p.scale})`;
        }

        // Emit gentle glowing trail particles below the balloon & along its tail
        if (!prefersReducedMotion && p.y > -8 && p.y < 105) {
          p.trailTick += 1;
          if (p.trailTick % 3 === 0) {
            const tailOffsetY = (20 + Math.random() * 24) * p.scale;
            const tailOffsetX = (Math.random() - 0.5) * 14 * p.scale;
            trails.push({
              x: px + tailOffsetX,
              y: py + tailOffsetY,
              vx: -Math.cos(p.swayPhase) * 0.22 + (Math.random() - 0.5) * 0.35,
              vy: 0.22 + Math.random() * 0.42,
              size: 1.5 + Math.random() * 2.1,
              alpha: 0.42 + Math.random() * 0.28,
              decay: 0.009 + Math.random() * 0.007,
              color: Math.random() < 0.3 ? palette.spark : palette.glow,
              twinklePhase: Math.random() * Math.PI * 2,
            });
            if (trails.length > 260) {
              trails.splice(0, trails.length - 260);
            }
          }
        }
      }

      // Render & fade glowing particle trails
      for (let i = trails.length - 1; i >= 0; i--) {
        const t = trails[i];
        t.x += t.vx;
        t.y += t.vy;
        t.vx *= 0.985;
        t.alpha -= t.decay;
        t.twinklePhase += 0.16;

        if (t.alpha <= 0.015) {
          trails.splice(i, 1);
          continue;
        }

        const twinkle = 0.72 + Math.sin(t.twinklePhase) * 0.28;
        ctx.save();
        ctx.globalAlpha = t.alpha * twinkle;
        ctx.fillStyle = t.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = t.color;
        ctx.beginPath();
        ctx.arc(t.x, t.y, t.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Render smooth expanding pop-ring ripples
      const rings = popRingsRef.current;
      for (let i = rings.length - 1; i >= 0; i--) {
        const ring = rings[i];
        ring.radius += (ring.maxRadius - ring.radius) * 0.16 + 0.9;
        ring.alpha -= 0.032;
        if (ring.alpha <= 0.02) {
          rings.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = ring.alpha;
        ctx.strokeStyle = ring.color;
        ctx.lineWidth = 2.2;
        ctx.shadowBlur = 12;
        ctx.shadowColor = ring.color;
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  const popBalloon = (meta: BalloonMeta, e: React.MouseEvent<HTMLButtonElement>) => {
    const nextPop = popCount + 1;
    setPopCount(nextPop);
    onPopCountChange(nextPop, e.clientX, e.clientY);

    const msg = activePool[meta.msgIndex % activePool.length];
    setRevealed((prev) => [msg, ...prev].slice(0, 6));
    setPopupCardText(msg);
    setPopupKey((k) => k + 1);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const arena = arenaRef.current;
    const physIndex = physicsRef.current.findIndex((item) => item.id === meta.id);
    if (physIndex !== -1) {
      const currentPhys = physicsRef.current[physIndex];
      const palette = BALLOON_PALETTES[meta.paletteIndex];

      // Spawn a gentle burst of glowing trail embers + pop ring inside the sky arena
      if (arena && !prefersReducedMotion) {
        const px = (currentPhys.x / 100) * arena.clientWidth;
        const py = (currentPhys.y / 100) * arena.clientHeight;
        popRingsRef.current.push({
          x: px,
          y: py,
          radius: 10,
          maxRadius: 56,
          alpha: 0.85,
          color: palette.spark,
        });
        for (let k = 0; k < 14; k++) {
          const angle = (Math.PI * 2 * k) / 14 + Math.random() * 0.3;
          const speed = 0.8 + Math.random() * 1.9;
          trailParticlesRef.current.push({
            x: px,
            y: py,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: 1.8 + Math.random() * 2.2,
            alpha: 0.78,
            decay: 0.016 + Math.random() * 0.008,
            color: k % 2 === 0 ? palette.spark : palette.glow,
            twinklePhase: Math.random() * Math.PI * 2,
          });
        }
      }

      const nextBaseX = 12 + Math.random() * 76;
      const nextY = prefersReducedMotion ? 22 + Math.random() * 58 : 112;

      // Respawn balloon smoothly from below with fresh horizontal drift
      physicsRef.current[physIndex] = {
        ...currentPhys,
        y: nextY,
        baseX: nextBaseX,
        x: nextBaseX,
        swayPhase: Math.random() * Math.PI * 2,
        tilt: 0,
      };

      if (prefersReducedMotion && arena) {
        const btn = balloonRefs.current[meta.id];
        if (btn) {
          const px = (nextBaseX / 100) * arena.clientWidth;
          const py = (nextY / 100) * arena.clientHeight;
          btn.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%) scale(${currentPhys.scale})`;
        }
      }
    }

    setBalloons((prev) =>
      prev.map((item) =>
        item.id === meta.id
          ? {
              ...item,
              msgIndex: item.msgIndex + 5,
              paletteIndex: Math.floor(Math.random() * BALLOON_PALETTES.length),
            }
          : item
      )
    );
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
      <div className="glass-panel rounded-3xl p-5 sm:p-8">
        <div className="mb-5 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              {lang === 'en' ? 'Balloon World' : 'বেলুনের ভুবন'}
            </h2>
            <p className="mt-1 text-sm text-rose-100/80">
              {lang === 'en'
                ? `Pop at least ${TARGET_POPS} balloons — each pops in a shower of flower petals & confetti!`
                : `অন্তত ${TARGET_POPS}টি বেলুন ফাটাও — প্রতিটি বেলুন ফুলের পাপড়ি আর কনফেটি ছড়িয়ে ভালোবাসার কার্ড দেখাবে!`}
            </p>
          </div>
          <div className="tabular-nums text-sm font-semibold text-amber-200 whitespace-nowrap shrink-0">
            {lang === 'en' ? `Popped: ${popCount} / ${TARGET_POPS}` : `ফাটানো হয়েছে: ${popCount} / ${TARGET_POPS}`}
          </div>
        </div>

        {/* Sky Arena */}
        <div
          ref={arenaRef}
          className="relative h-80 w-full overflow-hidden rounded-2xl border border-amber-200/20 bg-gradient-to-b from-[#0d1f30]/90 via-[#15293e]/85 to-[#241a38]/85 shadow-inner sm:h-96"
        >
          {/* Glowing Particle Trails Layer */}
          <canvas
            ref={trailCanvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
          />

          {balloons.map((b) => {
            const palette = BALLOON_PALETTES[b.paletteIndex];
            return (
              <button
                key={b.id}
                ref={(el) => {
                  balloonRefs.current[b.id] = el;
                }}
                type="button"
                onClick={(e) => popBalloon(b, e)}
                aria-label={lang === 'en' ? 'Pop balloon' : 'বেলুন ফাটাও'}
                style={{
                  left: 0,
                  top: 0,
                  willChange: 'transform',
                }}
                className="group absolute z-10 flex cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-amber-300"
              >
                <span
                  style={{
                    boxShadow: `0 0 22px -2px ${palette.glow}66, 0 10px 24px rgba(0,0,0,0.38)`,
                  }}
                  className={`relative block h-16 w-12 rounded-[50%_50%_48%_48%/46%_46%_54%_54%] bg-gradient-to-br ${palette.gradient} transition-transform duration-150 group-hover:scale-110`}
                >
                  <span className="absolute top-2.5 left-2.5 h-4 w-2 rounded-full bg-white/50 rotate-[-25deg]" />
                  <span className="absolute bottom-2 right-2 h-2 w-1.5 rounded-full bg-white/25" />
                  {/* Balloon knot */}
                  <span
                    className={`absolute -bottom-1 left-1/2 h-2 w-2.5 -translate-x-1/2 rounded-b-full bg-gradient-to-br ${palette.gradient}`}
                  />
                </span>
                {/* Gentle curved string tail */}
                <svg
                  width="12"
                  height="30"
                  viewBox="0 0 12 30"
                  fill="none"
                  aria-hidden="true"
                  className="opacity-70"
                >
                  <path
                    d="M6 0 C 9 8, 3 16, 6 24 C 7 27, 5 29, 6 30"
                    stroke="rgba(255, 248, 235, 0.55)"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            );
          })}

          {/* Cute Animated Blossom Pop-up Love Card */}
          {popupCardText && (
            <div
              key={popupKey}
              className="animate-pop-card absolute inset-x-4 top-1/2 z-20 mx-auto max-w-md -translate-y-1/2 rounded-3xl border border-rose-200/60 bg-gradient-to-br from-[#fff5f8]/95 via-[#ffeaf1]/95 to-[#fef6e4]/95 p-5 text-center text-[#341628] shadow-[0_24px_60px_-10px_rgba(244,114,182,0.55)] backdrop-blur-md"
            >
              <button
                type="button"
                onClick={() => setPopupCardText(null)}
                aria-label={UI_TEXT.close[lang]}
                className="absolute top-3 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-rose-900/10 text-rose-900 hover:bg-rose-900/20"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-400 to-pink-500 text-white shadow">
                <Flower2 className="h-5 w-5" />
              </div>

              <p className="text-xs font-semibold uppercase tracking-wider text-rose-600">
                {lang === 'en' ? 'Blossom Love Note' : 'ভালোবাসার ফুলবার্তা'}
              </p>

              <p className="mt-2 font-display text-lg font-semibold leading-snug text-[#461832]">
                {popupCardText}
              </p>

              <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-rose-700/80">
                <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" />
                <span>{lang === 'en' ? 'For Mitali · From Sham-shine' : 'মিতালির জন্য · শাম-শাইন'}</span>
              </div>
            </div>
          )}
        </div>

        {/* Collected Compliments History */}
        <div className="mt-5">
          {revealed.length > 0 ? (
            <div className="glass-card rounded-2xl p-4 sm:p-5">
              <p className="text-xs font-medium text-amber-200">
                {lang === 'en' ? 'Recently Popped Messages' : 'সাম্প্রতিক ফাটানো বেলুনের বার্তা'}
              </p>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-rose-100/85 sm:text-sm">
                {revealed.slice(0, 4).map((item, idx) => (
                  <span key={idx}>🌸 {item}</span>
                ))}
              </div>
            </div>
          ) : (
            <div className="glass-card rounded-2xl p-4 text-center text-sm text-rose-100/70">
              {lang === 'en'
                ? 'Click any floating balloon to pop it with flower petals & confetti 🎈🌸'
                : 'ফুলের পাপড়ি ও কনফেটিসহ ভালোবাসার কার্ড দেখতে যেকোনো বেলুনে ক্লিক করো 🎈🌸'}
            </div>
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

          {popCount >= TARGET_POPS && (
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
