import { type ReactNode, useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Crown,
  Download,
  Headphones,
  Image as ImageIcon,
  Loader2,
  Map as MapIcon,
  Pause,
  Play,
  RotateCcw,
  Share2,
  SkipForward,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { RulerLesson, StoryCard } from '../types';
import { ResolvedConnectedStory } from '../charitra/connectedStories';
import { StoryIllustration } from './StoryIllustration';
import { useScript } from '../context/ScriptContext';
import { cacheLessonAudioOffline, loadStaticManifest } from '../utils/narration';
import {
  getLessonOfflineStatus,
  isOfflineCacheSupported,
} from '../utils/offlineAudioCache';
import { storyAudioEngine } from '../utils/audioSession';
import {
  buildStoryShareText,
  copyShareText,
  getWhatsAppShareUrl,
} from '../utils/share';

interface StoryPlayerProps {
  lesson: RulerLesson;
  initialCardIndex?: number;
  isSideStory?: boolean;
  sideStoryBackLabel?: string;
  connectedStories?: ResolvedConnectedStory[];
  onCardIndexChange?: (idx: number) => void;
  onOpenLinkedStory?: (storyId: string) => void;
  onJumpToLesson?: (lesson: RulerLesson, options?: { autoPlay?: boolean }) => void;
  onExit: () => void;
  onFinishStory: () => void;
}

interface ChapterThumbnailButtonProps {
  card: StoryCard;
  index: number;
  isActive: boolean;
  onSelect: () => void;
}

function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const whole = Math.floor(seconds);
  const mins = Math.floor(whole / 60);
  const secs = whole % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function ChapterThumbnailButton({
  card,
  index,
  isActive,
  onSelect,
}: ChapterThumbnailButtonProps) {
  const [thumbFailed, setThumbFailed] = useState(false);
  const { t } = useScript();

  useEffect(() => {
    setThumbFailed(false);
  }, [card.imageUrl]);

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`${t('సంచం')} ${index + 1}: ${t(card.heading)}`}
      aria-current={isActive ? 'step' : undefined}
      title={t(card.heading)}
      className={`relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
        isActive
          ? 'border-[#F59E0B] ring-2 ring-[#F59E0B] shadow-md shadow-[#F59E0B]/20'
          : 'border-[#FFFBEB]/20 opacity-75 hover:opacity-100 hover:border-[#F59E0B]/60'
      }`}
    >
      {card.imageUrl && !thumbFailed ? (
        <img
          src={card.imageUrl}
          alt={t(card.heading)}
          referrerPolicy="no-referrer"
          onError={() => setThumbFailed(true)}
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1E1B4B] to-[#312E81]">
          <Crown className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
        </div>
      )}

      <span
        className={`absolute bottom-0.5 right-0.5 rounded px-1 py-0.2 text-[10px] font-bold leading-tight tabular-nums ${
          isActive
            ? 'bg-[#F59E0B] text-[#1E1B4B]'
            : 'bg-[#0F172A]/85 text-[#FFFBEB]'
        }`}
      >
        {card.kind === 'prologue'
          ? t('ముందు')
          : card.kind === 'epilogue'
            ? t('ముగింపు')
            : index + 1}
      </span>
    </button>
  );
}

interface EpilogueShareStripProps {
  shareText: string;
  t: (text: string) => string;
}

function EpilogueShareStrip({ shareText, t }: EpilogueShareStripProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopy = async () => {
    const ok = await copyShareText(shareText);
    if (ok) {
      setCopied(true);
    }
  };

  return (
    <section
      aria-label={t('కథను పంచుకోండి')}
      className="mt-4 rounded-2xl border border-emerald-400/35 bg-[#1E1B4B]/90 p-3 shadow-md"
    >
      <p className="text-xs font-semibold text-emerald-200/90">
        {t('ఈ కథ నచ్చిందా? స్నేహితులతో పంచుకోండి')}
      </p>

      <div className="mt-2.5 flex items-center gap-2">
        <a
          href={getWhatsAppShareUrl(shareText)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-bold text-[#052E16] shadow-sm transition-colors hover:bg-emerald-400 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
        >
          <Share2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t('వాట్సాప్‌లో పంచుకోండి')}</span>
        </a>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={t('లింక్ కాపీ చేయండి')}
          className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#FFFBEB]/20 bg-[#121033] px-3 py-2 text-xs font-semibold text-[#FDE68A] transition-colors hover:border-[#F59E0B]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] whitespace-nowrap"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              <span>{t('కాపీ అయింది')}</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
              <span>{t('కాపీ')}</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}

export function StoryPlayer({
  lesson,
  initialCardIndex = 0,
  isSideStory = false,
  sideStoryBackLabel,
  connectedStories = [],
  onCardIndexChange,
  onOpenLinkedStory,
  onJumpToLesson,
  onExit,
  onFinishStory,
}: StoryPlayerProps) {
  const { t } = useScript();
  const [cardIndex, setCardIndex] = useState(initialCardIndex);
  const [offlineError, setOfflineError] = useState<string | null>(null);
  const [offlineStatus, setOfflineStatus] = useState<{
    cachedCount: number;
    totalCount: number;
    isComplete: boolean;
  }>({
    cachedCount: 0,
    totalCount: lesson.cards.length,
    isComplete: false,
  });
  const [isSavingOffline, setIsSavingOffline] = useState(false);
  const [offlineProgress, setOfflineProgress] = useState<{ done: number; total: number } | null>(
    null
  );
  const cacheSupported = isOfflineCacheSupported();

  // Subscribe to the React-independent background audiobook engine
  const audioState = useSyncExternalStore(
    (listener) => storyAudioEngine.subscribe(listener),
    () => storyAudioEngine.getSnapshot()
  );

  const cards = lesson.cards;
  const safeIndex = Math.min(Math.max(cardIndex, 0), cards.length - 1);
  const currentCard = cards[safeIndex];
  const isLastCard = safeIndex === cards.length - 1;
  const [showMap, setShowMap] = useState<boolean>(
    Boolean(currentCard?.mapId && currentCard?.defaultShowMap)
  );

  const isCurrentTrack =
    audioState.lessonId === lesson.id && audioState.cardIndex === safeIndex;
  const isPlaying = isCurrentTrack && audioState.isPlaying;
  const isLoadingAudio = isCurrentTrack && audioState.isLoading;
  const currentTime = isCurrentTrack ? audioState.currentTime : 0;
  const duration = isCurrentTrack ? audioState.duration : 0;
  const playbackRate = audioState.playbackRate;
  const autoContinue = audioState.autoContinue;
  const listenOnlyMode = audioState.listenOnlyMode;
  const upNextLesson = audioState.lessonId === lesson.id ? audioState.upNextLesson : null;
  const upNextCountdown = audioState.lessonId === lesson.id ? audioState.upNextCountdown : null;
  const audioError = offlineError ?? (isCurrentTrack ? audioState.error : null);

  // Warm static manifest and inspect offline cache status for this lesson
  useEffect(() => {
    void loadStaticManifest();
    let active = true;
    void getLessonOfflineStatus(lesson).then((status) => {
      if (active) setOfflineStatus(status);
    });
    return () => {
      active = false;
    };
  }, [lesson]);

  // Keep Media Session metadata script/language synced with ScriptContext
  useEffect(() => {
    storyAudioEngine.setTranslator(t);
  }, [t]);

  // Refresh offline badge whenever background engine caches a card for this lesson
  useEffect(() => {
    storyAudioEngine.setCardCachedHandler((cachedLesson) => {
      if (cachedLesson.id === lesson.id) {
        void getLessonOfflineStatus(lesson).then((status) => {
          setOfflineStatus(status);
        });
      }
    });
    return () => {
      storyAudioEngine.setCardCachedHandler(null);
    };
  }, [lesson]);

  // Sync displayed card index when App advances it (e.g., background auto-advance or hash navigation)
  useEffect(() => {
    setCardIndex(initialCardIndex);
  }, [lesson.id, initialCardIndex]);

  // Sync idle context only when engine is not actively playing (never rewinds background playback)
  useEffect(() => {
    storyAudioEngine.syncIdleContext(lesson, safeIndex, isSideStory);
  }, [lesson, safeIndex, isSideStory]);

  useEffect(() => {
    setShowMap(Boolean(currentCard?.mapId && currentCard?.defaultShowMap));
  }, [currentCard?.id, currentCard?.mapId, currentCard?.defaultShowMap]);

  const handleSelectCardIndex = useCallback(
    (nextIdx: number) => {
      setOfflineError(null);
      setCardIndex(nextIdx);
      onCardIndexChange?.(nextIdx);
      storyAudioEngine.selectCard(lesson, nextIdx, isSideStory);
    },
    [lesson, isSideStory, onCardIndexChange]
  );

  const handleSaveLessonOffline = async () => {
    if (!cacheSupported || isSavingOffline) return;
    setOfflineError(null);
    setIsSavingOffline(true);
    setOfflineProgress({ done: offlineStatus.cachedCount, total: lesson.cards.length });
    try {
      const result = await cacheLessonAudioOffline(lesson, (done, total) => {
        setOfflineProgress({ done, total });
      });
      const updated = await getLessonOfflineStatus(lesson);
      setOfflineStatus(updated);
      if (result.savedCount < result.totalCount && typeof navigator !== 'undefined' && !navigator.onLine) {
        setOfflineError('ఆఫ్‌లైన్ సేవ్ చేయడానికి ఇంటర్నెట్ కనెక్షన్ అవసరం.');
      }
    } finally {
      setIsSavingOffline(false);
      setOfflineProgress(null);
    }
  };

  const handleTogglePlayPause = () => {
    setOfflineError(null);
    storyAudioEngine.togglePlayPause(lesson, safeIndex, isSideStory);
  };

  const handleRewind = () => {
    storyAudioEngine.rewind(5);
  };

  const handleSeek = (nextTime: number) => {
    storyAudioEngine.seek(nextTime);
  };

  const handleCycleSpeed = () => {
    storyAudioEngine.cycleSpeed();
  };

  const handleBack = () => {
    if (safeIndex > 0) {
      handleSelectCardIndex(safeIndex - 1);
    }
  };

  const handleNext = () => {
    if (isLastCard) {
      storyAudioEngine.stop();
      onFinishStory();
    } else {
      handleSelectCardIndex(safeIndex + 1);
    }
  };

  const renderBodyWithLink = () => {
    const allLinks = [
      ...(currentCard.inlineLink ? [currentCard.inlineLink] : []),
      ...(currentCard.inlineLinks ?? []),
    ];

    if (allLinks.length === 0) {
      return t(currentCard.body);
    }

    const body = currentCard.body;
    const matches: Array<{
      start: number;
      end: number;
      label: string;
      targetStoryId: string;
    }> = [];

    for (const link of allLinks) {
      const idx = body.indexOf(link.label);
      if (idx !== -1) {
        matches.push({
          start: idx,
          end: idx + link.label.length,
          label: link.label,
          targetStoryId: link.targetStoryId,
        });
      }
    }

    if (matches.length === 0) {
      return t(body);
    }

    matches.sort((a, b) => a.start - b.start);

    const nodes: ReactNode[] = [];
    let cursor = 0;

    for (const match of matches) {
      if (match.start < cursor) continue;
      if (match.start > cursor) {
        nodes.push(t(body.slice(cursor, match.start)));
      }
      nodes.push(
        <button
          key={`${match.targetStoryId}-${match.start}`}
          type="button"
          onClick={() => {
            storyAudioEngine.stop();
            onOpenLinkedStory?.(match.targetStoryId);
          }}
          className="inline-flex items-center gap-0.5 rounded px-1 font-bold text-[#92400E] underline decoration-[#D97706] decoration-2 underline-offset-4 transition-colors hover:bg-[#F59E0B]/20 hover:text-[#1E1B4B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
        >
          <span>{t(match.label)}</span>
          <ArrowUpRight className="inline h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </button>
      );
      cursor = match.end;
    }

    if (cursor < body.length) {
      nodes.push(t(body.slice(cursor)));
    }

    return <>{nodes}</>;
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="flex flex-1 flex-col justify-between bg-[#121033] px-4 pb-6 pt-3">
      <div>
        {isSideStory && (
          <button
            type="button"
            onClick={() => {
              storyAudioEngine.stop();
              onExit();
            }}
            className="mb-2.5 flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[#F59E0B] hover:text-[#FDE68A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded-lg"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t(sideStoryBackLabel ?? 'మునుపటి పాఠానికి తిరిగి వెళ్ళండి')}</span>
          </button>
        )}

        {/* Top Story Progress Bars */}
        <div className="flex gap-1.5" aria-label={t(`కథ సంచం ${safeIndex + 1} / ${cards.length}`)}>
          {cards.map((card, idx) => (
            <div
              key={card.id}
              className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#FFFBEB]/20"
            >
              <div
                className={`h-full rounded-full transition-all duration-200 ${
                  idx <= safeIndex ? 'w-full bg-[#F59E0B]' : 'w-0 bg-[#F59E0B]'
                }`}
              />
            </div>
          ))}
        </div>

        {/* Story Header Row */}
        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#FDE68A] truncate">
              {t(
                `${lesson.name} · ${
                  currentCard.kind === 'prologue'
                    ? 'ముందుమాట'
                    : currentCard.kind === 'epilogue'
                      ? 'ముగింపు మాట'
                      : `సంచం ${safeIndex + 1}/${cards.length}`
                }`
              )}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleTogglePlayPause}
              aria-pressed={isPlaying || isLoadingAudio}
              className={`flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] whitespace-nowrap disabled:opacity-40 ${
                isPlaying || isLoadingAudio
                  ? 'border-[#F59E0B] bg-[#F59E0B] text-[#1E1B4B]'
                  : 'border-[#FFFBEB]/25 bg-[#1E1B4B] text-[#FFFBEB] hover:border-[#F59E0B]/60'
              }`}
            >
              {isLoadingAudio ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : isPlaying ? (
                <Volume2 className="h-4 w-4 animate-pulse" aria-hidden="true" />
              ) : (
                <VolumeX className="h-4 w-4" aria-hidden="true" />
              )}
              <span>
                {t(
                  isLoadingAudio
                    ? 'సిద్ధమవుతోంది...'
                    : isPlaying
                      ? 'ఆపండి'
                      : 'వినండి'
                )}
              </span>
            </button>

            <a
              href={getWhatsAppShareUrl(
                buildStoryShareText(lesson, safeIndex, t, currentCard.heading)
              )}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('వాట్సాప్‌లో పంచుకోండి')}
              title={t('వాట్సాప్‌లో పంచుకోండి')}
              className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-emerald-400/35 bg-emerald-500/15 text-emerald-300 transition-colors hover:border-emerald-400/70 hover:bg-emerald-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => {
                storyAudioEngine.stop();
                onExit();
              }}
              aria-label={t(isSideStory ? 'అరవీడు పాఠానికి వెనక్కి' : 'కథను మూసివేయండి')}
              className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-[#FFFBEB]/20 bg-[#1E1B4B] text-[#FFFBEB] hover:border-[#F59E0B]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Graphic-Novel Panel with Tap Navigation */}
        <div className="relative mt-3">
          <div>
            <StoryIllustration
              imageUrl={currentCard.imageUrl}
              svgSceneId={currentCard.svgSceneId}
              mapId={currentCard.mapId}
              showMap={showMap}
              alt={t(`${lesson.name} - ${currentCard.heading}`)}
              caption={t(currentCard.caption)}
            />
          </div>

          <div className="absolute inset-0 z-10 grid grid-cols-2">
            <button
              type="button"
              onClick={handleBack}
              disabled={safeIndex === 0}
              aria-label={t('వెనుక సంచం')}
              className="h-full w-full cursor-pointer bg-transparent focus-visible:outline-none disabled:cursor-default"
            />
            <button
              type="button"
              onClick={handleNext}
              aria-label={t(isLastCard ? 'క్విజ్‌కు వెళ్ళండి' : 'తదుపరి సంచం')}
              className="h-full w-full cursor-pointer bg-transparent focus-visible:outline-none"
            />
          </div>
        </div>

        {/* Hands-Free Telugu Audio Storytelling Player */}
        <section
          aria-label={t('తెలుగు కథ ఆడియో ప్లేయర్')}
          className="mt-3 rounded-2xl border border-[#F59E0B]/35 bg-[#1E1B4B]/90 p-3 shadow-md"
        >
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleTogglePlayPause}
                aria-label={t(isPlaying ? 'ఆడియో ఆపండి' : 'కథ వినండి')}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F59E0B] text-[#1E1B4B] shadow-md transition-transform hover:bg-[#F59E0B]/90 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFBEB]"
              >
                {isLoadingAudio ? (
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                ) : isPlaying ? (
                  <Pause className="h-5 w-5 fill-current" aria-hidden="true" />
                ) : (
                  <Play className="h-5 w-5 translate-x-0.5 fill-current" aria-hidden="true" />
                )}
              </button>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-xs font-bold text-[#FFFBEB] truncate">
                    <Headphones className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                    <span className="truncate">
                      {t(
                        isLoadingAudio
                          ? 'కథ వివరణ సిద్ధమవుతోంది...'
                          : isPlaying
                            ? 'కథ వినిపిస్తోంది · చదవాల్సిన పని లేదు'
                            : 'చదవకుండానే పూర్తి కథ వినండి'
                      )}
                    </span>
                  </span>
                  <span className="shrink-0 text-[11px] font-medium tabular-nums text-[#FDE68A]/85">
                    {formatAudioTime(currentTime)}
                    {duration > 0 ? ` / ${formatAudioTime(duration)}` : ''}
                  </span>
                </div>

                {/* Seek Bar */}
                <div className="mt-2 flex items-center gap-2">
                  <input
                    type="range"
                    min={0}
                    max={duration > 0 ? duration : 100}
                    step={0.1}
                    value={duration > 0 ? currentTime : 0}
                    disabled={duration <= 0}
                    onChange={(e) => handleSeek(Number(e.target.value))}
                    aria-label={t('ఆడియో సమయం')}
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#FFFBEB]/20 accent-[#F59E0B] disabled:cursor-default disabled:opacity-50"
                    style={{
                      background:
                        duration > 0
                          ? `linear-gradient(to right, #F59E0B ${progressPct}%, rgba(255,251,235,0.2) ${progressPct}%)`
                          : undefined,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Secondary Audio Controls */}
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#FFFBEB]/10 pt-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleRewind}
                  disabled={!isCurrentTrack && !isPlaying}
                  className="flex min-h-[30px] items-center gap-1 rounded-lg border border-[#FFFBEB]/15 bg-[#121033] px-2 text-xs font-semibold text-[#FDE68A] hover:border-[#F59E0B]/50 disabled:opacity-40"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>-5s</span>
                </button>

                <button
                  type="button"
                  onClick={handleCycleSpeed}
                  aria-label={t('వినిపించే వేగం మార్చండి')}
                  className="flex min-h-[30px] items-center rounded-lg border border-[#FFFBEB]/15 bg-[#121033] px-2 text-xs font-bold tabular-nums text-[#FDE68A] hover:border-[#F59E0B]/50"
                >
                  {playbackRate}x
                </button>

                <button
                  type="button"
                  onClick={() => storyAudioEngine.toggleAutoContinue()}
                  aria-pressed={autoContinue}
                  title={t('తర్వాతి సంచం & తర్వాతి పాఠం ఆటో-ప్లే')}
                  className={`flex min-h-[30px] items-center gap-1 rounded-lg border px-2 text-xs font-semibold transition-colors ${
                    autoContinue
                      ? 'border-[#F59E0B]/60 bg-[#F59E0B]/15 text-[#FDE68A]'
                      : 'border-[#FFFBEB]/15 bg-[#121033] text-[#FFFBEB]/60 hover:text-[#FFFBEB]'
                  }`}
                >
                  <SkipForward className="h-3 w-3" aria-hidden="true" />
                  <span>{t('ఆటో-ప్లే')}</span>
                </button>

                {cacheSupported && (
                  <button
                    type="button"
                    onClick={handleSaveLessonOffline}
                    disabled={isSavingOffline}
                    aria-label={t(
                      offlineStatus.isComplete
                        ? 'ఈ పాఠం ఆఫ్‌లైన్ వినడానికి సిద్ధంగా ఉంది'
                        : 'ఈ పాఠం ఆడియోను ఆఫ్‌లైన్ కోసం సేవ్ చేయండి'
                    )}
                    className={`flex min-h-[30px] items-center gap-1 rounded-lg border px-2 text-xs font-semibold transition-colors ${
                      offlineStatus.isComplete
                        ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300'
                        : 'border-[#FFFBEB]/15 bg-[#121033] text-[#FDE68A]/90 hover:border-[#F59E0B]/50'
                    }`}
                  >
                    {isSavingOffline ? (
                      <>
                        <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
                        <span className="tabular-nums">
                          {offlineProgress
                            ? `${offlineProgress.done}/${offlineProgress.total}`
                            : t('సేవ్...')}
                        </span>
                      </>
                    ) : offlineStatus.isComplete ? (
                      <>
                        <CheckCircle2 className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                        <span>{t('ఆఫ్‌లైన్ సిద్ధం')}</span>
                      </>
                    ) : (
                      <>
                        <Download className="h-3 w-3 text-[#F59E0B]" aria-hidden="true" />
                        <span>{t('ఆఫ్‌లైన్')}</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => storyAudioEngine.toggleListenOnlyMode()}
                aria-pressed={listenOnlyMode}
                className="text-xs font-semibold text-[#FDE68A]/85 underline decoration-[#F59E0B]/50 underline-offset-4 hover:text-[#FFFBEB]"
              >
                {t(listenOnlyMode ? 'వచనం చూపించు' : 'వచనం దాచు')}
              </button>
            </div>

            {upNextCountdown !== null && upNextLesson && (
              <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl border border-[#F59E0B]/55 bg-[#121033] px-3 py-2">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#F59E0B] tabular-nums">
                    {t(`తర్వాతి పాఠం ${upNextCountdown} సె.లో ప్రారంభమవుతుంది`)}
                  </p>
                  <p className="truncate text-sm font-bold text-[#FFFBEB]">
                    {t(upNextLesson.name)}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => storyAudioEngine.playUpNextNow()}
                    className="rounded-lg bg-[#F59E0B] px-2.5 py-1 text-xs font-bold text-[#1E1B4B] hover:bg-[#F59E0B]/90"
                  >
                    {t('ఇప్పుడే')}
                  </button>
                  <button
                    type="button"
                    onClick={() => storyAudioEngine.cancelUpNext()}
                    className="rounded-lg border border-[#FFFBEB]/20 px-2 py-1 text-xs font-semibold text-[#FFFBEB]/80 hover:border-[#F59E0B]/50"
                  >
                    {t('ఆపండి')}
                  </button>
                </div>
              </div>
            )}

            {audioError && (
              <div className="mt-2 flex items-center justify-between gap-2 rounded-lg border border-red-400/30 bg-red-950/40 px-2.5 py-1.5 text-xs text-red-200">
                <span>{t(audioError)}</span>
                <button
                  type="button"
                  onClick={() => {
                    setOfflineError(null);
                    storyAudioEngine.retry();
                  }}
                  className="shrink-0 rounded bg-[#F59E0B] px-2 py-0.5 text-xs font-bold text-[#1E1B4B]"
                >
                  {t('మళ్ళీ')}
                </button>
              </div>
            )}
        </section>

        {/* Scene / Geographical Ruling Area Map Switcher */}
        {currentCard.mapId && (
          <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl border border-[#F59E0B]/25 bg-[#1E1B4B]/70 px-3 py-1.5">
            <span className="text-xs font-medium text-[#FDE68A]/85">
              {t(
                showMap
                  ? currentCard.mapId.startsWith('battle-')
                    ? 'యుద్ధ & సరిహద్దు రాజ్యాల పటం'
                    : 'పాలనా ప్రాంత పటం'
                  : 'చారిత్రక దృశ్యం'
              )}
            </span>
            <div
              role="group"
              aria-label={t('దృశ్యం లేదా రాజ్య పటం ఎంపిక')}
              className="inline-flex items-center rounded-lg border border-[#F59E0B]/35 bg-[#121033] p-0.5"
            >
              <button
                type="button"
                onClick={() => setShowMap(false)}
                aria-pressed={!showMap}
                className={`flex min-h-[28px] items-center gap-1 rounded-md px-2.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
                  !showMap
                    ? 'bg-[#F59E0B] text-[#1E1B4B]'
                    : 'text-[#FDE68A]/80 hover:text-[#FFFBEB]'
                }`}
              >
                <ImageIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>{t('దృశ్యం')}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowMap(true)}
                aria-pressed={showMap}
                className={`flex min-h-[28px] items-center gap-1 rounded-md px-2.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
                  showMap
                    ? 'bg-[#F59E0B] text-[#1E1B4B]'
                    : 'text-[#FDE68A]/80 hover:text-[#FFFBEB]'
                }`}
              >
                <MapIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>{t('రాజ్య పటం')}</span>
              </button>
            </div>
          </div>
        )}

        {/* Chapter Thumbnail Strip */}
        {cards.length > 1 && (
          <nav
            aria-label={t('అధ్యాయాల చిత్ర సూచిక')}
            className="mt-3 flex gap-2 overflow-x-auto pb-1"
          >
            {cards.map((card, idx) => (
              <ChapterThumbnailButton
                key={card.id}
                card={card}
                index={idx}
                isActive={idx === safeIndex}
                onSelect={() => {
                  handleSelectCardIndex(idx);
                }}
              />
            ))}
          </nav>
        )}

        {/* Warm Parchment Storytelling Card */}
        {listenOnlyMode ? (
          <article className="parchment-surface mt-4 rounded-2xl border border-[#F59E0B]/50 px-4 py-3 text-[#1E1B4B] shadow-lg">
            {currentCard.kind && (
              <p className="mb-1 text-xs font-bold tracking-wide text-[#92400E]">
                {t(currentCard.kind === 'prologue' ? 'ముందుమాట · కథలోకి అడుగు' : 'ముగింపు మాట · చరిత్ర మిగిల్చిన ముద్ర')}
              </p>
            )}
            <h2 className="font-display-te text-lg font-semibold leading-snug text-[#1E1B4B]">
              {t(currentCard.heading)}
            </h2>
          </article>
        ) : (
          <article className="parchment-surface mt-4 rounded-2xl border border-[#F59E0B]/50 p-4 text-[#1E1B4B] shadow-lg">
            {currentCard.kind && (
              <p className="mb-1.5 text-xs font-bold tracking-wide text-[#92400E]">
                {t(currentCard.kind === 'prologue' ? 'ముందుమాట · కథలోకి అడుగు' : 'ముగింపు మాట · చరిత్ర మిగిల్చిన ముద్ర')}
              </p>
            )}
            <h2 className="font-display-te text-lg font-semibold leading-snug text-[#1E1B4B]">
              {t(currentCard.heading)}
            </h2>
            <p className="font-story-body mt-2 whitespace-pre-line text-[length:var(--story-body-size,15px)] leading-[1.78] text-[#1E1B4B]/90">
              {renderBodyWithLink()}
            </p>
            {currentCard.inlineLink && (
              <p className="mt-2.5 text-xs font-medium text-[#92400E]">
                {t(`పూర్తి యుద్ధ కథ చదవడానికి పైనున్న "${currentCard.inlineLink.label}" లింక్‌పై నొక్కండి.`)}
              </p>
            )}
          </article>
        )}

        {/* Connected Next Story Handoff on Epilogue */}
        {currentCard.kind === 'epilogue' &&
          !isSideStory &&
          connectedStories.length > 0 &&
          onJumpToLesson && (
            <section
              aria-label={t('తర్వాతి కథ వినండి')}
              className="mt-4 rounded-2xl border border-[#F59E0B]/40 bg-[#1E1B4B]/90 p-3 shadow-md"
            >
              <div className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#F59E0B]">
                <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{t('తర్వాతి కథ వినండి · ఇక్కడి నుండి కొనసాగించండి')}</span>
              </div>

              <div className="mt-2.5 space-y-2">
                {connectedStories.map(({ lesson: targetLesson, reason }) => (
                  <button
                    key={targetLesson.id}
                    type="button"
                    onClick={() => {
                      const shouldContinueAudio =
                        audioState.isPlaying ||
                        audioState.isWanted ||
                        audioState.upNextCountdown !== null;
                      if (shouldContinueAudio) {
                        storyAudioEngine.startLesson(targetLesson, 0, false);
                      } else {
                        storyAudioEngine.stop();
                      }
                      onJumpToLesson(targetLesson, { autoPlay: shouldContinueAudio });
                    }}
                    className="group flex w-full items-center gap-3 rounded-xl border border-[#FFFBEB]/15 bg-[#121033]/90 p-2.5 text-left transition-all hover:border-[#F59E0B]/70 hover:bg-[#121033] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                  >
                    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-[#F59E0B]/35 bg-[#1E1B4B]">
                      {targetLesson.portraitUrl ? (
                        <img
                          src={targetLesson.portraitUrl}
                          alt={t(targetLesson.name)}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-top"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <Crown className="h-5 w-5 text-[#F59E0B]" aria-hidden="true" />
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium leading-normal text-[#FDE68A]/90 line-clamp-1">
                        {t(reason)}
                      </p>
                      <p className="font-display-te mt-0.5 text-sm font-bold leading-snug text-[#FFFBEB] line-clamp-1">
                        {t(targetLesson.name)}
                      </p>
                    </div>

                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F59E0B] text-[#1E1B4B] shadow-sm transition-transform group-hover:translate-x-0.5">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}
        {/* Epilogue WhatsApp Share Bar */}
        {currentCard.kind === 'epilogue' && (
          <EpilogueShareStrip
            shareText={buildStoryShareText(lesson, 0, t)}
            t={t}
          />
        )}
      </div>

      {/* Bottom Thumb-Zone Controls */}
      <div className="mt-5 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={handleBack}
          disabled={safeIndex === 0}
          className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#FFFBEB]/25 bg-[#1E1B4B] px-4 py-2.5 text-sm font-semibold text-[#FFFBEB] transition-colors hover:border-[#F59E0B]/60 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t('వెనుకకు')}</span>
        </button>

        <button
          type="button"
          onClick={handleNext}
          className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-4 py-2.5 text-sm font-bold text-[#1E1B4B] shadow-md transition-transform active:scale-[0.98] hover:bg-[#F59E0B]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFBEB]"
        >
          <span>{t(isLastCard ? 'క్విజ్‌కు వెళ్ళండి' : 'తదుపరి')}</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
