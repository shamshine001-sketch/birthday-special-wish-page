import { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';

export interface EffectsCanvasHandle {
  burstConfetti: (x?: number, y?: number, count?: number) => void;
  burstPetalsAndConfetti: (x?: number, y?: number) => void;
  launchFirework: (x?: number, y?: number) => void;
  launchShow: (count?: number) => void;
  launchSkyAccent: (x?: number, y?: number) => void;
  sparkleAt: (x: number, y: number, count?: number) => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
  gravity: number;
  kind: 'confetti' | 'petal' | 'spark' | 'ambient' | 'lantern' | 'ember';
  rotation: number;
  vRot: number;
  swayPhase?: number;
  swaySpeed?: number;
  maxAlpha?: number;
}

const PALETTE = [
  '#fb7185', // pastel rose
  '#f472b6', // pink blossom
  '#c084fc', // lavender purple
  '#f5c76b', // lantern gold
  '#fde68a', // starlight cream
  '#93c5fd', // pastel sky blue
  '#5eead4', // gentle teal
  '#fdf8f2', // ivory
];

const PETAL_PALETTE = ['#fb7185', '#f472b6', '#fda4af', '#fef3c7', '#f9a8d4'];

const LANTERN_COLORS = [
  '#fbbf24', // warm gold
  '#f59e0b', // amber glow
  '#fb7185', // festive rose gold
  '#fdba74', // soft apricot
];

interface EffectsCanvasProps {
  palette?: string[];
}

export const EffectsCanvas = forwardRef<EffectsCanvasHandle, EffectsCanvasProps>(
  ({ palette }, ref) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const timersRef = useRef<number[]>([]);
  const paletteRef = useRef<string[]>(palette && palette.length > 0 ? palette : PALETTE);

  useEffect(() => {
    const active = palette && palette.length > 0 ? palette : PALETTE;
    paletteRef.current = active;
    particlesRef.current.forEach((p, idx) => {
      if (p.kind === 'ambient') {
        p.color = active[idx % active.length];
      }
    });
  }, [palette]);

  const spawnConfetti = (cx?: number, cy?: number, count = 48) => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const originX = cx ?? w * 0.5;
    const originY = cy ?? h * 0.35;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.5 + Math.random() * 8.5;
      particlesRef.current.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.2,
        size: 5 + Math.random() * 6,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        alpha: 1,
        decay: 0.008 + Math.random() * 0.008,
        gravity: 0.14,
        kind: 'confetti',
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
      });
    }
  };

  const spawnPetalsAndConfetti = (cx?: number, cy?: number) => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const originX = cx ?? w * 0.5;
    const originY = cy ?? h * 0.45;

    // Flower petals
    for (let i = 0; i < 28; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.0 + Math.random() * 6.5;
      particlesRef.current.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.6,
        size: 6 + Math.random() * 6,
        color: PETAL_PALETTE[Math.floor(Math.random() * PETAL_PALETTE.length)],
        alpha: 1,
        decay: 0.007 + Math.random() * 0.006,
        gravity: 0.08,
        kind: 'petal',
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.18,
      });
    }

    // Confetti sparkle mix
    spawnConfetti(originX, originY, 26);
  };

  const spawnFirework = (tx?: number, ty?: number) => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const x = tx ?? w * (0.16 + Math.random() * 0.68);
    const y = ty ?? h * (0.15 + Math.random() * 0.36);
    const baseColor = PALETTE[Math.floor(Math.random() * (PALETTE.length - 1))];
    const accentColor = PALETTE[Math.floor(Math.random() * (PALETTE.length - 1))];
    const outerCount = 68;
    const innerCount = 26;

    for (let i = 0; i < outerCount; i++) {
      const angle = (Math.PI * 2 * i) / outerCount + (Math.random() - 0.5) * 0.14;
      const speed = 2.4 + Math.random() * 6.8;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 2.3 + Math.random() * 2.6,
        color: i % 5 === 0 ? '#ffffff' : i % 2 === 0 ? baseColor : accentColor,
        alpha: 1,
        decay: 0.011 + Math.random() * 0.01,
        gravity: 0.055,
        kind: 'spark',
        rotation: 0,
        vRot: 0,
      });
    }

    // Inner glowing willow ring
    for (let i = 0; i < innerCount; i++) {
      const angle = (Math.PI * 2 * i) / innerCount;
      const speed = 1.1 + Math.random() * 2.1;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 1.8 + Math.random() * 1.4,
        color: '#fef3c7',
        alpha: 0.95,
        decay: 0.014 + Math.random() * 0.008,
        gravity: 0.04,
        kind: 'ember',
        rotation: 0,
        vRot: 0,
      });
    }
  };

  // Subtle traditional chrysanthemum firework burst positioned cleanly in sky margins
  const spawnSkyAccentFirework = (tx?: number, ty?: number) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const sideLeft = Math.random() < 0.5;
    const x =
      tx ??
      (sideLeft ? w * (0.1 + Math.random() * 0.18) : w * (0.72 + Math.random() * 0.18));
    const y = ty ?? h * (0.14 + Math.random() * 0.15);
    const activeColors = paletteRef.current.length > 0 ? paletteRef.current : PALETTE;
    const ringColor = activeColors[Math.floor(Math.random() * activeColors.length)];
    const outerCount = 26;
    const innerCount = 14;

    for (let i = 0; i < outerCount; i++) {
      const angle = (Math.PI * 2 * i) / outerCount + (Math.random() - 0.5) * 0.12;
      const speed = 1.6 + Math.random() * 2.4;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 1.6 + Math.random() * 1.4,
        color: i % 3 === 0 ? '#fde68a' : ringColor,
        alpha: 0.58,
        decay: 0.01 + Math.random() * 0.007,
        gravity: 0.032,
        kind: 'ember',
        rotation: 0,
        vRot: 0,
      });
    }

    for (let i = 0; i < innerCount; i++) {
      const angle = (Math.PI * 2 * i) / innerCount;
      const speed = 0.8 + Math.random() * 1.1;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 1.3 + Math.random() * 1.1,
        color: '#fef3c7',
        alpha: 0.52,
        decay: 0.013 + Math.random() * 0.006,
        gravity: 0.024,
        kind: 'ember',
        rotation: 0,
        vRot: 0,
      });
    }
  };

  const spawnCelebrationLantern = (startY?: number) => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    // Prefer gentle outer lanes on wider screens so the center stage stays ultra-crisp
    const useLeftLane = Math.random() < 0.5;
    const laneX =
      w >= 768
        ? useLeftLane
          ? w * (0.04 + Math.random() * 0.22)
          : w * (0.74 + Math.random() * 0.22)
        : w * (0.08 + Math.random() * 0.84);

    particlesRef.current.push({
      x: laneX,
      y: startY ?? h + 30 + Math.random() * 60,
      vx: 0,
      vy: -(0.26 + Math.random() * 0.22),
      size: 10 + Math.random() * 7,
      color: LANTERN_COLORS[Math.floor(Math.random() * LANTERN_COLORS.length)],
      alpha: 0.22 + Math.random() * 0.1,
      maxAlpha: 0.22 + Math.random() * 0.1,
      decay: 0,
      gravity: 0,
      kind: 'lantern',
      rotation: (Math.random() - 0.5) * 0.08,
      vRot: 0,
      swayPhase: Math.random() * Math.PI * 2,
      swaySpeed: 0.012 + Math.random() * 0.01,
    });
  };

  const spawnSparkles = (x: number, y: number, count = 14) => {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.8 + Math.random() * 3.4;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.6,
        size: 1.8 + Math.random() * 2.4,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        alpha: 1,
        decay: 0.022 + Math.random() * 0.015,
        gravity: 0.03,
        kind: 'spark',
        rotation: 0,
        vRot: 0,
      });
    }
  };

  useImperativeHandle(ref, () => ({
    burstConfetti: (x, y, count) => spawnConfetti(x, y, count),
    burstPetalsAndConfetti: (x, y) => spawnPetalsAndConfetti(x, y),
    launchFirework: (x, y) => spawnFirework(x, y),
    launchSkyAccent: (x, y) => spawnSkyAccentFirework(x, y),
    launchShow: (count = 8) => {
      for (let i = 0; i < count; i++) {
        const t = window.setTimeout(() => {
          spawnFirework();
          if (i % 2 === 0) {
            spawnConfetti(window.innerWidth * (0.2 + Math.random() * 0.6), window.innerHeight * 0.28, 36);
          }
          if (i % 3 === 0) {
            spawnPetalsAndConfetti(window.innerWidth * (0.25 + Math.random() * 0.5), window.innerHeight * 0.36);
            spawnSkyAccentFirework();
          }
        }, i * 310);
        timersRef.current.push(t);
      }
    },
    sparkleAt: (x, y, count) => spawnSparkles(x, y, count),
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    if (!prefersReducedMotion) {
      for (let i = 0; i < 34; i++) {
        particlesRef.current.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          vx: (Math.random() - 0.5) * 0.35,
          vy: -0.15 - Math.random() * 0.35,
          size: 1 + Math.random() * 2,
          color: i % 2 === 0 ? '#f5c76b' : '#f9a8d4',
          alpha: 0.25 + Math.random() * 0.45,
          decay: 0,
          gravity: 0,
          kind: 'ambient',
          rotation: 0,
          vRot: 0,
        });
      }

      // Gentle glowing sky lanterns drifting upward in background
      const lanternCount = window.innerWidth < 640 ? 4 : 6;
      for (let i = 0; i < lanternCount; i++) {
        spawnCelebrationLantern(window.innerHeight * (0.15 + Math.random() * 0.85));
      }
    }

    // Subtle periodic sky-band firework accent so celebrations shimmer softly in the background
    const ambientFireworkTimer = !prefersReducedMotion
      ? window.setInterval(() => {
          if (!document.hidden) {
            spawnSkyAccentFirework();
          }
        }, 11000)
      : null;

    const handlePointerDown = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      spawnSparkles(e.clientX, e.clientY, 10);
    };
    window.addEventListener('pointerdown', handlePointerDown);

    const drawLantern = (p: Particle) => {
      const width = p.size;
      const height = p.size * 1.38;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);

      // Soft radial aura around lantern
      const halo = ctx.createRadialGradient(0, 0, width * 0.1, 0, 0, width * 2.2);
      halo.addColorStop(0, p.color);
      halo.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.globalAlpha = p.alpha * 0.48;
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 0, width * 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Tapered paper lantern silhouette
      ctx.globalAlpha = p.alpha;
      const bodyGrad = ctx.createLinearGradient(0, -height * 0.5, 0, height * 0.5);
      bodyGrad.addColorStop(0, '#fef3c7');
      bodyGrad.addColorStop(0.55, p.color);
      bodyGrad.addColorStop(1, '#ea580c');

      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.moveTo(-width * 0.42, -height * 0.46);
      ctx.quadraticCurveTo(0, -height * 0.62, width * 0.42, -height * 0.46);
      ctx.lineTo(width * 0.3, height * 0.44);
      ctx.lineTo(-width * 0.3, height * 0.44);
      ctx.closePath();
      ctx.fill();

      // Delicate golden rim & inner flame glow
      ctx.globalAlpha = Math.min(0.55, p.alpha * 1.45);
      ctx.fillStyle = '#fffbeb';
      ctx.beginPath();
      ctx.arc(0, height * 0.34, Math.max(1.5, width * 0.14), 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    let rafId = 0;
    const loop = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const list = particlesRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];

        if (p.kind === 'lantern') {
          p.swayPhase = (p.swayPhase ?? 0) + (p.swaySpeed ?? 0.015);
          p.x += Math.sin(p.swayPhase) * 0.24;
          p.y += p.vy;
          p.rotation = Math.sin(p.swayPhase * 0.7) * 0.05;

          if (p.y < -60) {
            p.y = h + 50;
            const useLeft = Math.random() < 0.5;
            p.x =
              w >= 768
                ? useLeft
                  ? w * (0.04 + Math.random() * 0.22)
                  : w * (0.74 + Math.random() * 0.22)
                : w * (0.08 + Math.random() * 0.84);
          }

          drawLantern(p);
          continue;
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.kind === 'ambient') {
          if (p.y < -10) {
            p.y = h + 10;
            p.x = Math.random() * w;
          }
          if (p.x < -10) p.x = w + 10;
          if (p.x > w + 10) p.x = -10;

          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
          continue;
        }

        p.vy += p.gravity;
        p.vx *= p.kind === 'ember' ? 0.968 : 0.985;
        if (p.kind === 'ember') {
          p.vy *= 0.982;
        }
        p.alpha -= p.decay;
        p.rotation += p.vRot;

        if (p.alpha <= 0.01) {
          list.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        if (p.kind === 'confetti') {
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size * 0.5, -p.size * 0.3, p.size, p.size * 0.6);
        } else if (p.kind === 'petal') {
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 0.72, p.size * 0.38, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'ember') {
          ctx.fillStyle = p.color;
          ctx.shadowBlur = 7;
          ctx.shadowColor = p.color;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = p.color;
          ctx.shadowBlur = 10;
          ctx.shadowColor = p.color;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      if (ambientFireworkTimer !== null) clearInterval(ambientFireworkTimer);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', handlePointerDown);
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full"
    />
  );
});

EffectsCanvas.displayName = 'EffectsCanvas';
