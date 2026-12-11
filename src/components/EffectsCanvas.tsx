import { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';

export interface EffectsCanvasHandle {
  burstConfetti: (x?: number, y?: number, count?: number) => void;
  burstPetalsAndConfetti: (x?: number, y?: number) => void;
  launchFirework: (x?: number, y?: number) => void;
  launchShow: (count?: number) => void;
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
  kind: 'confetti' | 'petal' | 'spark' | 'ambient';
  rotation: number;
  vRot: number;
}

const PALETTE = [
  '#fb7185', // rose
  '#f4a2b8', // soft blush
  '#f5c76b', // lantern gold
  '#fde68a', // starlight cream
  '#5eead4', // gentle teal
  '#38bdf8', // sky
  '#fdf8f2', // ivory
];

const PETAL_PALETTE = ['#fb7185', '#f472b6', '#fda4af', '#fef3c7', '#f9a8d4'];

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
    const x = tx ?? w * (0.18 + Math.random() * 0.64);
    const y = ty ?? h * (0.16 + Math.random() * 0.36);
    const baseColor = PALETTE[Math.floor(Math.random() * (PALETTE.length - 1))];
    const count = 56;

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.15;
      const speed = 1.8 + Math.random() * 6.2;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 2.2 + Math.random() * 2.5,
        color: i % 4 === 0 ? '#ffffff' : baseColor,
        alpha: 1,
        decay: 0.012 + Math.random() * 0.012,
        gravity: 0.06,
        kind: 'spark',
        rotation: 0,
        vRot: 0,
      });
    }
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
    launchShow: (count = 7) => {
      for (let i = 0; i < count; i++) {
        const t = window.setTimeout(() => {
          spawnFirework();
          if (i % 2 === 0) {
            spawnConfetti(window.innerWidth * (0.25 + Math.random() * 0.5), window.innerHeight * 0.3, 30);
          }
        }, i * 340);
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
    }

    const handlePointerDown = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      spawnSparkles(e.clientX, e.clientY, 10);
    };
    window.addEventListener('pointerdown', handlePointerDown);

    let rafId = 0;
    const loop = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const list = particlesRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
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
        p.vx *= 0.985;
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
