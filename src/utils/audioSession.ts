import { ALL_CHARITRA_LESSONS, CHARITRA_SECTIONS } from '../charitra/sections';
import { RulerLesson, StoryCard } from '../types';
import {
  fetchCardNarration,
  getCachedCardNarration,
  getStaticManifestUrl,
  loadStaticManifest,
  prefetchCardNarration,
} from './narration';

export const SPEED_OPTIONS = [0.9, 1, 1.15] as const;
const AUDIO_PREFS_STORAGE_KEY = 'alanadu_audio_prefs_v1';

interface AudioPrefs {
  playbackRate: number;
  autoContinue: boolean;
  listenOnlyMode: boolean;
}

export interface AudioEngineSnapshot {
  lessonId: string | null;
  cardId: string | null;
  cardIndex: number;
  isWanted: boolean;
  isLoading: boolean;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  playbackRate: number;
  autoContinue: boolean;
  listenOnlyMode: boolean;
  error: string | null;
  upNextLesson: RulerLesson | null;
  upNextCountdown: number | null;
}

type Listener = () => void;
type NavigationHandler = (lesson: RulerLesson, cardIndex: number) => void;
type CardCachedHandler = (lesson: RulerLesson) => void;

function loadAudioPrefs(): AudioPrefs {
  if (typeof window === 'undefined') {
    return { playbackRate: 1, autoContinue: true, listenOnlyMode: false };
  }
  try {
    const raw = window.localStorage.getItem(AUDIO_PREFS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AudioPrefs>;
      return {
        playbackRate:
          typeof parsed.playbackRate === 'number' &&
          (SPEED_OPTIONS as readonly number[]).includes(parsed.playbackRate)
            ? parsed.playbackRate
            : 1,
        autoContinue: typeof parsed.autoContinue === 'boolean' ? parsed.autoContinue : true,
        listenOnlyMode: typeof parsed.listenOnlyMode === 'boolean' ? parsed.listenOnlyMode : false,
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return { playbackRate: 1, autoContinue: true, listenOnlyMode: false };
}

function saveAudioPrefs(prefs: AudioPrefs): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(AUDIO_PREFS_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage write errors
  }
}

export function getNextSequentialLesson(lesson: RulerLesson | null): RulerLesson | null {
  if (!lesson) return null;
  const section = CHARITRA_SECTIONS.find((sec) => sec.lessons.some((l) => l.id === lesson.id));
  if (section) {
    const idxInSection = section.lessons.findIndex((l) => l.id === lesson.id);
    if (idxInSection !== -1 && idxInSection + 1 < section.lessons.length) {
      return section.lessons[idxInSection + 1];
    }
  }
  const globalIdx = ALL_CHARITRA_LESSONS.findIndex((l) => l.id === lesson.id);
  if (globalIdx !== -1 && globalIdx + 1 < ALL_CHARITRA_LESSONS.length) {
    return ALL_CHARITRA_LESSONS[globalIdx + 1];
  }
  return null;
}

function toAbsoluteArtworkUrl(url?: string): string | null {
  if (!url || typeof window === 'undefined') return null;
  try {
    return new URL(url, window.location.origin).href;
  } catch {
    return null;
  }
}

/**
 * Standalone, React-independent persistent audio engine.
 *
 * Why this exists:
 * Mobile Chrome & iOS Safari throttle/pause React render loops and setTimeout timers
 * when the phone is locked or Chrome is minimized. Keeping ONE persistent <audio>
 * element, its native `ended` listener, and the multi-card/multi-lesson playlist
 * queue entirely outside React ensures synchronous zero-gap playback across cards
 * and lessons even while the screen is locked in your pocket.
 */
class BackgroundStoryAudioEngine {
  private audio: HTMLAudioElement | null = null;
  private prefs: AudioPrefs = loadAudioPrefs();

  private currentLesson: RulerLesson | null = null;
  private currentCardIndex = 0;
  private isSideStory = false;

  private isWanted = false;
  private isLoading = false;
  private isPlaying = false;
  private currentTime = 0;
  private duration = 0;
  private error: string | null = null;

  private upNextLesson: RulerLesson | null = null;
  private upNextCountdown: number | null = null;
  private upNextTimerId: number | null = null;

  private loadSeq = 0;
  private switchingTrack = false;
  private translateFn: (text: string) => string = (s) => s;
  private listeners = new Set<Listener>();
  private onNavigate: NavigationHandler | null = null;
  private onCardCached: CardCachedHandler | null = null;
  private snapshotCache: AudioEngineSnapshot | null = null;

  constructor() {
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this.handleVisibilityChange);
      // Pre-warm static MP3 manifest immediately so first Play tap can run synchronously
      void loadStaticManifest();
    }
  }

  private handleVisibilityChange = () => {
    // If user locks phone or minimizes Chrome during the foreground 3s Up Next countdown,
    // immediately advance synchronously so the OS never suspends audio during silence.
    if (document.hidden && this.upNextLesson && this.upNextCountdown !== null) {
      const target = this.upNextLesson;
      this.clearUpNextTimer();
      this.advanceToTrack(target, 0, true);
    }
  };

  private ensureAudio(): HTMLAudioElement {
    if (!this.audio) {
      const el = document.createElement('audio');
      el.preload = 'auto';
      el.setAttribute('playsinline', '');
      el.setAttribute('webkit-playsinline', '');
      el.style.display = 'none';
      if (typeof document !== 'undefined' && document.body) {
        document.body.appendChild(el);
      }

      el.addEventListener('loadedmetadata', () => {
        this.duration = Number.isFinite(el.duration) ? el.duration : 0;
        this.updateMediaSessionPosition();
        this.emit();
      });

      el.addEventListener('timeupdate', () => {
        this.currentTime = Number.isFinite(el.currentTime) ? el.currentTime : 0;
        this.emit();
      });

      el.addEventListener('play', () => {
        this.switchingTrack = false;
        this.isPlaying = true;
        this.isLoading = false;
        this.updateMediaSessionPlaybackState('playing');
        this.updateMediaSessionPosition();
        if (this.prefs.autoContinue) {
          this.prefetchAhead();
        }
        this.emit();
      });

      el.addEventListener('pause', () => {
        this.isPlaying = false;
        if (!this.switchingTrack && !el.ended) {
          this.updateMediaSessionPlaybackState('paused');
        }
        this.emit();
      });

      el.addEventListener('error', () => {
        if (this.switchingTrack || !this.isWanted) return;
        this.isPlaying = false;
        this.isLoading = false;
        this.isWanted = false;
        this.updateMediaSessionPlaybackState('none');
        this.error = 'ఆడియో ప్లే చేయడంలో సమస్య వచ్చింది. మళ్ళీ ప్రయత్నించండి.';
        this.emit();
      });

      // Permanent native `ended` listener — NEVER detached across cards or lessons!
      el.addEventListener('ended', () => {
        this.handleNativeEnded();
      });

      this.audio = el;
      this.registerMediaSessionHandlers();
    }
    return this.audio;
  }

  private emit(): void {
    this.snapshotCache = null;
    this.listeners.forEach((listener) => listener());
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public getSnapshot(): AudioEngineSnapshot {
    if (!this.snapshotCache) {
      const card = this.currentLesson?.cards[this.currentCardIndex] ?? null;
      this.snapshotCache = {
        lessonId: this.currentLesson?.id ?? null,
        cardId: card?.id ?? null,
        cardIndex: this.currentCardIndex,
        isWanted: this.isWanted,
        isLoading: this.isLoading,
        isPlaying: this.isPlaying,
        currentTime: this.currentTime,
        duration: this.duration,
        playbackRate: this.prefs.playbackRate,
        autoContinue: this.prefs.autoContinue,
        listenOnlyMode: this.prefs.listenOnlyMode,
        error: this.error,
        upNextLesson: this.upNextLesson,
        upNextCountdown: this.upNextCountdown,
      };
    }
    return this.snapshotCache;
  }

  public setTranslator(t: (text: string) => string): void {
    this.translateFn = t;
  }

  public setNavigationHandler(handler: NavigationHandler | null): void {
    this.onNavigate = handler;
  }

  public setCardCachedHandler(handler: CardCachedHandler | null): void {
    this.onCardCached = handler;
  }

  /**
   * Syncs context only when the engine is idle (not actively playing or queued),
   * so delayed React re-renders after unlocking the phone NEVER rewind background playback.
   */
  public syncIdleContext(lesson: RulerLesson, cardIndex: number, isSideStory: boolean): void {
    void loadStaticManifest();
    if (this.isWanted) return;
    const safeIdx = Math.min(Math.max(cardIndex, 0), Math.max(0, lesson.cards.length - 1));
    const sameTrack =
      this.currentLesson?.id === lesson.id && this.currentCardIndex === safeIdx;
    this.isSideStory = isSideStory;
    this.currentLesson = lesson;
    this.currentCardIndex = safeIdx;
    if (!sameTrack) {
      this.currentTime = 0;
      this.duration = 0;
      this.error = null;
      this.emit();
    }
  }

  /**
   * Explicit user card selection (Next / Back / Thumbnail tap).
   * Called directly from user click handlers so track switch happens inside the user gesture.
   */
  public selectCard(lesson: RulerLesson, cardIndex: number, isSideStory: boolean): void {
    const safeIdx = Math.min(Math.max(cardIndex, 0), Math.max(0, lesson.cards.length - 1));
    this.clearUpNextTimer();
    this.currentLesson = lesson;
    this.currentCardIndex = safeIdx;
    this.isSideStory = isSideStory;

    if (this.isWanted) {
      this.playCurrentTrack();
    } else {
      this.currentTime = 0;
      this.duration = 0;
      this.error = null;
      this.emit();
    }
  }

  public startLesson(lesson: RulerLesson, cardIndex = 0, isSideStory = false): void {
    this.clearUpNextTimer();
    this.currentLesson = lesson;
    this.currentCardIndex = Math.min(Math.max(cardIndex, 0), Math.max(0, lesson.cards.length - 1));
    this.isSideStory = isSideStory;
    this.isWanted = true;
    this.error = null;
    this.playCurrentTrack();
  }

  public togglePlayPause(lesson: RulerLesson, cardIndex: number, isSideStory: boolean): void {
    this.error = null;
    this.clearUpNextTimer();
    const audio = this.ensureAudio();
    const safeIdx = Math.min(Math.max(cardIndex, 0), Math.max(0, lesson.cards.length - 1));
    const sameTrack =
      this.currentLesson?.id === lesson.id && this.currentCardIndex === safeIdx;

    this.currentLesson = lesson;
    this.currentCardIndex = safeIdx;
    this.isSideStory = isSideStory;

    if (sameTrack && this.isWanted && !this.isLoading && audio.src) {
      if (this.isPlaying) {
        audio.pause();
      } else {
        if (audio.duration && audio.currentTime >= audio.duration - 0.15) {
          audio.currentTime = 0;
        }
        void audio.play().catch(() => {
          this.error = 'ఆడియో ప్లే చేయడంలో సమస్య వచ్చింది. మళ్ళీ ప్రయత్నించండి.';
          this.emit();
        });
      }
      return;
    }

    if (this.isWanted && sameTrack && this.isLoading) {
      this.stop();
      return;
    }

    this.isWanted = true;
    this.playCurrentTrack();
  }

  public stop(): void {
    this.loadSeq += 1;
    this.clearUpNextTimer();
    this.isWanted = false;
    this.isLoading = false;
    this.isPlaying = false;
    this.error = null;
    this.switchingTrack = false;
    if (this.audio) {
      this.audio.pause();
    }
    this.currentTime = 0;
    this.duration = 0;
    this.updateMediaSessionPlaybackState('none');
    this.emit();
  }

  public cancelUpNext(): void {
    this.clearUpNextTimer();
    this.isWanted = false;
    this.updateMediaSessionPlaybackState('none');
    this.emit();
  }

  public playUpNextNow(): void {
    const target = this.upNextLesson;
    if (!target) return;
    this.clearUpNextTimer();
    this.advanceToTrack(target, 0, true);
  }

  public rewind(seconds = 5): void {
    const audio = this.audio;
    if (audio && audio.src) {
      audio.currentTime = Math.max(0, audio.currentTime - seconds);
      this.currentTime = audio.currentTime;
      this.updateMediaSessionPosition();
      this.emit();
      if (!this.isPlaying && this.isWanted) {
        void audio.play().catch(() => {});
      }
    } else if (this.currentLesson) {
      this.isWanted = true;
      this.playCurrentTrack();
    }
  }

  public seek(nextTime: number): void {
    const audio = this.audio;
    if (audio && Number.isFinite(nextTime)) {
      audio.currentTime = Math.max(0, Math.min(nextTime, audio.duration || nextTime));
      this.currentTime = audio.currentTime;
      this.updateMediaSessionPosition();
      this.emit();
    }
  }

  public cycleSpeed(): void {
    const idx = SPEED_OPTIONS.indexOf(this.prefs.playbackRate as (typeof SPEED_OPTIONS)[number]);
    const next = SPEED_OPTIONS[(idx + 1) % SPEED_OPTIONS.length];
    this.prefs = { ...this.prefs, playbackRate: next };
    saveAudioPrefs(this.prefs);
    if (this.audio) {
      this.audio.playbackRate = next;
      this.updateMediaSessionPosition();
    }
    this.emit();
  }

  public toggleAutoContinue(): void {
    this.prefs = { ...this.prefs, autoContinue: !this.prefs.autoContinue };
    saveAudioPrefs(this.prefs);
    if (this.prefs.autoContinue && this.isPlaying) {
      this.prefetchAhead();
    }
    this.emit();
  }

  public toggleListenOnlyMode(): void {
    this.prefs = { ...this.prefs, listenOnlyMode: !this.prefs.listenOnlyMode };
    saveAudioPrefs(this.prefs);
    this.emit();
  }

  public retry(): void {
    if (!this.currentLesson) return;
    this.error = null;
    this.isWanted = true;
    this.playCurrentTrack();
  }

  private clearUpNextTimer(): void {
    if (this.upNextTimerId !== null) {
      window.clearInterval(this.upNextTimerId);
      this.upNextTimerId = null;
    }
    this.upNextLesson = null;
    this.upNextCountdown = null;
  }

  private getUpcomingQueue(count = 3): Array<{ lesson: RulerLesson; cardIndex: number }> {
    const result: Array<{ lesson: RulerLesson; cardIndex: number }> = [];
    let lesson = this.currentLesson;
    let idx = this.currentCardIndex;

    while (lesson && result.length < count) {
      if (idx + 1 < lesson.cards.length) {
        idx += 1;
        result.push({ lesson, cardIndex: idx });
      } else if (!this.isSideStory) {
        const nextLesson = getNextSequentialLesson(lesson);
        if (!nextLesson || nextLesson.cards.length === 0) break;
        lesson = nextLesson;
        idx = 0;
        result.push({ lesson, cardIndex: 0 });
      } else {
        break;
      }
    }
    return result;
  }

  private prefetchAhead(): void {
    const upcoming = this.getUpcomingQueue(5);
    for (const item of upcoming) {
      const card = item.lesson.cards[item.cardIndex];
      if (card) {
        prefetchCardNarration(item.lesson, card, item.cardIndex);
      }
    }
  }

  /**
   * Resolves an immediately playable URL with ZERO awaits (preferring in-memory Blob URL,
   * falling back to static pre-generated MP3 URL from manifest.json).
   */
  private getSynchronousAudioUrl(
    lesson: RulerLesson,
    card: StoryCard,
    cardIndex: number
  ): string | null {
    const cached = getCachedCardNarration(lesson, card, cardIndex);
    if (cached) return cached.audioUrl;
    const staticUrl = getStaticManifestUrl(card.id);
    if (staticUrl) return staticUrl;
    return null;
  }

  private handleNativeEnded(): void {
    if (!this.currentLesson) return;
    this.isPlaying = false;
    this.currentTime = this.duration;

    if (!this.prefs.autoContinue) {
      this.isWanted = false;
      this.updateMediaSessionPlaybackState('none');
      this.emit();
      return;
    }

    // 1. Next card inside the SAME lesson -> advance SYNCHRONOUSLY with 0ms gap!
    if (this.currentCardIndex + 1 < this.currentLesson.cards.length) {
      this.advanceToTrack(this.currentLesson, this.currentCardIndex + 1, true);
      return;
    }

    // 2. End of lesson -> advance to the next sequential lesson!
    const nextLesson = !this.isSideStory ? getNextSequentialLesson(this.currentLesson) : null;
    if (nextLesson && nextLesson.cards.length > 0) {
      const isHidden = typeof document !== 'undefined' && document.hidden;

      // When screen is locked or Chrome is minimized, skip any silent countdown
      // and start the next lesson SYNCHRONOUSLY inside `ended` so audio never drops!
      if (isHidden) {
        this.advanceToTrack(nextLesson, 0, true);
        return;
      }

      // Foreground: show crisp 3-second Up Next banner with Play Now / Cancel
      this.clearUpNextTimer();
      let remaining = 3;
      this.upNextLesson = nextLesson;
      this.upNextCountdown = remaining;
      this.emit();

      this.upNextTimerId = window.setInterval(() => {
        remaining -= 1;
        if (remaining <= 0) {
          this.clearUpNextTimer();
          this.advanceToTrack(nextLesson, 0, true);
        } else {
          this.upNextCountdown = remaining;
          this.emit();
        }
      }, 1000);
      return;
    }

    this.isWanted = false;
    this.updateMediaSessionPlaybackState('none');
    this.emit();
  }

  private advanceToTrack(
    lesson: RulerLesson,
    cardIndex: number,
    notifyNavigation: boolean
  ): void {
    this.currentLesson = lesson;
    this.currentCardIndex = cardIndex;
    this.isWanted = true;
    this.error = null;
    this.currentTime = 0;
    this.duration = 0;

    // Start playback SYNCHRONOUSLY before React even thinks about re-rendering!
    this.playCurrentTrack();

    // Update App / StoryPlayer UI state asynchronously/reactively
    if (notifyNavigation) {
      this.onNavigate?.(lesson, cardIndex);
    }
  }

  private playCurrentTrack(): void {
    const lesson = this.currentLesson;
    if (!lesson) return;
    const card = lesson.cards[this.currentCardIndex];
    if (!card) return;

    this.loadSeq += 1;
    const seq = this.loadSeq;
    const audio = this.ensureAudio();

    const syncUrl = this.getSynchronousAudioUrl(lesson, card, this.currentCardIndex);

    if (syncUrl) {
      // Fast synchronous path: ZERO awaits, works reliably on locked screens!
      this.switchingTrack = true;
      this.isLoading = false;
      this.error = null;
      this.currentTime = 0;
      this.duration = 0;
      audio.src = syncUrl;
      audio.playbackRate = this.prefs.playbackRate;
      this.updateMediaSessionMetadata(lesson, card, this.currentCardIndex);
      this.updateMediaSessionPlaybackState('playing');
      this.emit();

      // Also warm offline Cache API in background if we fell back to static URL
      if (!getCachedCardNarration(lesson, card, this.currentCardIndex)) {
        void fetchCardNarration(lesson, card, this.currentCardIndex)
          .then(() => this.onCardCached?.(lesson))
          .catch(() => {});
      }

      void audio.play().catch((err) => {
        if (seq !== this.loadSeq) return;
        this.switchingTrack = false;
        this.isPlaying = false;
        this.isWanted = false;
        this.updateMediaSessionPlaybackState('none');
        if (err instanceof DOMException && err.name === 'NotAllowedError') {
          this.emit();
          return;
        }
        this.error = 'ఆడియో ప్లే చేయడంలో సమస్య వచ్చింది. మళ్ళీ ప్రయత్నించండి.';
        this.emit();
      });

      if (this.prefs.autoContinue) {
        this.prefetchAhead();
      }
      return;
    }

    // Async path (offline cache lookup or on-demand API generation)
    this.switchingTrack = true;
    if (!audio.src) {
      // Touch element synchronously inside user gesture to unlock mobile autoplay
      audio.load();
    } else {
      audio.pause();
    }
    this.isPlaying = false;
    this.isLoading = true;
    this.error = null;
    this.currentTime = 0;
    this.duration = 0;
    this.emit();
    if (this.prefs.autoContinue) {
      this.prefetchAhead();
    }

    void (async () => {
      try {
        const narration = await fetchCardNarration(lesson, card, this.currentCardIndex);
        if (seq !== this.loadSeq || !this.isWanted) return;

        this.onCardCached?.(lesson);
        this.isLoading = false;
        audio.src = narration.audioUrl;
        audio.playbackRate = this.prefs.playbackRate;
        this.updateMediaSessionMetadata(lesson, card, this.currentCardIndex);
        this.updateMediaSessionPlaybackState('playing');
        this.emit();

        await audio.play();
      } catch (err) {
        if (seq !== this.loadSeq) return;
        this.switchingTrack = false;
        this.isLoading = false;
        this.isPlaying = false;
        this.isWanted = false;
        this.updateMediaSessionPlaybackState('none');
        if (err instanceof DOMException && err.name === 'NotAllowedError') {
          this.emit();
          return;
        }
        this.error =
          err instanceof Error && err.message
            ? err.message
            : 'ఆడియో వివరణ సిద్ధం చేయడంలో సమస్య వచ్చింది.';
        this.emit();
      }
    })();
  }

  private updateMediaSessionMetadata(
    lesson: RulerLesson,
    card: StoryCard,
    cardIndex: number
  ): void {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
    if (typeof MediaMetadata === 'undefined') return;

    const artwork: MediaImage[] = [];
    const primaryUrl =
      toAbsoluteArtworkUrl(card.imageUrl) || toAbsoluteArtworkUrl(lesson.portraitUrl);
    if (primaryUrl) {
      const lower = primaryUrl.toLowerCase();
      artwork.push({
        src: primaryUrl,
        sizes: '512x512',
        ...(lower.endsWith('.png')
          ? { type: 'image/png' }
          : lower.endsWith('.webp')
            ? { type: 'image/webp' }
            : lower.endsWith('.jpg') || lower.endsWith('.jpeg')
              ? { type: 'image/jpeg' }
              : {}),
      });
    }
    const fallbackIcon = toAbsoluteArtworkUrl('/pwa-512x512.png');
    if (fallbackIcon && fallbackIcon !== primaryUrl) {
      artwork.push({
        src: fallbackIcon,
        sizes: '512x512',
        type: 'image/png',
      });
    }

    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: this.translateFn(card.heading),
        artist: this.translateFn(lesson.name),
        album: this.translateFn(`దొంతర · ${cardIndex + 1}/${lesson.cards.length}`),
        artwork,
      });
    } catch {
      // Ignore partial MediaMetadata support
    }
  }

  private updateMediaSessionPlaybackState(state: 'none' | 'paused' | 'playing'): void {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
    try {
      navigator.mediaSession.playbackState = state;
    } catch {
      // Ignore unsupported browsers
    }
  }

  private updateMediaSessionPosition(): void {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
    if (typeof navigator.mediaSession.setPositionState !== 'function') return;
    if (!Number.isFinite(this.duration) || this.duration <= 0) return;
    const clamped = Math.max(0, Math.min(this.currentTime, this.duration));
    try {
      navigator.mediaSession.setPositionState({
        duration: this.duration,
        position: clamped,
        playbackRate: this.prefs.playbackRate > 0 ? this.prefs.playbackRate : 1,
      });
    } catch {
      // Ignore Safari/Chrome edge cases
    }
  }

  private registerMediaSessionHandlers(): void {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
    const ms = navigator.mediaSession;
    const safeSet = (
      action: MediaSessionAction,
      handler: MediaSessionActionHandler | null
    ) => {
      try {
        ms.setActionHandler(action, handler);
      } catch {
        // Ignore unsupported actions
      }
    };

    safeSet('play', () => {
      if (this.audio && this.isWanted && this.audio.src) {
        void this.audio.play().catch(() => {});
      } else if (this.currentLesson) {
        this.isWanted = true;
        this.playCurrentTrack();
      }
    });

    safeSet('pause', () => {
      this.clearUpNextTimer();
      this.audio?.pause();
    });

    safeSet('previoustrack', () => {
      if (this.audio && this.audio.currentTime > 3) {
        this.seek(0);
        return;
      }
      if (this.currentLesson && this.currentCardIndex > 0) {
        this.clearUpNextTimer();
        this.advanceToTrack(this.currentLesson, this.currentCardIndex - 1, true);
      }
    });

    safeSet('nexttrack', () => {
      if (!this.currentLesson) return;
      this.clearUpNextTimer();
      if (this.currentCardIndex + 1 < this.currentLesson.cards.length) {
        this.advanceToTrack(this.currentLesson, this.currentCardIndex + 1, true);
      } else if (!this.isSideStory) {
        const nextLesson = getNextSequentialLesson(this.currentLesson);
        if (nextLesson && nextLesson.cards.length > 0) {
          this.advanceToTrack(nextLesson, 0, true);
        }
      }
    });

    safeSet('seekbackward', (details) => {
      this.rewind(details?.seekOffset ?? 5);
    });

    safeSet('seekforward', (details) => {
      if (this.audio && Number.isFinite(this.audio.duration)) {
        this.seek(this.audio.currentTime + (details?.seekOffset ?? 10));
      }
    });

    safeSet('seekto', (details) => {
      if (typeof details?.seekTime === 'number' && Number.isFinite(details.seekTime)) {
        this.seek(details.seekTime);
      }
    });
  }
}

export const storyAudioEngine = new BackgroundStoryAudioEngine();
