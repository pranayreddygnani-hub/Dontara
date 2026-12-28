import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, Award, Home, Share2, Shield, Sparkles } from 'lucide-react';
import { ALL_CHARITRA_LESSONS, CHARITRA_SECTIONS } from './charitra/sections';
import { getConnectedNextStories } from './charitra/connectedStories';
import { TOPPURU_WAR_STORY } from './charitra/toppuruWar';
import { RulerLesson, UserProgress } from './types';
import { loadProgress, resetProgressStorage, saveProgress } from './utils/storage';
import { buildQuizShareText, getWhatsAppShareUrl } from './utils/share';
import { storyAudioEngine } from './utils/audioSession';
import { Header } from './components/Header';
import { HomePath } from './components/HomePath';
import { StoryPlayer } from './components/StoryPlayer';
import { QuizView } from './components/QuizView';
import { HolographicCard } from './components/HolographicCard';
import { CollectorVault } from './components/CollectorVault';
import { OfflineIndicator } from './components/OfflineIndicator';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ScriptProvider, useScript } from './context/ScriptContext';
import { trackEpisodeComplete, trackStoryOpen, trackVisit } from './utils/analytics';

type AppScreen = 'home' | 'story' | 'quiz' | 'unlock' | 'vault' | 'analytics';

const LINKED_STORIES: Record<string, RulerLesson> = {
  'toppuru-war-story': TOPPURU_WAR_STORY,
};

const NAV_STORAGE_KEY = 'charitra_nav_state_v1';

interface PersistedNavState {
  screen: AppScreen;
  lessonId: string | null;
  cardIndex: number;
  openFolderIds?: Record<string, boolean>;
  activeSlideByFolder?: Record<string, number | null>;
}

function findLessonById(lessonId: string | null | undefined): RulerLesson | null {
  if (!lessonId) return null;
  return LINKED_STORIES[lessonId] ?? ALL_CHARITRA_LESSONS.find((l) => l.id === lessonId) ?? null;
}

function getFolderStateForLesson(lesson: RulerLesson | null): {
  openFolderIds: Record<string, boolean>;
  activeSlideByFolder: Record<string, number | null>;
} {
  if (!lesson) return { openFolderIds: {}, activeSlideByFolder: {} };
  const section = CHARITRA_SECTIONS.find((sec) => sec.lessons.some((l) => l.id === lesson.id));
  if (!section) return { openFolderIds: {}, activeSlideByFolder: {} };
  const siblings = CHARITRA_SECTIONS.filter((sec) => sec.folderId === section.folderId);
  const sectionIdx = siblings.findIndex((sec) => sec.id === section.id);
  return {
    openFolderIds: { [section.folderId]: true },
    activeSlideByFolder:
      siblings.length > 1 && sectionIdx >= 0 ? { [section.folderId]: sectionIdx } : {},
  };
}

function parseNavFromHash(hash: string): PersistedNavState | null {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) return null;
  const parts = cleaned.split('/').map(decodeURIComponent);
  if (parts[0] === 'story' && parts[1]) {
    const lesson = findLessonById(parts[1]);
    if (!lesson) return null;
    const rawIdx = Number.parseInt(parts[2] ?? '0', 10);
    const cardIndex = Number.isFinite(rawIdx)
      ? Math.max(0, Math.min(rawIdx, Math.max(0, lesson.cards.length - 1)))
      : 0;
    return { screen: 'story', lessonId: lesson.id, cardIndex };
  }
  if (parts[0] === 'quiz' && parts[1]) {
    const lesson = findLessonById(parts[1]);
    if (!lesson) return null;
    return { screen: 'quiz', lessonId: lesson.id, cardIndex: 0 };
  }
  if (parts[0] === 'vault') {
    return { screen: 'vault', lessonId: null, cardIndex: 0 };
  }
  if (parts[0] === 'analytics') {
    return { screen: 'analytics', lessonId: null, cardIndex: 0 };
  }
  if (parts[0] === 'home') {
    return { screen: 'home', lessonId: null, cardIndex: 0 };
  }
  return null;
}

function loadInitialNavState(): {
  screen: AppScreen;
  activeLesson: RulerLesson | null;
  activeCardIndex: number;
  openFolderIds: Record<string, boolean>;
  activeSlideByFolder: Record<string, number | null>;
} {
  if (typeof window !== 'undefined') {
    const queryParams = new URLSearchParams(window.location.search);
    if (queryParams.get('analytics') === '1') {
      return {
        screen: 'analytics',
        activeLesson: null,
        activeCardIndex: 0,
        openFolderIds: {},
        activeSlideByFolder: {},
      };
    }
    const fromHash = parseNavFromHash(window.location.hash);
    if (fromHash) {
      const lesson = findLessonById(fromHash.lessonId);
      const folderState = getFolderStateForLesson(lesson);
      return {
        screen: fromHash.screen,
        activeLesson: lesson,
        activeCardIndex: fromHash.cardIndex,
        openFolderIds: folderState.openFolderIds,
        activeSlideByFolder: folderState.activeSlideByFolder,
      };
    }
    try {
      const raw = window.sessionStorage.getItem(NAV_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as PersistedNavState;
        const lesson = findLessonById(parsed.lessonId);
        const validScreen: AppScreen =
          (parsed.screen === 'story' || parsed.screen === 'quiz') && !lesson
            ? 'home'
            : parsed.screen === 'unlock'
              ? 'home'
              : parsed.screen || 'home';
        const maxCard = lesson ? Math.max(0, lesson.cards.length - 1) : 0;
        const cardIndex = Math.max(0, Math.min(parsed.cardIndex || 0, maxCard));
        const fallbackFolders = getFolderStateForLesson(lesson);
        return {
          screen: validScreen,
          activeLesson: lesson,
          activeCardIndex: cardIndex,
          openFolderIds: parsed.openFolderIds ?? fallbackFolders.openFolderIds,
          activeSlideByFolder: parsed.activeSlideByFolder ?? fallbackFolders.activeSlideByFolder,
        };
      }
    } catch {
      // Ignore storage read errors
    }
  }
  return {
    screen: 'home',
    activeLesson: null,
    activeCardIndex: 0,
    openFolderIds: {},
    activeSlideByFolder: {},
  };
}

function AppContent() {
  const { t } = useScript();
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const initialNavRef = useRef<ReturnType<typeof loadInitialNavState> | null>(null);
  if (!initialNavRef.current) {
    initialNavRef.current = loadInitialNavState();
  }
  const [screen, setScreen] = useState<AppScreen>(initialNavRef.current.screen);
  const [openFolderIds, setOpenFolderIds] = useState<Record<string, boolean>>(
    initialNavRef.current.openFolderIds
  );
  const [activeSlideByFolder, setActiveSlideByFolder] = useState<Record<string, number | null>>(
    initialNavRef.current.activeSlideByFolder
  );
  const homeScrollYRef = useRef(0);
  const shouldRestoreHomeScrollRef = useRef(false);
  const [activeLesson, setActiveLesson] = useState<RulerLesson | null>(
    initialNavRef.current.activeLesson
  );
  const [activeCardIndex, setActiveCardIndex] = useState(initialNavRef.current.activeCardIndex);
  const [parentLessonState, setParentLessonState] = useState<{
    lesson: RulerLesson;
    cardIndex: number;
  } | null>(null);
  const [lastQuizResult, setLastQuizResult] = useState<{
    score: number;
    earnedXp: number;
    isFirstUnlock: boolean;
  } | null>(null);

  useEffect(() => {
    trackVisit();
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const payload: PersistedNavState = {
        screen: screen === 'unlock' ? 'home' : screen,
        lessonId: activeLesson?.id ?? null,
        cardIndex: activeCardIndex,
        openFolderIds,
        activeSlideByFolder,
      };
      window.sessionStorage.setItem(NAV_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage write errors
    }

    const nextHash =
      screen === 'story' && activeLesson
        ? `#story/${encodeURIComponent(activeLesson.id)}/${activeCardIndex}`
        : screen === 'quiz' && activeLesson
          ? `#quiz/${encodeURIComponent(activeLesson.id)}`
          : screen === 'vault'
            ? '#vault'
            : screen === 'analytics'
              ? '#analytics'
              : '';

    if (window.location.hash !== nextHash) {
      window.history.replaceState(
        null,
        '',
        nextHash || window.location.pathname + window.location.search
      );
    }
  }, [screen, activeLesson, activeCardIndex, openFolderIds, activeSlideByFolder]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleHashChange = () => {
      const parsed = parseNavFromHash(window.location.hash);
      if (!parsed) return;
      const lesson = findLessonById(parsed.lessonId);
      if ((parsed.screen === 'story' || parsed.screen === 'quiz') && lesson) {
        if (parsed.screen === 'quiz') {
          storyAudioEngine.stop();
        }
        const folderState = getFolderStateForLesson(lesson);
        setOpenFolderIds((prev) => ({ ...prev, ...folderState.openFolderIds }));
        setActiveSlideByFolder((prev) => ({ ...prev, ...folderState.activeSlideByFolder }));
        setParentLessonState(null);
        setActiveLesson(lesson);
        setActiveCardIndex(parsed.cardIndex);
        setScreen(parsed.screen);
      } else if (parsed.screen === 'vault' || parsed.screen === 'home' || parsed.screen === 'analytics') {
        storyAudioEngine.stop();
        setScreen(parsed.screen);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Sync UI whenever the standalone background audio engine advances cards or lessons
  // (even while Chrome is minimized or the phone screen is locked)
  useEffect(() => {
    storyAudioEngine.setNavigationHandler((nextLesson, nextCardIndex) => {
      const folderState = getFolderStateForLesson(nextLesson);
      setOpenFolderIds((prev) => ({ ...prev, ...folderState.openFolderIds }));
      setActiveSlideByFolder((prev) => ({ ...prev, ...folderState.activeSlideByFolder }));
      setParentLessonState(null);
      setActiveLesson(nextLesson);
      setActiveCardIndex(nextCardIndex);
      setScreen('story');
    });
    return () => {
      storyAudioEngine.setNavigationHandler(null);
    };
  }, []);

  useLayoutEffect(() => {
    if (screen !== 'home' || !shouldRestoreHomeScrollRef.current) return;
    shouldRestoreHomeScrollRef.current = false;

    if (typeof window === 'undefined') return;
    const targetY = homeScrollYRef.current;
    window.scrollTo({ top: targetY, behavior: 'auto' });

    const rafId = window.requestAnimationFrame(() => {
      window.scrollTo({ top: targetY, behavior: 'auto' });
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [screen]);

  const handleToggleFolder = (folderId: string) => {
    setOpenFolderIds((prev) => {
      const nextOpen = !prev[folderId];
      if (!nextOpen) {
        setActiveSlideByFolder((slides) => ({
          ...slides,
          [folderId]: null,
        }));
      }
      return {
        ...prev,
        [folderId]: nextOpen,
      };
    });
  };

  const handleChangeActiveSlide = (folderId: string, slideIdx: number | null) => {
    setActiveSlideByFolder((prev) => {
      if ((prev[folderId] ?? null) === slideIdx) return prev;
      return {
        ...prev,
        [folderId]: slideIdx,
      };
    });
  };

  const ensureLessonFolderOpen = (lesson: RulerLesson) => {
    const section = CHARITRA_SECTIONS.find((sec) =>
      sec.lessons.some((l) => l.id === lesson.id)
    );
    if (!section) return;

    const siblings = CHARITRA_SECTIONS.filter(
      (sec) => sec.folderId === section.folderId
    );
    const sectionIdx = siblings.findIndex((sec) => sec.id === section.id);

    setOpenFolderIds((prev) =>
      prev[section.folderId] ? prev : { ...prev, [section.folderId]: true }
    );
    if (siblings.length > 1 && sectionIdx >= 0) {
      setActiveSlideByFolder((prev) =>
        prev[section.folderId] === sectionIdx
          ? prev
          : { ...prev, [section.folderId]: sectionIdx }
      );
    }
  };

  const returnToHome = () => {
    storyAudioEngine.stop();
    shouldRestoreHomeScrollRef.current = true;
    setScreen('home');
  };

  const activeSection = activeLesson
    ? CHARITRA_SECTIONS.find((section) =>
        section.lessons.some((lesson) => lesson.id === activeLesson.id)
      )
    : undefined;

  const connectedNextStories = activeLesson
    ? getConnectedNextStories(activeLesson.id)
    : [];

  const nextLessonInModule = (() => {
    if (connectedNextStories.length > 0) {
      return connectedNextStories[0].lesson;
    }
    if (!activeSection || !activeLesson) return null;
    const currentIdx = activeSection.lessons.findIndex(
      (lesson) => lesson.id === activeLesson.id
    );
    if (currentIdx === -1 || currentIdx + 1 >= activeSection.lessons.length) {
      return null;
    }
    return activeSection.lessons[currentIdx + 1];
  })();

  const nextLessonReason = connectedNextStories[0]?.reason;

  const handleSelectLesson = (lesson: RulerLesson, options?: { autoPlay?: boolean }) => {
    if (screen === 'home' && typeof window !== 'undefined') {
      homeScrollYRef.current = window.scrollY;
    }
    if (options?.autoPlay) {
      const snap = storyAudioEngine.getSnapshot();
      if (!(snap.isWanted && snap.lessonId === lesson.id)) {
        storyAudioEngine.startLesson(lesson, 0, false);
      }
    } else {
      storyAudioEngine.stop();
    }
    ensureLessonFolderOpen(lesson);
    setParentLessonState(null);
    setActiveLesson(lesson);
    setActiveCardIndex(0);
    setScreen('story');
    trackStoryOpen(lesson.id);
    if (typeof window !== 'undefined' && !document.hidden) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleOpenLinkedStory = (storyId: string) => {
    const target =
      LINKED_STORIES[storyId] ?? ALL_CHARITRA_LESSONS.find((lesson) => lesson.id === storyId);
    if (!target || !activeLesson) return;

    storyAudioEngine.stop();
    setParentLessonState({
      lesson: activeLesson,
      cardIndex: activeCardIndex,
    });
    setActiveLesson(target);
    setActiveCardIndex(0);
    setScreen('story');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleExitStory = () => {
    storyAudioEngine.stop();
    if (parentLessonState) {
      setActiveLesson(parentLessonState.lesson);
      setActiveCardIndex(parentLessonState.cardIndex);
      setParentLessonState(null);
      setScreen('story');
      return;
    }
    returnToHome();
  };

  const handleFinishStory = () => {
    storyAudioEngine.stop();
    setScreen('quiz');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleCompleteQuiz = (score: number) => {
    if (!activeLesson) return;
    trackEpisodeComplete(activeLesson.id);

    const isSideStory = Boolean(parentLessonState);

    if (isSideStory && parentLessonState) {
      const alreadyDone = progress.completedLessonIds.includes(activeLesson.id);
      const isModuleLesson = ALL_CHARITRA_LESSONS.some((l) => l.id === activeLesson.id);
      const earnedXp = alreadyDone ? 0 : isModuleLesson ? 50 : 25;
      const nextUnlocked =
        isModuleLesson && !progress.unlockedCardIds.includes(activeLesson.id)
          ? [...progress.unlockedCardIds, activeLesson.id]
          : progress.unlockedCardIds;
      const updated: UserProgress = {
        ...progress,
        xp: progress.xp + earnedXp,
        completedLessonIds: alreadyDone
          ? progress.completedLessonIds
          : [...progress.completedLessonIds, activeLesson.id],
        unlockedCardIds: nextUnlocked,
        quizBestScores: {
          ...progress.quizBestScores,
          [activeLesson.id]: Math.max(progress.quizBestScores[activeLesson.id] ?? 0, score),
        },
      };
      setProgress(updated);
      saveProgress(updated);
      // Return seamlessly to the parent story right where user clicked the link
      setActiveLesson(parentLessonState.lesson);
      setActiveCardIndex(parentLessonState.cardIndex);
      setParentLessonState(null);
      setScreen('story');
      return;
    }

    const alreadyCompleted = progress.completedLessonIds.includes(activeLesson.id);
    const earnedXp = alreadyCompleted ? 0 : 50;

    const nextCompleted = alreadyCompleted
      ? progress.completedLessonIds
      : [...progress.completedLessonIds, activeLesson.id];

    const nextUnlocked = progress.unlockedCardIds.includes(activeLesson.id)
      ? progress.unlockedCardIds
      : [...progress.unlockedCardIds, activeLesson.id];

    const prevBest = progress.quizBestScores[activeLesson.id] ?? 0;

    const updated: UserProgress = {
      ...progress,
      xp: progress.xp + earnedXp,
      completedLessonIds: nextCompleted,
      unlockedCardIds: nextUnlocked,
      quizBestScores: {
        ...progress.quizBestScores,
        [activeLesson.id]: Math.max(prevBest, score),
      },
    };

    setProgress(updated);
    saveProgress(updated);
    setLastQuizResult({
      score,
      earnedXp,
      isFirstUnlock: !alreadyCompleted,
    });
    setScreen('unlock');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleResetProgress = () => {
    storyAudioEngine.stop();
    const fresh = resetProgressStorage();
    setProgress(fresh);
    setActiveLesson(null);
    setActiveCardIndex(0);
    setParentLessonState(null);
    setLastQuizResult(null);
    setOpenFolderIds({});
    setActiveSlideByFolder({});
    homeScrollYRef.current = 0;
    shouldRestoreHomeScrollRef.current = false;
    setScreen('home');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  return (
    <div className="min-h-screen w-full bg-slate-950 flex justify-center">
      {/* Centered 430px Mobile Viewport Container */}
      <div className="relative flex min-h-screen w-full max-w-[430px] flex-col bg-[#1E1B4B] shadow-2xl shadow-black/80 sm:border-x sm:border-[#F59E0B]/20">
        <Header
          xp={progress.xp}
          unlockedCount={progress.unlockedCardIds.length}
          totalCount={ALL_CHARITRA_LESSONS.length}
          onOpenVault={() => {
            storyAudioEngine.stop();
            if (screen === 'home' && typeof window !== 'undefined') {
              homeScrollYRef.current = window.scrollY;
            }
            setParentLessonState(null);
            setScreen('vault');
            if (typeof window !== 'undefined') {
              window.scrollTo({ top: 0, behavior: 'auto' });
            }
          }}
          onGoHome={() => {
            setParentLessonState(null);
            if (screen === 'home') {
              if (typeof window !== 'undefined') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
              return;
            }
            returnToHome();
          }}
          onOpenAnalytics={() => {
            storyAudioEngine.stop();
            setParentLessonState(null);
            setScreen('analytics');
            if (typeof window !== 'undefined') {
              window.scrollTo({ top: 0, behavior: 'auto' });
            }
          }}
        />

        {screen === 'home' && (
          <HomePath
            sections={CHARITRA_SECTIONS}
            completedIds={progress.completedLessonIds}
            streak={progress.streak}
            openFolderIds={openFolderIds}
            activeSlideByFolder={activeSlideByFolder}
            onToggleFolder={handleToggleFolder}
            onChangeActiveSlide={handleChangeActiveSlide}
            onSelectLesson={handleSelectLesson}
          />
        )}

        {screen === 'story' && activeLesson && (
          <StoryPlayer
            key={activeLesson.id}
            lesson={activeLesson}
            initialCardIndex={activeCardIndex}
            isSideStory={Boolean(parentLessonState)}
            sideStoryBackLabel={
              parentLessonState
                ? parentLessonState.lesson.id === 'vjn-aravidu-ep2'
                  ? 'అరవీడు ఎపిసోడ్‌కు తిరిగి వెళ్ళండి'
                  : `${parentLessonState.lesson.name} — తిరిగి వెళ్ళండి`
                : undefined
            }
            connectedStories={connectedNextStories}
            onCardIndexChange={setActiveCardIndex}
            onOpenLinkedStory={handleOpenLinkedStory}
            onJumpToLesson={handleSelectLesson}
            onExit={handleExitStory}
            onFinishStory={handleFinishStory}
          />
        )}

        {screen === 'quiz' && activeLesson && (
          <QuizView
            key={activeLesson.id}
            lesson={activeLesson}
            onBackToStory={() => setScreen('story')}
            onExit={handleExitStory}
            onCompleteQuiz={handleCompleteQuiz}
          />
        )}

        {screen === 'unlock' && activeLesson && lastQuizResult && (
          <main className="flex flex-1 flex-col justify-between bg-[#0F172A] px-4 pb-8 pt-5">
            <div>
              <div className="text-center">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F59E0B]">
                  <Award className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {t(
                      lastQuizResult.isFirstUnlock
                        ? 'కొత్త వీర కార్డు తెరుచుకుంది!'
                        : 'పాఠం పునశ్చరణ పూర్తయింది!'
                    )}
                  </span>
                </div>

                <h1 className="font-display-te mt-1 text-xl font-semibold text-[#FFFBEB]">
                  {t(activeLesson.name)}
                </h1>

                <p className="mt-1 text-xs text-[#FDE68A] tabular-nums">
                  {t('క్విజ్ స్కోరు')}: {lastQuizResult.score}/{activeLesson.quiz.length}
                  {lastQuizResult.earnedXp > 0 ? (
                    <span className="ml-2 inline-flex items-center gap-1 font-bold text-[#F59E0B]">
                      · <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> +{lastQuizResult.earnedXp} XP
                    </span>
                  ) : (
                    <span className="ml-2 text-[#FFFBEB]/65">
                      · {t('కార్డు ఇప్పటికే మీ పెట్టెలో ఉంది')}
                    </span>
                  )}
                </p>
              </div>

              <div className="mt-4">
                <HolographicCard lesson={activeLesson} />
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <p className="text-center text-xs font-medium text-[#FDE68A]/85">
                {t(
                  nextLessonInModule
                    ? nextLessonReason
                      ? `తర్వాతి కథ: ${nextLessonInModule.name} (${nextLessonReason})`
                      : `తర్వాతి పాఠం (${activeSection?.title}): ${nextLessonInModule.name}`
                    : `${activeSection?.title ?? 'ఈ మాడ్యూల్'}లోని అన్ని పాఠాలు పూర్తయ్యాయి!`
                )}
              </p>

              <a
                href={getWhatsAppShareUrl(
                  buildQuizShareText(
                    activeLesson,
                    lastQuizResult.score,
                    activeLesson.quiz.length,
                    t
                  )
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/45 bg-emerald-500/15 px-4 py-2.5 text-xs font-bold text-emerald-200 transition-colors hover:border-emerald-400/80 hover:bg-emerald-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <Share2 className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                <span>{t('వాట్సాప్‌లో స్కోరు & కథను పంచుకోండి')}</span>
              </a>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setScreen('vault')}
                  className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#F59E0B]/50 bg-[#1E1B4B] px-3 py-2.5 text-xs font-bold text-[#FFFBEB] hover:bg-[#1E1B4B]/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                >
                  <Shield className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                  <span>{t('సేకరణ పెట్టె')}</span>
                </button>

                {nextLessonInModule ? (
                  <button
                    type="button"
                    onClick={() => handleSelectLesson(nextLessonInModule)}
                    className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-3 py-2.5 text-xs font-bold text-[#1E1B4B] shadow-lg active:scale-[0.98] hover:bg-[#F59E0B]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFBEB]"
                  >
                    <span>{t('తదుపరి పాఠం')}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={returnToHome}
                    className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-3 py-2.5 text-xs font-bold text-[#1E1B4B] shadow-lg active:scale-[0.98] hover:bg-[#F59E0B]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFBEB]"
                  >
                    <Home className="h-4 w-4" aria-hidden="true" />
                    <span>{t('హోమ్‌కు వెళ్ళండి')}</span>
                  </button>
                )}
              </div>
            </div>
          </main>
        )}

        {screen === 'vault' && (
          <CollectorVault
            sections={CHARITRA_SECTIONS}
            unlockedCardIds={progress.unlockedCardIds}
            xp={progress.xp}
            onBackHome={returnToHome}
            onResetProgress={handleResetProgress}
          />
        )}

        {screen === 'analytics' && (
          <AnalyticsDashboard onBackHome={returnToHome} />
        )}

        <OfflineIndicator />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ScriptProvider>
        <AppContent />
      </ScriptProvider>
    </ErrorBoundary>
  );
}
