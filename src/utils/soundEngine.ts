// Synthesized Web Audio API Islamic Nasheed Playlist & Magical SFX Engine

export interface NasheedTrack {
  id: string;
  title: { en: string; bn: string };
  subtitle: { en: string; bn: string };
  tempoMs: number;
  notes: number[];
  harmonyRatio: number;
}

export const NASHEED_PLAYLIST: NasheedTrack[] = [
  {
    id: 'ya-nabi',
    title: { en: 'Ya Nabi · Gentle Peace', bn: 'ইয়া নবী · প্রশান্তির সুর' },
    subtitle: { en: 'Warm Oud & Harp Melody', bn: 'স্নিগ্ধ উদ ও বীণার সুর' },
    tempoMs: 460,
    harmonyRatio: 0.5,
    // Soothing pentatonic / Hijaz-inspired calm notes (Hz)
    notes: [
      440.0, 523.25, 587.33, 659.25, 587.33, 523.25, 493.88, 440.0, 0,
      392.0, 440.0, 523.25, 587.33, 523.25, 493.88, 440.0, 0,
      659.25, 698.46, 659.25, 587.33, 523.25, 493.88, 440.0, 0,
      523.25, 587.33, 523.25, 440.0, 392.0, 440.0, 0,
    ],
  },
  {
    id: 'talaal-badru',
    title: { en: "Tala'al Badru · Crescent Glow", bn: 'তালাআল বাদরু · চাঁদের আলো' },
    subtitle: { en: 'Classic Lantern Lullaby', bn: 'চিরায়ত মায়াবী লহরী' },
    tempoMs: 500,
    harmonyRatio: 0.75,
    notes: [
      392.0, 493.88, 587.33, 587.33, 659.25, 587.33, 493.88, 0,
      440.0, 493.88, 523.25, 493.88, 440.0, 392.0, 0,
      587.33, 659.25, 783.99, 659.25, 587.33, 493.88, 0,
      440.0, 523.25, 493.88, 440.0, 392.0, 0,
    ],
  },
  {
    id: 'rahmatun',
    title: { en: "Rahmatun · Soft Mercy", bn: 'রহমাতুন · কোমল অনুগ্রহ' },
    subtitle: { en: 'Serene Night Reflection', bn: 'রাতের শান্ত প্রার্থনা' },
    tempoMs: 480,
    harmonyRatio: 0.5,
    notes: [
      329.63, 392.0, 440.0, 523.25, 493.88, 440.0, 392.0, 0,
      349.23, 440.0, 493.88, 440.0, 392.0, 329.63, 0,
      523.25, 587.33, 659.25, 587.33, 523.25, 440.0, 0,
      392.0, 440.0, 392.0, 329.63, 0,
    ],
  },
  {
    id: 'qamarun',
    title: { en: 'Qamarun · Starlight Breeze', bn: 'কামারুন · তারার বাতাস' },
    subtitle: { en: 'Gentle Ambient Nasheed', bn: 'মিষ্টি নাশিদ সুর' },
    tempoMs: 430,
    harmonyRatio: 0.5,
    notes: [
      523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 0,
      440.0, 523.25, 587.33, 659.25, 587.33, 523.25, 0,
      783.99, 880.0, 783.99, 659.25, 587.33, 523.25, 0,
      440.0, 493.88, 523.25, 523.25, 0,
    ],
  },
];

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicEnabled = false;
  private sfxEnabled = true;
  private volume = 0.75;
  private musicTimer: number | null = null;
  private noteIndex = 0;
  private currentTrackIndex = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private getOutputNode(ctx: AudioContext): AudioNode {
    if (!this.masterGain) {
      this.masterGain = ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume, ctx.currentTime);
      this.masterGain.connect(ctx.destination);
    }
    return this.masterGain;
  }

  public setVolume(nextVolume: number) {
    const clamped = Math.max(0, Math.min(1, Number.isFinite(nextVolume) ? nextVolume : 0.75));
    this.volume = clamped;
    if (this.ctx && this.masterGain) {
      try {
        this.masterGain.gain.setTargetAtTime(clamped, this.ctx.currentTime, 0.02);
      } catch {
        this.masterGain.gain.value = clamped;
      }
    }
  }

  public getVolume(): number {
    return this.volume;
  }

  public setMusicEnabled(enabled: boolean) {
    this.musicEnabled = enabled;
    if (enabled) {
      this.startMusicLoop();
    } else {
      this.stopMusicLoop();
    }
  }

  public setTrackIndex(index: number) {
    this.currentTrackIndex =
      ((index % NASHEED_PLAYLIST.length) + NASHEED_PLAYLIST.length) % NASHEED_PLAYLIST.length;
    this.noteIndex = 0;
    if (this.musicEnabled) {
      this.startMusicLoop();
    }
  }

  public setSfxEnabled(enabled: boolean) {
    this.sfxEnabled = enabled;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.08,
    delay = 0
  ) {
    const ctx = this.ensureContext();
    if (!ctx || freq <= 0) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, volume), now + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.getOutputNode(ctx));

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  private startMusicLoop() {
    this.stopMusicLoop();
    const ctx = this.ensureContext();
    if (!ctx) return;

    const playStep = () => {
      if (!this.musicEnabled) return;
      const track = NASHEED_PLAYLIST[this.currentTrackIndex] || NASHEED_PLAYLIST[0];
      const freq = track.notes[this.noteIndex % track.notes.length];
      if (freq > 0) {
        // Warm soft oud/flute-like blended tone
        this.playTone(freq, 0.72, 'sine', 0.048);
        this.playTone(freq * track.harmonyRatio, 0.9, 'triangle', 0.024);
      }
      this.noteIndex++;
      this.musicTimer = window.setTimeout(playStep, track.tempoMs);
    };

    playStep();
  }

  private stopMusicLoop() {
    if (this.musicTimer !== null) {
      clearTimeout(this.musicTimer);
      this.musicTimer = null;
    }
  }

  public playChime() {
    if (!this.sfxEnabled) return;
    this.playTone(659.25, 0.28, 'sine', 0.07, 0);
    this.playTone(880.0, 0.32, 'sine', 0.07, 0.07);
    this.playTone(1174.66, 0.45, 'triangle', 0.05, 0.14);
  }

  public playGiftOpen() {
    if (!this.sfxEnabled) return;
    this.playTone(587.33, 0.22, 'triangle', 0.065, 0);
    this.playTone(739.99, 0.26, 'sine', 0.065, 0.06);
    this.playTone(880.0, 0.32, 'sine', 0.065, 0.12);
    this.playTone(1174.66, 0.48, 'sine', 0.05, 0.18);
  }

  public playButterflyCatch() {
    if (!this.sfxEnabled) return;
    this.playTone(783.99, 0.18, 'sine', 0.055, 0);
    this.playTone(987.77, 0.22, 'sine', 0.055, 0.05);
    this.playTone(1318.51, 0.32, 'triangle', 0.045, 0.1);
  }

  public playTreasureOpen() {
    if (!this.sfxEnabled) return;
    const chord = [392.0, 493.88, 587.33, 783.99, 987.77, 1174.66];
    chord.forEach((f, i) => {
      this.playTone(f, 0.72, i % 2 === 0 ? 'triangle' : 'sine', 0.058, i * 0.065);
    });
  }

  public playPop() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(820, now + 0.085);
    gain.gain.setValueAtTime(0.095, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    osc.connect(gain);
    gain.connect(this.getOutputNode(ctx));
    osc.start(now);
    osc.stop(now + 0.12);
  }

  public playDoorOpen() {
    if (!this.sfxEnabled) return;
    const chord = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    chord.forEach((f, i) => {
      this.playTone(f, 0.75, 'triangle', 0.055, i * 0.08);
    });
  }

  public playCandleLight(step = 0) {
    if (!this.sfxEnabled) return;
    const scale = [
      392.0, 440.0, 493.88, 523.25, 587.33, 659.25, 698.46, 783.99,
      880.0, 987.77, 1046.5, 1174.66, 1318.51, 1396.91, 1567.98, 1760.0,
    ];
    const freq = scale[Math.max(0, step) % scale.length];
    this.playTone(freq, 0.36, 'sine', 0.075, 0);
    this.playTone(freq * 1.5, 0.24, 'triangle', 0.025, 0.035);
  }

  public playFirework() {
    if (!this.sfxEnabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
    notes.forEach((n, idx) => {
      this.playTone(n + Math.random() * 18, 0.42, 'triangle', 0.05, idx * 0.042);
    });
  }

  public playFanfare() {
    if (!this.sfxEnabled) return;
    const fanfare = [
      { f: 523.25, d: 0.2, t: 0 },
      { f: 659.25, d: 0.2, t: 0.12 },
      { f: 783.99, d: 0.2, t: 0.24 },
      { f: 1046.5, d: 0.65, t: 0.36 },
      { f: 880.0, d: 0.22, t: 0.56 },
      { f: 1046.5, d: 0.85, t: 0.72 },
    ];
    fanfare.forEach((n) => this.playTone(n.f, n.d, 'triangle', 0.075, n.t));
  }

  public playBlowOut() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const bufferSize = ctx.sampleRate * 0.32;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(650, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(240, ctx.currentTime + 0.3);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.32);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.getOutputNode(ctx));

    noise.start();
  }

  public playTypeTick() {
    if (!this.sfxEnabled) return;
    this.playTone(900 + Math.random() * 140, 0.035, 'sine', 0.015, 0);
  }

  public playTap() {
    if (!this.sfxEnabled) return;
    this.playTone(540, 0.06, 'sine', 0.04, 0);
    this.playTone(720, 0.07, 'triangle', 0.025, 0.02);
  }
}

export const soundEngine = new SoundEngine();
