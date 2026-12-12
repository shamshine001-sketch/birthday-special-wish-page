import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  GripVertical,
  Moon,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Lang } from '../data/birthdayContent';
import { NASHEED_PLAYLIST } from '../utils/soundEngine';

interface NasheedPlayerBarProps {
  lang: Lang;
  isPlaying: boolean;
  trackIndex: number;
  volume: number;
  onVolumeChange: (volume: number) => void;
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
  volume,
  onVolumeChange,
  onTogglePlay,
  onPrevTrack,
  onNextTrack,
}) => {
  const track = NASHEED_PLAYLIST[trackIndex] || NASHEED_PLAYLIST[0];
  const barRef = useRef<HTMLElement | null>(null);
  const [position, setPosition] = useState<Position | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [showVolumeDrawer, setShowVolumeDrawer] = useState(false);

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

  // Keep player safely inside screen bounds on viewport resize or drawer toggle
  useEffect(() => {
    const clampNow = () => {
      const el = barRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      setPosition((prev) => {
        if (!prev) return prev;
        return clampToViewport(prev.x, prev.y, rect.width, rect.height);
      });
    };
    clampNow();
    window.addEventListener('resize', clampNow);
    return () => window.removeEventListener('resize', clampNow);
  }, [showVolumeDrawer]);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('button, input')) return;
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
    },
    [position]
  );

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag || !drag.active || e.pointerId !== drag.pointerId) return;

      const dx = e.clientX - drag.startClientX;
      const dy = e.clientY - drag.startClientY;
      setPosition(
        clampToViewport(drag.originX + dx, drag.originY + dy, drag.width, drag.height)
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

  const volumePercent = Math.round(volume * 100);

  return (
    <aside
      ref={barRef}
      onPointerDown={handlePointerDown}
      aria-label={
        lang === 'en' ? 'Draggable Islamic Nasheed Player' : 'ড্র্যাগযোগ্য ইসলামিক নাশিদ প্লেয়ার'
      }
      title={lang === 'en' ? 'Drag anywhere to move player' : 'যে কোনো জায়গায় সরাতে টেনে নিন'}
      style={
        position
          ? {
              transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
            }
          : undefined
      }
      className={`fixed z-40 flex max-w-[calc(100vw-16px)] touch-none select-none flex-col gap-1.5 rounded-2xl border bg-[#0c1428]/92 px-2 py-1.5 text-white backdrop-blur-xl transition-[border-color,box-shadow] duration-200 ${
        position ? 'top-0 left-0' : 'top-2 right-2 sm:top-2.5 sm:right-4'
      } ${
        isDragging
          ? 'cursor-grabbing border-pink-300/70 shadow-[0_18px_40px_-6px_rgba(0,0,0,0.85)] ring-1 ring-pink-300/35'
          : 'cursor-grab border-pink-200/30 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75)]'
      }`}
    >
      <div className="flex items-center gap-1 lg:gap-2">
        <span
          aria-hidden="true"
          className="flex h-6 w-3 shrink-0 items-center justify-center text-pink-200/55"
        >
          <GripVertical className="h-3.5 w-3.5" />
        </span>

        <div
          className="relative hidden h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-pink-400/20 via-purple-400/20 to-amber-300/20 text-amber-200 sm:flex"
          title={`${track.title[lang]} (${trackIndex + 1}/${NASHEED_PLAYLIST.length})`}
        >
          <Moon
            className={`h-3.5 w-3.5 ${
              isPlaying ? 'animate-pulse-soft fill-amber-200/45' : ''
            }`}
          />
          {isPlaying && (
            <span
              aria-hidden="true"
              className="absolute right-1 bottom-1 flex items-end gap-[1.5px]"
            >
              <span className="h-2 w-[2px] animate-pulse rounded-full bg-amber-300" />
              <span
                className="h-1.5 w-[2px] animate-pulse rounded-full bg-pink-300"
                style={{ animationDelay: '0.2s' }}
              />
            </span>
          )}
        </div>

        {/* Track Title & Index (Visible on Desktop lg+) */}
        <div className="hidden min-w-0 max-w-[116px] pr-0.5 lg:block">
          <p className="truncate text-[11px] font-semibold leading-tight text-amber-100">
            {track.title[lang]}
          </p>
          <p className="truncate tabular-nums text-[10px] leading-tight text-purple-200/75">
            {trackIndex + 1}/{NASHEED_PLAYLIST.length} · {track.subtitle[lang]}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1">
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
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-pink-400 via-purple-400 to-amber-300 text-[#121622] shadow transition-transform hover:scale-105 active:scale-95"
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

          <button
            type="button"
            onClick={() => setShowVolumeDrawer((prev) => !prev)}
            aria-expanded={showVolumeDrawer}
            aria-label={lang === 'en' ? 'Volume control' : 'ভলিউম নিয়ন্ত্রণ'}
            title={lang === 'en' ? `Volume: ${volumePercent}%` : `ভলিউম: ${volumePercent}%`}
            className={`flex h-8 w-8 items-center justify-center rounded-xl border transition-colors ${
              showVolumeDrawer
                ? 'border-pink-300/50 bg-pink-400/20 text-pink-100'
                : 'border-white/10 bg-white/5 text-amber-100 hover:bg-white/15'
            }`}
          >
            {volume === 0 ? (
              <VolumeX className="h-3.5 w-3.5 text-rose-300" />
            ) : (
              <SlidersHorizontal className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Expandable Master Volume Slider */}
      {showVolumeDrawer && (
        <div className="flex items-center gap-2 border-t border-white/10 px-1 pt-1.5 pb-0.5">
          <button
            type="button"
            onClick={() => onVolumeChange(volume === 0 ? 0.75 : 0)}
            aria-label={volume === 0 ? 'Unmute audio' : 'Mute audio'}
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-pink-200 hover:bg-white/10"
          >
            {volume === 0 ? (
              <VolumeX className="h-3.5 w-3.5 text-rose-300" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-amber-200" />
            )}
          </button>

          <input
            type="range"
            min={0}
            max={100}
            value={volumePercent}
            aria-label={lang === 'en' ? 'Master volume' : 'ভলিউম'}
            onChange={(e) => onVolumeChange(Number(e.target.value) / 100)}
            className="h-1.5 w-full min-w-[110px] cursor-pointer appearance-none rounded-full bg-white/15 accent-pink-300"
          />

          <span className="w-8 shrink-0 text-right tabular-nums text-[10px] font-medium text-amber-100/85">
            {volumePercent}%
          </span>
        </div>
      )}
    </aside>
  );
};
