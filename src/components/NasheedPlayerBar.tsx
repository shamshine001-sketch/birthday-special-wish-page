import React from 'react';
import { Moon, Pause, Play, SkipBack, SkipForward } from 'lucide-react';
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

export const NasheedPlayerBar: React.FC<NasheedPlayerBarProps> = ({
  lang,
  isPlaying,
  trackIndex,
  onTogglePlay,
  onPrevTrack,
  onNextTrack,
}) => {
  const track = NASHEED_PLAYLIST[trackIndex] || NASHEED_PLAYLIST[0];

  return (
    <aside
      aria-label={lang === 'en' ? 'Islamic Nasheed Player' : 'ইসলামিক নাশিদ প্লেয়ার'}
      className="fixed top-2 right-2.5 z-40 flex items-center gap-1.5 rounded-2xl border border-amber-200/35 bg-[#0b1826]/92 px-2 py-1.5 text-white shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:top-2.5 sm:right-4 md:gap-2 md:px-2.5"
    >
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
