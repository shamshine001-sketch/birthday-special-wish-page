import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  Maximize2,
  Pause,
  Play,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { Lang, PERMANENT_HERO_PHOTO_URL, UI_TEXT } from '../data/birthdayContent';
import { CLOSING_EMBLEM_PHOTOS } from '../data/closingEmblemsData';
import { soundEngine } from '../utils/soundEngine';

interface GalleryPhoto {
  id: string;
  src: string;
  caption: string;
  isUploaded: boolean;
}

interface PhotoGalleryProps {
  lang: Lang;
  compact?: boolean;
}

const GALLERY_STORAGE_KEY = 'mitali_uploaded_gallery_v2';

const DEFAULT_GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'builtin_hero',
    src: PERMANENT_HERO_PHOTO_URL,
    caption: 'Sweet 16 Portrait · Mitali',
    isUploaded: false,
  },
  {
    id: 'builtin_family',
    src: CLOSING_EMBLEM_PHOTOS.family,
    caption: 'Warm Family Hearth',
    isUploaded: false,
  },
  {
    id: 'builtin_friendship',
    src: CLOSING_EMBLEM_PHOTOS.friendship,
    caption: 'Close Bond & Care',
    isUploaded: false,
  },
  {
    id: 'builtin_lifestyle',
    src: CLOSING_EMBLEM_PHOTOS.lifestyle,
    caption: 'Calm Floral Mornings',
    isUploaded: false,
  },
  {
    id: 'builtin_future',
    src: CLOSING_EMBLEM_PHOTOS.future,
    caption: 'Starry Bright Future',
    isUploaded: false,
  },
  {
    id: 'builtin_happiness',
    src: CLOSING_EMBLEM_PHOTOS.happiness,
    caption: 'Happy 16th Celebration',
    isUploaded: false,
  },
];

function loadUploadedPhotos(): GalleryPhoto[] {
  try {
    const raw = window.localStorage.getItem(GALLERY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is GalleryPhoto =>
        item &&
        typeof item.id === 'string' &&
        typeof item.src === 'string' &&
        typeof item.caption === 'string'
    );
  } catch {
    return [];
  }
}

function saveUploadedPhotos(items: GalleryPhoto[]): boolean {
  try {
    window.localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(items));
    return true;
  } catch {
    return false;
  }
}

function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image'));
      img.onload = () => {
        const maxSide = 1200;
        let { width, height } = img;
        if (width > maxSide || height > maxSide) {
          const ratio = Math.min(maxSide / width, maxSide / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.84));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export const PhotoGallery: React.FC<PhotoGalleryProps> = ({ lang, compact = false }) => {
  const [uploadedPhotos, setUploadedPhotos] = useState<GalleryPhoto[]>(() =>
    loadUploadedPhotos()
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const photos = [...uploadedPhotos, ...DEFAULT_GALLERY_PHOTOS];
  const safeIndex = Math.min(activeIndex, Math.max(0, photos.length - 1));
  const activePhoto = photos[safeIndex];

  const handlePrev = useCallback(() => {
    soundEngine.playTap();
    setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
  }, [photos.length]);

  const handleNext = useCallback(() => {
    soundEngine.playTap();
    setActiveIndex((prev) => (prev + 1) % photos.length);
  }, [photos.length]);

  // Automatic slideshow
  useEffect(() => {
    if (!autoPlay || photos.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % photos.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [autoPlay, photos.length]);

  // Preload adjacent photos for instant, glitch-free transitions
  useEffect(() => {
    if (photos.length <= 1) return;
    const nextPhoto = photos[(safeIndex + 1) % photos.length];
    const prevPhoto = photos[(safeIndex - 1 + photos.length) % photos.length];
    [nextPhoto, prevPhoto].forEach((item) => {
      if (!item || item.src.startsWith('data:')) return;
      const img = new Image();
      img.referrerPolicy = 'no-referrer';
      img.src = item.src;
    });
  }, [photos, safeIndex]);

  // Keyboard navigation in fullscreen mode
  useEffect(() => {
    if (!fullscreenOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFullscreenOpen(false);
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fullscreenOpen, handlePrev, handleNext]);

  const handleUploadFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []).filter((f) =>
      f.type.startsWith('image/')
    );
    e.target.value = '';
    if (files.length === 0) return;

    setStatusMessage(
      lang === 'en' ? 'Adding photos to gallery…' : 'গ্যালারিতে ছবি যোগ হচ্ছে…'
    );

    try {
      const processed: GalleryPhoto[] = [];
      for (const file of files.slice(0, 8)) {
        const src = await compressImageToDataUrl(file);
        const cleanName = file.name.replace(/\.[^.]+$/, '').slice(0, 36) || 'Memory';
        processed.push({
          id: `upload_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          src,
          caption: cleanName,
          isUploaded: true,
        });
      }

      const nextUploaded = [...processed, ...uploadedPhotos];
      const saved = saveUploadedPhotos(nextUploaded);
      setUploadedPhotos(nextUploaded);
      setActiveIndex(0);
      soundEngine.playChime();
      setStatusMessage(
        saved
          ? lang === 'en'
            ? `${processed.length} photo(s) added with full aspect ratio!`
            : `${processed.length}টি ছবি গ্যালারিতে যোগ হয়েছে!`
          : lang === 'en'
          ? 'Photos added for this session (browser storage is full).'
          : 'এই সেশনের জন্য ছবি যোগ হয়েছে।'
      );
    } catch {
      setStatusMessage(
        lang === 'en'
          ? 'Could not read one of the selected images.'
          : 'নির্বাচিত ছবিটি পড়া যায়নি।'
      );
    }
  };

  const handleRemoveUploaded = (id: string) => {
    soundEngine.playPop();
    const next = uploadedPhotos.filter((item) => item.id !== id);
    setUploadedPhotos(next);
    saveUploadedPhotos(next);
    setActiveIndex(0);
    setStatusMessage(null);
  };

  return (
    <div className="glass-panel rounded-3xl border border-pink-200/30 p-5 sm:p-7">
      {/* Header Row */}
      <div className="mb-5 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-pink-200">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            <span>
              {lang === 'en' ? 'Keepsake Photo Gallery' : 'স্মৃতির ফটো গ্যালারি'}
            </span>
          </p>
          <h3 className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
            {lang === 'en' ? 'Mitali’s Framed Moments' : 'মিতালির প্রিয় মুহূর্তগুলো'}
          </h3>
          <p className="mt-0.5 text-xs text-rose-100/75 sm:text-sm">
            {lang === 'en'
              ? 'Upload multiple photos anytime — tap any photo to view fullscreen without cropping.'
              : 'যেকোনো সময় একাধিক ছবি যোগ করো — কাটছাঁট ছাড়াই পূর্ণ আকারে দেখতে ছবিতে ট্যাপ করো।'}
          </p>
        </div>

        {/* Upload + Auto Slideshow Controls */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleUploadFiles}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 via-purple-500 to-sky-500 px-4 py-2 text-xs font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5 whitespace-nowrap"
          >
            <ImagePlus className="h-4 w-4" />
            <span>{lang === 'en' ? 'Add Photos' : 'ছবি যোগ করো'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              setAutoPlay((prev) => !prev);
            }}
            className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              autoPlay
                ? 'border-amber-300/45 bg-amber-300/15 text-amber-100'
                : 'border-white/20 bg-white/5 text-rose-100 hover:bg-white/10'
            }`}
          >
            {autoPlay ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>
              {autoPlay
                ? lang === 'en'
                  ? 'Slideshow On'
                  : 'স্লাইডশো চালু'
                : lang === 'en'
                ? 'Slideshow Paused'
                : 'স্লাইডশো থামানো'}
            </span>
          </button>
        </div>
      </div>

      {statusMessage && (
        <p className="mb-3 text-xs font-medium text-amber-200/90">{statusMessage}</p>
      )}

      {/* Animated Pastel Glass Photo Frame (Uncropped object-contain) */}
      {activePhoto && (
        <div className="animate-frame-glow relative overflow-hidden rounded-3xl border-2 bg-gradient-to-br from-pink-400/15 via-purple-500/15 to-sky-400/15 p-2.5 sm:p-4">
          <div
            key={activePhoto.id}
            className={`animate-gallery-fade relative flex w-full items-center justify-center overflow-hidden rounded-2xl bg-[#0b1020]/75 ${
              compact ? 'h-[260px] sm:h-[340px]' : 'h-[280px] sm:h-[400px]'
            }`}
          >
            {!failedIds[activePhoto.id] ? (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  setFullscreenOpen(true);
                }}
                aria-label={lang === 'en' ? `View ${activePhoto.caption} fullscreen` : 'পূর্ণ স্ক্রিনে ছবি দেখো'}
                className="flex h-full w-full cursor-zoom-in items-center justify-center focus-visible:outline-2 focus-visible:outline-amber-300"
              >
                <img
                  src={activePhoto.src}
                  alt={activePhoto.caption}
                  referrerPolicy="no-referrer"
                  loading="eager"
                  decoding="async"
                  onError={() =>
                    setFailedIds((prev) => ({ ...prev, [activePhoto.id]: true }))
                  }
                  className="h-full w-full object-contain transition-transform duration-500"
                />
              </button>
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-amber-100/80">
                <Sparkles className="h-8 w-8 text-pink-300" />
                <p className="font-display text-base font-semibold text-white">
                  {activePhoto.caption}
                </p>
              </div>
            )}

            {/* Top-right Fullscreen Button */}
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setFullscreenOpen(true);
              }}
              aria-label={lang === 'en' ? 'Open fullscreen photo view' : 'পূর্ণ স্ক্রিনে দেখুন'}
              title={lang === 'en' ? 'Fullscreen view' : 'পূর্ণ স্ক্রিন'}
              className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-black/75"
            >
              <Maximize2 className="h-4 w-4" />
            </button>

            {/* Caption & Delete (for user-uploaded items) */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 py-3">
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-semibold text-white sm:text-base">
                  {activePhoto.caption}
                </p>
                <p className="tabular-nums text-[11px] text-amber-200/85">
                  {safeIndex + 1} / {photos.length}
                </p>
              </div>
              {activePhoto.isUploaded && (
                <button
                  type="button"
                  onClick={() => handleRemoveUploaded(activePhoto.id)}
                  aria-label={lang === 'en' ? 'Remove uploaded photo' : 'আপলোড করা ছবি সরান'}
                  className="pointer-events-auto inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-rose-300/40 bg-rose-500/25 text-rose-100 transition-colors hover:bg-rose-500/45"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Prev / Next Overlay Controls */}
            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={lang === 'en' ? 'Previous photo' : 'আগের ছবি'}
                  className="absolute top-1/2 left-2.5 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-black/80"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={lang === 'en' ? 'Next photo' : 'পরের ছবি'}
                  className="absolute top-1/2 right-2.5 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-black/80"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Thumbnail Strip (Aspect-Safe) */}
      <div className="mt-4 flex items-center gap-2.5 overflow-x-auto pb-1">
        {photos.map((photo, idx) => {
          const isCurrent = idx === safeIndex;
          return (
            <button
              key={photo.id}
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setActiveIndex(idx);
              }}
              aria-label={photo.caption}
              className={`relative h-14 w-16 shrink-0 overflow-hidden rounded-xl border bg-[#0b1020]/75 transition-all duration-200 sm:h-16 sm:w-20 ${
                isCurrent
                  ? 'scale-105 border-pink-300 shadow-[0_0_16px_rgba(244,114,182,0.5)]'
                  : 'border-white/15 opacity-65 hover:opacity-100'
              }`}
            >
              <img
                src={photo.src}
                alt=""
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-contain"
              />
            </button>
          );
        })}
      </div>

      {/* Fullscreen Photo Lightbox with Slideshow & Prev/Next */}
      {fullscreenOpen && activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-black/92 p-4 backdrop-blur-md sm:p-6"
        >
          {/* Top Fullscreen Bar */}
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="truncate font-display text-base font-semibold text-white sm:text-lg">
                {activePhoto.caption}
              </p>
              <p className="tabular-nums text-xs text-amber-200/80">
                {safeIndex + 1} / {photos.length}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  setAutoPlay((prev) => !prev);
                }}
                className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3 text-xs font-medium text-white hover:bg-white/20 whitespace-nowrap"
              >
                {autoPlay ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span>{autoPlay ? (lang === 'en' ? 'Pause' : 'থামাও') : lang === 'en' ? 'Play' : 'চালাও'}</span>
              </button>
              <button
                type="button"
                onClick={() => setFullscreenOpen(false)}
                aria-label={UI_TEXT.close[lang]}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Center Uncropped Fullscreen Stage */}
          <div className="relative my-3 flex flex-1 items-center justify-center overflow-hidden">
            <img
              key={`fs_${activePhoto.id}`}
              src={activePhoto.src}
              alt={activePhoto.caption}
              referrerPolicy="no-referrer"
              className="animate-gallery-fade max-h-full max-w-full rounded-xl object-contain"
            />

            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={lang === 'en' ? 'Previous photo' : 'আগের ছবি'}
                  className="absolute top-1/2 left-2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white hover:bg-black/85 sm:left-4"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={lang === 'en' ? 'Next photo' : 'পরের ছবি'}
                  className="absolute top-1/2 right-2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white hover:bg-black/85 sm:right-4"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
