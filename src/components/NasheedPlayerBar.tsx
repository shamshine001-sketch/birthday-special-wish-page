import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { GripVertical, Moon, Pause, Play, SkipBack, SkipForward } from 'lucide-react';
import { Lang } from '../data/birthdayContent';
import { NASHEED_PLAYLIST } from '../utils/soundEngine';

interface NasheedPlayerBarProps {
  lang: Lang;
  isPlaying: boolean;
  trackIndex: number;
  onTogglePlay: () => void;
  onPrevTrack: () => void;
  onNextTrack: () => void;
}

interface Position {
  x: number;
  y: number;
}

const VIEWPORT_PADDING = 8;

const clampToViewport = (
  x: number,
  y: number,
  width: number,
  height: number
): Position => {
  const maxX = Math.max(VIEWPORT_PADDING, window.innerWidth - width - VIEWPORT_PADDING);
  const maxY = Math.max(VIEWPORT_PADDING, window.innerHeight - height - VIEWPORT_PADDING);
  return {
    x: Math.min(Math.max(VIEWPORT_PADDING, x), maxX),
    y: Math.min(Math.max(VIEWPORT_PADDING, y), maxY),
  };
};

export const NasheedPlayerBar: React.FC<NasheedPlayerBarProps> = ({
  lang,
  isPlaying,
  trackIndex,
  onTogglePlay,
  onPrevTrack,
  onNextTrack,
}) => {
  const track = NASHEED_PLAYLIST[trackIndex] || NASHEED_PLAYLIST[0];
  const barRef = useRef<HTMLElement | null>(null);
  const [position, setPosition] = useState<Position | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const dragRef = useRef<{
    active: boolean;
    pointerId: number;
    startClientX: number;
    startClientY: number;
    originX: number;
    originY: number;
    width: number;
    height: number;
  } | null>(null);

  // Measure initial top-right position cleanly before paint so layout never jumps
  useLayoutEffect(() => {
    const el = barRef.current;
    if (!el || position !== null) return;
    const rect = el.getBoundingClientRect();
    setPosition(clampToViewport(rect.left, rect.top, rect.width, rect.height));
  }, [position]);

  // Keep player safely inside screen bounds on viewport resize or orientation change
  useEffect(() => {
    const handleResize = () => {
      const el = barRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      setPosition((prev) => {
        if (!prev) return prev;
        return clampToViewport(prev.x, prev.y, rect.width, rect.height);
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLElement>) => {
    // Allow interactive buttons inside the bar to work normally without initiating drag
    const target = e.target as HTMLElement | null;
    if (target?.closest('button')) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    const el = barRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();

    const originX = position ? position.x : rect.left;
    const originY = position ? position.y : rect.top;

    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      originX,
      originY,
      width: rect.width,
      height: rect.height,
    };
    setIsDragging(true);
    e.preventDefault();
  }, [position]);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag || !drag.active || e.pointerId !== drag.pointerId) return;

      const dx = e.clientX - drag.startClientX;
      const dy = e.clientY - drag.startClientY;
      setPosition(
        clampToViewport(
          drag.originX + dx,
          drag.originY + dy,
          drag.width,
          drag.height
        )
      );
    };

    const handlePointerUp = (e: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag || e.pointerId !== drag.pointerId) return;
      dragRef.current = null;
      setIsDragging(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, []);

  return (
    <aside
      ref={barRef}
      onPointerDown={handlePointerDown}
      aria-label={lang === 'en' ? 'Draggable Islamic Nasheed Player' : 'ড্র্যাগযোগ্য ইসলামিক নাশিদ প্লেয়ার'}
      title={lang === 'en' ? 'Drag anywhere to move player' : 'যে কোনো জায়গায় সরাতে টেনে নিন'}
      style={
        position
          ? {
              transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
            }
          : undefined
      }
      className={`fixed z-40 flex touch-none select-none items-center gap-1.5 rounded-2xl border bg-[#0b1826]/92 px-2 py-1.5 text-white backdrop-blur-xl md:gap-2 md:px-2.5 ${
        position ? 'top-0 left-0' : 'top-2 right-2.5 sm:top-2.5 sm:right-4'
      } ${
        isDragging
          ? 'cursor-grabbing border-amber-300/65 shadow-[0_18px_40px_-6px_rgba(0,0,0,0.85)] ring-1 ring-amber-300/35'
          : 'cursor-grab border-amber-200/35 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75)] transition-[border-color,box-shadow] duration-200'
      }`}
    >
      <span
        aria-hidden="true"
        className="flex h-6 w-3.5 shrink-0 items-center justify-center text-amber-200/50"
      >
        <GripVertical className="h-3.5 w-3.5" />
      </span>

      <div
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-300/15 text-amber-200"
        title={`${track.title[lang]} (${trackIndex + 1}/${NASHEED_PLAYLIST.length})`}
      >
        <Moon
          className={`h-3.5 w-3.5 ${
            isPlaying ? 'animate-pulse-soft fill-amber-200/45' : ''
          }`}
        />
      </div>

      {/* Track Title & Index (Visible on Tablet/Desktop) */}
      <div className="hidden min-w-0 max-w-[116px] pr-0.5 md:block">
        <p className="truncate text-[11px] font-semibold leading-tight text-amber-100">
          {track.title[lang]}
        </p>
        <p className="truncate tabular-nums text-[10px] leading-tight text-emerald-100/70">
          {track.subtitle[lang]} · {trackIndex + 1}/{NASHEED_PLAYLIST.length}
        </p>
      </div>

      <div className="flex items-center gap-1 shrink-0">
        <button
          type="button"
          onClick={onPrevTrack}
          aria-label={lang === 'en' ? 'Previous nasheed' : 'আগের নাশিদ'}
          title={lang === 'en' ? 'Previous nasheed' : 'আগের নাশিদ'}
          className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-amber-100 transition-colors hover:bg-white/15"
        >
          <SkipBack className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={
            isPlaying
              ? lang === 'en'
                ? 'Pause nasheed'
                : 'নাশিদ থামাও'
              : lang === 'en'
              ? 'Play nasheed'
              : 'নাশিদ চালাও'
          }
          title={
            isPlaying
              ? lang === 'en'
                ? 'Pause nasheed'
                : 'নাশিদ থামাও'
              : lang === 'en'
              ? 'Play nasheed'
              : 'নাশিদ চালাও'
          }
          className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-amber-300 to-rose-400 text-[#121622] shadow transition-transform hover:scale-105 active:scale-95"
        >
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5 fill-current" />
          ) : (
            <Play className="h-3.5 w-3.5 fill-current" />
          )}
        </button>

        <button
          type="button"
          onClick={onNextTrack}
          aria-label={lang === 'en' ? 'Next nasheed' : 'পরের নাশিদ'}
          title={lang === 'en' ? 'Next nasheed' : 'পরের নাশিদ'}
          className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-amber-100 transition-colors hover:bg-white/15"
        >
          <SkipForward className="h-3.5 w-3.5" />
        </button>
      </div>
    </aside>
  );
};
