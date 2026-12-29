import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Crown,
  Play,
  Search,
  X,
} from 'lucide-react';
import { CharitraSection, FOLDER_METADATA } from '../charitra/sections';
import { RulerLesson } from '../types';
import { useScript } from '../context/ScriptContext';
import { buildLessonSearchIndex, searchLessons } from '../utils/lessonSearch';

const QUICK_SEARCH_SUGGESTIONS = [
  'కాకతీయ',
  'విజయనగరం',
  'తెలుగు',
  'రామప్ప',
  'ఐన్‌స్టీన్',
  'రోమ్',
];

interface HomePathProps {
  sections: CharitraSection[];
  completedIds: string[];
  streak: number;
  openFolderIds: Record<string, boolean>;
  activeSlideByFolder: Record<string, number | null>;
  onToggleFolder: (folderId: string) => void;
  onChangeActiveSlide: (folderId: string, slideIdx: number | null) => void;
  onSelectLesson: (lesson: RulerLesson) => void;
}

function ModuleThumbnail({
  src,
  alt,
  sizeClass,
}: {
  src: string;
  alt: string;
  sizeClass: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex shrink-0 items-center justify-center rounded-xl border border-[#F59E0B]/40 bg-gradient-to-br from-[#1E1B4B] to-[#312E81] ${sizeClass}`}
      >
        <Crown className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div
      className={`shrink-0 overflow-hidden rounded-xl border border-[#F59E0B]/40 bg-[#1E1B4B] ${sizeClass}`}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover object-top"
      />
    </div>
  );
}

interface FolderDropdownCardProps {
  folderId: string;
  folderLabel: string;
  subtitle: string;
  coverImageUrl: string;
  coverPositionClass?: string;
  sectionCount: number;
  completedCount: number;
  lessonCount: number;
  isOpen: boolean;
  onToggle: () => void;
}

function FolderDropdownCard({
  folderLabel,
  subtitle,
  coverImageUrl,
  coverPositionClass = 'object-center',
  sectionCount,
  completedCount,
  lessonCount,
  isOpen,
  onToggle,
}: FolderDropdownCardProps) {
  const { t } = useScript();
  const [coverFailed, setCoverFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      className={`group relative flex min-h-[164px] w-full flex-col justify-end overflow-hidden rounded-2xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
        isOpen
          ? 'border-[#F59E0B] ring-1 ring-[#F59E0B]/50 shadow-xl shadow-[#F59E0B]/15'
          : 'border-[#F59E0B]/50 hover:border-[#F59E0B] shadow-lg shadow-black/40'
      }`}
    >
      {/* Exterior Cover Image */}
      {coverImageUrl && !coverFailed ? (
        <img
          src={coverImageUrl}
          alt={t(folderLabel)}
          referrerPolicy="no-referrer"
          onError={() => setCoverFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover ${coverPositionClass} transition-transform duration-300 group-hover:scale-[1.02]`}
        />
      ) : (
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#1E1B4B] via-[#312E81] to-[#121033]"
          aria-hidden="true"
        />
      )}

      {/* Measured Bottom-Weighted Contrast Scrim */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/70 via-45% to-transparent"
        aria-hidden="true"
      />

      {/* Bottom Row: Title, Unboxed Counts, and Subtitle */}
      <div className="relative z-10">
        <p className="text-xs font-medium tracking-wide text-[#FDE68A]/90 tabular-nums">
          {t(
            sectionCount > 1
              ? `${sectionCount} భాగాలు · ${completedCount}/${lessonCount} ఎపిసోడ్లు పూర్తి`
              : `${completedCount}/${lessonCount} ఎపిసోడ్లు పూర్తి`
          )}
        </p>
        <h2 className="font-display-te mt-1 text-lg font-semibold leading-snug text-[#FFFBEB]">
          {t(folderLabel)}
        </h2>
        <p className="mt-1 line-clamp-1 text-xs leading-normal text-[#FFFBEB]/80">
          {t(subtitle)}
        </p>
      </div>
    </button>
  );
}

export function HomePath({
  sections,
  completedIds,
  streak,
  openFolderIds,
  activeSlideByFolder,
  onToggleFolder,
  onChangeActiveSlide,
  onSelectLesson,
}: HomePathProps) {
  const { t } = useScript();
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const carouselRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const tabStripRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const tabButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const restoringCarouselRef = useRef<Record<string, boolean>>({});

  const searchIndex = useMemo(() => buildLessonSearchIndex(sections), [sections]);
  const trimmedQuery = searchQuery.trim();
  const searchResults = useMemo(
    () => (trimmedQuery ? searchLessons(searchIndex, trimmedQuery) : []),
    [searchIndex, trimmedQuery]
  );

  const totalLessons = sections.reduce((sum, sec) => sum + sec.lessons.length, 0);
  const completedCount = completedIds.length;

  const folderGroups: { folderId: string; folderLabel: string; items: CharitraSection[] }[] = [];
  for (const section of sections) {
    const existing = folderGroups.find((g) => g.folderId === section.folderId);
    if (existing) {
      existing.items.push(section);
    } else {
      folderGroups.push({
        folderId: section.folderId,
        folderLabel: section.folderLabel,
        items: [section],
      });
    }
  }

  const syncTabIntoView = (
    folderId: string,
    sectionId: string,
    behavior: ScrollBehavior = 'smooth'
  ) => {
    const strip = tabStripRefs.current[folderId];
    const btn = tabButtonRefs.current[sectionId];
    if (!strip || !btn) return;

    const targetLeft = btn.offsetLeft - (strip.clientWidth - btn.clientWidth) / 2;
    strip.scrollTo({
      left: Math.max(0, targetLeft),
      behavior,
    });
  };

  useLayoutEffect(() => {
    const restoredIds: string[] = [];

    for (const group of folderGroups) {
      if (!openFolderIds[group.folderId] || group.items.length <= 1) continue;
      const slideIdx = activeSlideByFolder[group.folderId];
      if (slideIdx === null || slideIdx === undefined) continue;

      const clampedIdx = Math.min(Math.max(slideIdx, 0), group.items.length - 1);
      const carousel = carouselRefs.current[group.folderId];
      if (carousel && carousel.clientWidth > 0) {
        restoringCarouselRef.current[group.folderId] = true;
        restoredIds.push(group.folderId);
        carousel.scrollLeft = clampedIdx * carousel.clientWidth;
        carousel.dataset.restored = '1';
      }

      const targetSection = group.items[clampedIdx];
      if (targetSection) {
        syncTabIntoView(group.folderId, targetSection.id, 'auto');
      }
    }

    if (restoredIds.length > 0 && typeof window !== 'undefined') {
      const rafId = window.requestAnimationFrame(() => {
        for (const id of restoredIds) {
          restoringCarouselRef.current[id] = false;
        }
      });
      return () => window.cancelAnimationFrame(rafId);
    }
  }, []);

  const handleSelectSubfolder = (
    folderId: string,
    nextIdx: number,
    items: CharitraSection[]
  ) => {
    const clampedIdx = Math.min(Math.max(nextIdx, 0), items.length - 1);
    const currentIdx = activeSlideByFolder[folderId] ?? null;

    if (currentIdx === clampedIdx) {
      onChangeActiveSlide(folderId, null);
      return;
    }

    onChangeActiveSlide(folderId, clampedIdx);

    const carousel = carouselRefs.current[folderId];
    if (carousel && currentIdx !== null) {
      carousel.scrollTo({
        left: clampedIdx * carousel.clientWidth,
        behavior: 'smooth',
      });
    }

    const targetSection = items[clampedIdx];
    if (targetSection) {
      syncTabIntoView(folderId, targetSection.id);
    }
  };

  const goToModuleSlide = (folderId: string, nextIdx: number, items: CharitraSection[]) => {
    const clampedIdx = Math.min(Math.max(nextIdx, 0), items.length - 1);
    onChangeActiveSlide(folderId, clampedIdx);

    const carousel = carouselRefs.current[folderId];
    if (carousel) {
      carousel.scrollTo({
        left: clampedIdx * carousel.clientWidth,
        behavior: 'smooth',
      });
    }

    const targetSection = items[clampedIdx];
    if (targetSection) {
      syncTabIntoView(folderId, targetSection.id);
    }
  };

  const handleCarouselScroll = (folderId: string, items: CharitraSection[]) => {
    if (restoringCarouselRef.current[folderId]) return;
    const carousel = carouselRefs.current[folderId];
    if (!carousel || carousel.clientWidth <= 0) return;

    const rawIdx = Math.round(carousel.scrollLeft / carousel.clientWidth);
    const clampedIdx = Math.min(Math.max(rawIdx, 0), items.length - 1);

    const prevIdx = activeSlideByFolder[folderId] ?? null;
    if (prevIdx === null || prevIdx === clampedIdx) return;

    const targetSection = items[clampedIdx];
    if (targetSection) {
      syncTabIntoView(folderId, targetSection.id);
    }
    onChangeActiveSlide(folderId, clampedIdx);
  };

  return (
    <main className="flex-1 px-4 pb-10 pt-4 space-y-5">
      {/* Intro Banner */}
      <section>
        <p className="text-xs font-medium tracking-wide text-[#FDE68A]/85 tabular-nums">
          {t(`దొంతర ఆడియో ప్రయాణం · ${completedCount}/${totalLessons} పూర్తి · ${streak} నాళ్ళు`)}
        </p>
        <h1 className="font-display-te mt-1 text-xl font-semibold leading-snug text-[#FFFBEB] text-balance">
          {t('చరిత్ర, భాష & విజ్ఞాన కథలు')}
        </h1>

        {/* Instant Lesson Search (Telugu, English & Tenglish) */}
        <div className="relative mt-3.5">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#F59E0B]/80"
            aria-hidden="true"
          />
          <input
            ref={searchInputRef}
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape' && searchQuery) {
                setSearchQuery('');
              }
            }}
            placeholder={t('పాఠం, రాజు లేదా అంశం వెతకండి...')}
            aria-label={t('పాఠాలు వెతకండి')}
            className="w-full min-h-[44px] rounded-xl border border-[#F59E0B]/40 bg-[#121033]/95 pl-10 pr-10 py-2.5 text-sm text-[#FFFBEB] placeholder:text-[#FFFBEB]/50 shadow-inner transition-colors focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/35 [&::-webkit-search-cancel-button]:hidden"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                searchInputRef.current?.focus();
              }}
              aria-label={t('శోధనను క్లియర్ చేయండి')}
              className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-[#FFFBEB]/70 transition-colors hover:bg-[#FFFBEB]/10 hover:text-[#FFFBEB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </section>

      {trimmedQuery ? (
        <section aria-label={t('శోధన ఫలితాలు')} className="space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-[#FDE68A] tabular-nums">
              {searchResults.length > 0
                ? t(`${searchResults.length} పాఠాలు దొరికాయి`)
                : t('పాఠాలు దొరకలేదు')}
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-xs font-medium text-[#FFFBEB]/75 underline underline-offset-4 transition-colors hover:text-[#F59E0B]"
            >
              {t('అన్నీ చూడండి')}
            </button>
          </div>

          {searchResults.length > 0 ? (
            <div className="space-y-3.5">
              {searchResults.map(({ lesson, section }) => {
                const isCompleted = completedIds.includes(lesson.id);

                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => onSelectLesson(lesson)}
                    className={`group flex w-full flex-col rounded-2xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
                      isCompleted
                        ? 'border-[#F59E0B]/45 bg-[#FFFBEB] text-[#1E1B4B] shadow-md hover:border-[#F59E0B] active:scale-[0.99]'
                        : 'border-[#F59E0B] bg-[#FFFBEB] text-[#1E1B4B] shadow-lg shadow-[#F59E0B]/10 hover:shadow-[#F59E0B]/20 active:scale-[0.99]'
                    }`}
                  >
                    <p className="mb-2 text-[11px] font-semibold tracking-wide text-[#B45309]">
                      {t(section.folderLabel)} <span aria-hidden="true">›</span> {t(section.title)}
                    </p>

                    <div className="flex items-start gap-3.5">
                      <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-xl border border-[#F59E0B]/60 bg-[#1E1B4B]">
                        <img
                          src={lesson.portraitUrl}
                          alt={t(lesson.name)}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-top"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-[#92400E]">
                          {t(lesson.dynasty)} <span aria-hidden="true">·</span>{' '}
                          <span className="tabular-nums">{t(lesson.era)}</span>
                        </p>

                        <h3 className="font-display-te mt-0.5 text-base font-semibold leading-snug text-[#1E1B4B]">
                          {t(lesson.name)}
                        </h3>

                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#1E1B4B]/80">
                          {t(lesson.hook)}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-[#1E1B4B]/10 pt-2.5 text-xs font-semibold text-[#1E1B4B]">
                      {isCompleted ? (
                        <span className="flex items-center gap-1.5 text-emerald-700">
                          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                          {t('పూర్తయింది · మళ్ళీ చదవండి')}
                        </span>
                      ) : (
                        <span className="flex items-center gap-1.5 text-[#B45309] tabular-nums">
                          <Play className="h-3.5 w-3.5 fill-current shrink-0" aria-hidden="true" />
                          {t('కథ ప్రారంభించండి · +50 XP')}
                        </span>
                      )}

                      <ChevronRight
                        className="h-4 w-4 text-[#1E1B4B]/60 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#F59E0B]/30 bg-[#121033]/85 p-5 text-center">
              <p className="text-sm font-semibold text-[#FFFBEB]">
                {t(`"${trimmedQuery}" కోసం పాఠాలు దొరకలేదు`)}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#FFFBEB]/70">
                {t('తెలుగు లేదా ఇంగ్లీష్‌లో వేరే పేరు ప్రయత్నించండి:')}
              </p>
              <div className="mt-3.5 flex flex-wrap justify-center gap-2">
                {QUICK_SEARCH_SUGGESTIONS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setSearchQuery(t(term))}
                    className="rounded-lg border border-[#F59E0B]/40 bg-[#1E1B4B] px-3 py-1.5 text-xs font-medium text-[#FDE68A] transition-colors hover:border-[#F59E0B] hover:bg-[#1E1B4B]/80"
                  >
                    {t(term)}
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      ) : (
        folderGroups.map((group) => {
        const folderLessonCount = group.items.reduce((sum, s) => sum + s.lessons.length, 0);
        const folderCompletedCount = group.items.reduce(
          (sum, s) =>
            sum + s.lessons.filter((l) => completedIds.includes(l.id)).length,
          0
        );
        const isFolderOpen = Boolean(openFolderIds[group.folderId]);
        const folderMeta = FOLDER_METADATA[group.folderId];
        const coverImageUrl =
          folderMeta?.coverImageUrl ?? group.items[0]?.thumbnailUrl ?? '';
        const folderSubtitle =
          folderMeta?.subtitle ?? group.items.map((s) => s.title).join(' · ');
        const rawSelectedIdx = activeSlideByFolder[group.folderId] ?? null;
        const selectedIdx =
          rawSelectedIdx !== null
            ? Math.min(rawSelectedIdx, Math.max(0, group.items.length - 1))
            : null;

        const hasMultipleSubfolders = group.items.length > 1;
        const effectiveSelectedIdx = hasMultipleSubfolders ? selectedIdx : 0;

        return (
          <section
            key={group.folderId}
            aria-label={`${group.folderLabel} ఫోల్డర్`}
            className="space-y-3.5"
          >
            <FolderDropdownCard
              folderId={group.folderId}
              folderLabel={group.folderLabel}
              subtitle={folderSubtitle}
              coverImageUrl={coverImageUrl}
              coverPositionClass={folderMeta?.coverPositionClass}
              sectionCount={group.items.length}
              completedCount={folderCompletedCount}
              lessonCount={folderLessonCount}
              isOpen={isFolderOpen}
              onToggle={() => onToggleFolder(group.folderId)}
            />

            {isFolderOpen && (
              <div className="space-y-3.5">
                {/* Horizontal Left-to-Right Subfolder Strip (only when folder has multiple subfolders) */}
                {hasMultipleSubfolders && (
                  <div
                    ref={(el) => {
                      tabStripRefs.current[group.folderId] = el;
                    }}
                    role="tablist"
                    aria-label={`${group.folderLabel} భాగాలు`}
                    className="-mx-4 flex gap-2.5 overflow-x-auto px-4 pb-1 no-scrollbar"
                  >
                    {group.items.map((section, secIdx) => {
                      const isActive = secIdx === effectiveSelectedIdx;
                      const sectionCompleted = section.lessons.filter((l) =>
                        completedIds.includes(l.id)
                      ).length;

                      return (
                        <button
                          key={section.id}
                          ref={(el) => {
                            tabButtonRefs.current[section.id] = el;
                          }}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-expanded={isActive}
                          onClick={() =>
                            handleSelectSubfolder(group.folderId, secIdx, group.items)
                          }
                          className={`flex min-h-[56px] shrink-0 items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
                            isActive
                              ? 'border-[#F59E0B] bg-[#1E1B4B] text-[#FFFBEB] ring-1 ring-[#F59E0B]/40 shadow-md shadow-[#F59E0B]/15'
                              : 'border-[#F59E0B]/30 bg-[#121033]/90 text-[#FFFBEB]/85 hover:border-[#F59E0B]/70 hover:text-[#FFFBEB]'
                          }`}
                        >
                          <ModuleThumbnail
                            src={section.thumbnailUrl}
                            alt={t(section.title)}
                            sizeClass="h-10 w-10"
                          />
                          <div className="min-w-0">
                            <p className="font-display-te whitespace-nowrap text-sm font-semibold leading-snug">
                              {t(section.title)}
                            </p>
                            <p
                              className={`text-xs tabular-nums ${
                                isActive ? 'text-[#FDE68A]' : 'text-[#FFFBEB]/65'
                              }`}
                            >
                              {sectionCompleted}/{section.lessons.length} {t('పూర్తి')}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Horizontal Swipeable Subfolder Contents */}
                {effectiveSelectedIdx !== null && (
                  <div
                    ref={(el) => {
                      carouselRefs.current[group.folderId] = el;
                      if (
                        el &&
                        el.dataset.restored !== '1' &&
                        effectiveSelectedIdx > 0 &&
                        el.clientWidth > 0
                      ) {
                        el.scrollLeft = effectiveSelectedIdx * el.clientWidth;
                        el.dataset.restored = '1';
                      }
                    }}
                    onScroll={() => handleCarouselScroll(group.folderId, group.items)}
                    aria-label={t(`${group.folderLabel} విభాగాల స్లైడర్`)}
                    className="-mx-4 flex items-start overflow-x-auto snap-x snap-mandatory no-scrollbar"
                  >
              {group.items.map((section, secIdx) => {
                const hasLessons = section.lessons.length > 0;
                const sectionCompleted = section.lessons.filter((l) =>
                  completedIds.includes(l.id)
                ).length;

                return (
                  <div
                    key={section.id}
                    role="tabpanel"
                    aria-label={t(section.title)}
                    className="w-full shrink-0 snap-start snap-always px-4 space-y-4"
                  >
                    {/* Section Header Card with Swipe / Step Controls */}
                    <div className="rounded-2xl border border-[#F59E0B]/40 bg-[#121033] p-3.5">
                      <div className="flex items-center justify-between gap-2.5">
                        <div className="flex min-w-0 items-center gap-3">
                          <ModuleThumbnail
                            src={section.thumbnailUrl}
                            alt={t(section.title)}
                            sizeClass="h-12 w-12"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-medium text-[#FDE68A] tabular-nums">
                              {t(
                                hasLessons
                                  ? group.items.length > 1
                                    ? `${sectionCompleted}/${section.lessons.length} ఎపిసోడ్లు పూర్తి · ${secIdx + 1}/${group.items.length}`
                                    : `${sectionCompleted}/${section.lessons.length} ఎపిసోడ్లు పూర్తి`
                                  : `${section.folderLabel} · త్వరలో`
                              )}
                            </p>
                            <h2 className="font-display-te mt-0.5 truncate text-base font-semibold text-[#FFFBEB]">
                              {t(section.title)}
                            </h2>
                          </div>
                        </div>

                        {group.items.length > 1 && (
                          <div className="flex shrink-0 items-center gap-1">
                            <button
                              type="button"
                              onClick={() =>
                                goToModuleSlide(group.folderId, secIdx - 1, group.items)
                              }
                              disabled={secIdx === 0}
                              aria-label={t('ముందు విభాగం')}
                              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#F59E0B]/30 bg-[#1E1B4B] text-[#F59E0B] transition-colors hover:border-[#F59E0B] disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                            >
                              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                goToModuleSlide(group.folderId, secIdx + 1, group.items)
                              }
                              disabled={secIdx === group.items.length - 1}
                              aria-label={t('తదుపరి విభాగం')}
                              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#F59E0B]/30 bg-[#1E1B4B] text-[#F59E0B] transition-colors hover:border-[#F59E0B] disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                            >
                              <ChevronRight className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                        )}
                      </div>

                      <p className="mt-2.5 text-xs leading-relaxed text-[#FFFBEB]/75">
                        {t(section.description)}
                      </p>
                    </div>

                    {hasLessons ? (
                      <div
                        aria-label={`${section.title} పాఠాల దారి`}
                        className="relative pl-5 pt-1"
                      >
                        <div
                          className="absolute bottom-8 left-[19px] top-6 w-0.5 bg-gradient-to-b from-[#F59E0B] via-[#F59E0B]/45 to-[#1E1B4B]"
                          aria-hidden="true"
                        />

                        <div className="space-y-5">
                          {section.lessons.map((lesson) => {
                            const isCompleted = completedIds.includes(lesson.id);

                            return (
                              <div key={lesson.id} className="relative">
                                <div
                                  className={`absolute -left-5 top-6 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-2 transition-colors ${
                                    isCompleted
                                      ? 'border-[#F59E0B] bg-[#F59E0B] text-[#1E1B4B]'
                                      : 'border-[#F59E0B] bg-[#1E1B4B] text-[#F59E0B]'
                                  }`}
                                  aria-hidden="true"
                                >
                                  {isCompleted ? (
                                    <CheckCircle2 className="h-4 w-4" />
                                  ) : (
                                    <span className="font-serif-num text-xs font-bold">
                                      {lesson.order}
                                    </span>
                                  )}
                                </div>

                                <button
                                  type="button"
                                  onClick={() => onSelectLesson(lesson)}
                                  className={`group ml-4 flex w-[calc(100%-1rem)] flex-col rounded-2xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
                                    isCompleted
                                      ? 'border-[#F59E0B]/45 bg-[#FFFBEB] text-[#1E1B4B] shadow-md hover:border-[#F59E0B] active:scale-[0.99]'
                                      : 'border-[#F59E0B] bg-[#FFFBEB] text-[#1E1B4B] shadow-lg shadow-[#F59E0B]/10 hover:shadow-[#F59E0B]/20 active:scale-[0.99]'
                                  }`}
                                >
                                  <div className="flex items-start gap-3.5">
                                    <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-xl border border-[#F59E0B]/60 bg-[#1E1B4B]">
                                      <img
                                        src={lesson.portraitUrl}
                                        alt={t(lesson.name)}
                                        referrerPolicy="no-referrer"
                                        className="h-full w-full object-cover object-top"
                                      />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                      <p className="text-xs font-medium text-[#92400E]">
                                        {t(lesson.dynasty)} <span aria-hidden="true">·</span>{' '}
                                        <span className="tabular-nums">{t(lesson.era)}</span>
                                      </p>

                                      <h3 className="font-display-te mt-0.5 text-base font-semibold leading-snug text-[#1E1B4B]">
                                        {t(lesson.name)}
                                      </h3>

                                      <p className="mt-1 text-xs leading-relaxed text-[#1E1B4B]/80">
                                        {t(lesson.hook)}
                                      </p>
                                    </div>
                                  </div>

                                  <div className="mt-3 flex items-center justify-between border-t border-[#1E1B4B]/10 pt-2.5 text-xs font-semibold text-[#1E1B4B]">
                                    {isCompleted ? (
                                      <span className="flex items-center gap-1.5 text-emerald-700">
                                        <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                                        {t('పూర్తయింది · మళ్ళీ చదవండి')}
                                      </span>
                                    ) : (
                                      <span className="flex items-center gap-1.5 text-[#B45309] tabular-nums">
                                        <Play className="h-3.5 w-3.5 fill-current shrink-0" aria-hidden="true" />
                                        {t('కథ ప్రారంభించండి · +50 XP')}
                                      </span>
                                    )}

                                    <ChevronRight
                                      className="h-4 w-4 text-[#1E1B4B]/60 transition-transform group-hover:translate-x-0.5"
                                      aria-hidden="true"
                                    />
                                  </div>
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ) : (
                      <div className="rounded-2xl border border-dashed border-[#F59E0B]/35 bg-[#121033]/65 p-4 text-left">
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#F59E0B]">
                          <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>{t('త్వరలో వస్తున్నాయి')}</span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#FFFBEB]/80">
                          {t(`${section.description} కొత్త పాఠాలు త్వరలో ఇక్కడ చేర్చబడతాయి.`)}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
                  </div>
                )}
              </div>
            )}
          </section>
        );
      })
      )}
    </main>
  );
}
