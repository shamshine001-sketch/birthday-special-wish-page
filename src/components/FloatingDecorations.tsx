import React from 'react';
import { LEVEL_THEMES, LevelTheme } from '../data/levelThemes';
import { MoodVibe } from '../data/personalJourneyData';

interface FloatingDecorationsProps {
  intensity?: 'calm' | 'festive';
  theme?: LevelTheme;
  moodVibe?: MoodVibe | null;
}

export const ButterflySvg: React.FC<{ colorA?: string; colorB?: string; className?: string }> = ({
  colorA = '#f472b6',
  colorB = '#fbbf24',
  className = 'w-9 h-9',
}) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <g className="animate-wing">
      <path
        d="M31 32 C22 12, 4 10, 6 26 C8 36, 20 38, 31 34 Z"
        fill={colorA}
        fillOpacity="0.88"
      />
      <path
        d="M31 34 C20 38, 10 46, 16 54 C22 60, 29 48, 31 36 Z"
        fill={colorB}
        fillOpacity="0.82"
      />
      <path
        d="M33 32 C42 12, 60 10, 58 26 C56 36, 44 38, 33 34 Z"
        fill={colorA}
        fillOpacity="0.88"
      />
      <path
        d="M33 34 C44 38, 54 46, 48 54 C42 60, 35 48, 33 36 Z"
        fill={colorB}
        fillOpacity="0.82"
      />
    </g>
    <rect x="30.5" y="21" width="3" height="22" rx="1.5" fill="#fff7ed" />
    <path d="M31 22 C28 16, 25 14, 23 14" stroke="#fde68a" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M33 22 C36 16, 39 14, 41 14" stroke="#fde68a" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

export const LanternSvg: React.FC<{ className?: string }> = ({ className = 'w-14 h-28' }) => (
  <svg viewBox="0 0 64 130" fill="none" className={className} aria-hidden="true">
    <line x1="32" y1="0" x2="32" y2="26" stroke="#f5c76b" strokeOpacity="0.55" strokeWidth="1.5" />
    <circle cx="32" cy="29" r="3" stroke="#f5c76b" strokeWidth="1.5" />
    <path d="M22 44 L32 32 L42 44 Z" fill="#b47b2b" stroke="#f5c76b" strokeWidth="1.2" />
    <path
      d="M20 44 L44 44 L48 76 L38 96 L26 96 L16 76 Z"
      fill="url(#lanternGlow)"
      stroke="#f5c76b"
      strokeWidth="1.4"
    />
    <ellipse cx="32" cy="68" rx="7" ry="12" fill="#fef08a" fillOpacity="0.65" />
    <path d="M26 96 L38 96 L35 104 L29 104 Z" fill="#b47b2b" stroke="#f5c76b" strokeWidth="1.2" />
    <line x1="32" y1="104" x2="32" y2="118" stroke="#f5c76b" strokeOpacity="0.7" strokeWidth="1.4" />
    <defs>
      <radialGradient id="lanternGlow" cx="50%" cy="50%" r="60%">
        <stop offset="0%" stopColor="#fde68a" stopOpacity="0.85" />
        <stop offset="100%" stopColor="#d97706" stopOpacity="0.35" />
      </radialGradient>
    </defs>
  </svg>
);

export const CrescentMoonSvg: React.FC<{ className?: string }> = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path
      d="M42 12 C28 14, 18 25, 18 38 C18 50, 28 57, 42 54 C31 52, 26 44, 27 33 C28 22, 34 15, 42 12 Z"
      fill="#fde68a"
      fillOpacity="0.88"
    />
    <path
      d="M46 21 L47.6 25.4 L52 27 L47.6 28.6 L46 33 L44.4 28.6 L40 27 L44.4 25.4 Z"
      fill="#fef9c3"
    />
  </svg>
);

export const FloatingDecorations: React.FC<FloatingDecorationsProps> = ({
  intensity = 'calm',
  theme = LEVEL_THEMES[0],
  moodVibe = null,
}) => {
  const stars = [
    { top: '12%', left: '9%', size: 15, delay: '0s' },
    { top: '26%', right: '11%', size: 13, delay: '1.2s' },
    { top: '68%', left: '6%', size: 16, delay: '0.6s' },
    { top: '76%', right: '8%', size: 14, delay: '1.8s' },
    { top: '46%', left: '3%', size: 12, delay: '2.4s' },
    { top: '42%', right: '4%', size: 14, delay: '0.9s' },
  ];

  const patternId = `islamic-star-lattice-${theme.level}`;
  const activeAuroraB = moodVibe ? moodVibe.auraTint : theme.auroraB;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Subtle Islamic Geometric 8-Point Star Pattern tinted per level */}
      <svg
        className="absolute inset-0 h-full w-full transition-opacity duration-700"
        style={{ opacity: theme.latticeOpacity }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id={patternId} width="96" height="96" patternUnits="userSpaceOnUse">
            <g stroke={theme.latticeStroke} strokeWidth="0.9" fill="none">
              <rect x="24" y="24" width="48" height="48" />
              <rect x="24" y="24" width="48" height="48" transform="rotate(45 48 48)" />
              <circle cx="48" cy="48" r="10" />
              <path d="M0 48 L24 48 M72 48 L96 48 M48 0 L48 24 M48 72 L48 96" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>

      {/* Dynamic Per-Level Aurora Orbs + Mood Atmosphere Adaptation */}
      <div
        className="animate-aurora absolute -top-36 -left-24 h-[34rem] w-[34rem] rounded-full blur-[115px] transition-all duration-700"
        style={{ background: `radial-gradient(circle, ${theme.auroraA}, transparent 70%)` }}
      />
      <div
        className="animate-aurora absolute top-1/4 -right-24 h-[36rem] w-[36rem] rounded-full blur-[120px] transition-all duration-700"
        style={{
          background: `radial-gradient(circle, ${activeAuroraB}, transparent 70%)`,
          animationDelay: '4s',
        }}
      />
      <div
        className="animate-aurora absolute -bottom-28 left-1/3 h-[30rem] w-[30rem] rounded-full blur-[110px] transition-all duration-700"
        style={{
          background: `radial-gradient(circle, ${theme.auroraC}, transparent 70%)`,
          animationDelay: '7s',
        }}
      />

      {/* Hanging Warm Islamic Lanterns (Fanoos) */}
      {theme.showLanterns && (
        <>
          <div className="animate-lantern absolute top-12 left-4 hidden opacity-70 md:block">
            <div className="absolute top-12 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-amber-300/20 blur-2xl" />
            <LanternSvg className="relative h-28 w-14" />
          </div>
          <div
            className="animate-lantern absolute top-12 right-5 hidden opacity-75 md:block"
            style={{ animationDelay: '1.8s' }}
          >
            <div className="absolute top-12 left-1/2 h-28 w-28 -translate-x-1/2 rounded-full bg-amber-300/20 blur-2xl" />
            <LanternSvg className="relative h-32 w-16" />
          </div>
        </>
      )}

      {/* Delicate Crescent Moon */}
      {theme.showMoon && (
        <div className="animate-float-slow absolute top-20 right-24 hidden opacity-65 lg:block">
          <CrescentMoonSvg className="h-14 w-14 drop-shadow-[0_0_18px_rgba(253,230,138,0.45)]" />
        </div>
      )}

      {/* Twinkling Stars */}
      {stars.map((s, idx) => (
        <div
          key={idx}
          className="animate-pulse-soft absolute"
          style={{
            top: s.top,
            left: s.left,
            right: s.right,
            animationDelay: s.delay,
            color: theme.accentLabel,
            opacity: 0.65,
          }}
        >
          <svg width={s.size} height={s.size} viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
          </svg>
        </div>
      ))}

      {/* Subtle Mood-Matched Ambient Details for Each Page */}
      {theme.ambientMotif[0] && (
        <div
          className="animate-float-slow absolute top-[18%] left-[7%] hidden text-xl opacity-45 sm:block"
          style={{ animationDelay: '0.3s' }}
        >
          {theme.ambientMotif[0]}
        </div>
      )}
      {theme.ambientMotif[1] && (
        <div
          className="animate-float-sway absolute top-[54%] right-[6%] hidden text-xl opacity-45 sm:block"
          style={{ animationDelay: '1.4s' }}
        >
          {theme.ambientMotif[1]}
        </div>
      )}
      {theme.ambientMotif[2] && (
        <div
          className="animate-float-slow absolute bottom-[16%] left-[9%] hidden text-xl opacity-40 md:block"
          style={{ animationDelay: '2.6s' }}
        >
          {theme.ambientMotif[2]}
        </div>
      )}

      {/* Gentle Edge Butterflies */}
      <div className="animate-float-sway absolute top-[26%] left-[4%] hidden opacity-50 sm:block">
        <ButterflySvg colorA="#f4a2b8" colorB="#f5c76b" className="h-8 w-8" />
      </div>
      <div
        className="animate-float-sway absolute bottom-[18%] right-[5%] hidden opacity-50 sm:block"
        style={{ animationDelay: '2.2s' }}
      >
        <ButterflySvg colorA="#5eead4" colorB="#f9a8d4" className="h-9 w-9" />
      </div>

      {intensity === 'festive' && (
        <>
          <div
            className="animate-float-slow absolute top-[15%] right-[16%] text-2xl opacity-65"
            style={{ animationDelay: '0.4s' }}
          >
            {theme.ambientMotif[0] || '✨'}
          </div>
          <div
            className="animate-float-slow absolute bottom-[22%] left-[12%] text-2xl opacity-60"
            style={{ animationDelay: '1.5s' }}
          >
            {theme.ambientMotif[2] || '🌙'}
          </div>
          <div
            className="animate-float-sway absolute top-[55%] right-[12%] opacity-65"
            style={{ animationDelay: '1.1s' }}
          >
            <ButterflySvg colorA="#5eead4" colorB="#f5c76b" className="h-8 w-8" />
          </div>
        </>
      )}
    </div>
  );
};
