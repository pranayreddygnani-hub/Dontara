import { useState } from 'react';
import { ArrowLeft, Crown, Lock, RotateCcw, Shield } from 'lucide-react';
import { CharitraSection } from '../charitra/sections';
import { RulerLesson } from '../types';
import { HolographicCard } from './HolographicCard';
import { useScript } from '../context/ScriptContext';

interface CollectorVaultProps {
  sections: CharitraSection[];
  unlockedCardIds: string[];
  xp: number;
  onBackHome: () => void;
  onResetProgress: () => void;
}

export function CollectorVault({
  sections,
  unlockedCardIds,
  xp,
  onBackHome,
  onResetProgress,
}: CollectorVaultProps) {
  const { t } = useScript();
  const [inspectedLesson, setInspectedLesson] = useState<RulerLesson | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const totalCards = sections.reduce((sum, sec) => sum + sec.lessons.length, 0);

  if (inspectedLesson) {
    return (
      <div className="flex flex-1 flex-col justify-between bg-[#0F172A] px-4 pb-8 pt-4">
        <div>
          <button
            type="button"
            onClick={() => setInspectedLesson(null)}
            className="flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#FDE68A] hover:text-[#F59E0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded-lg"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t('సేకరణ పెట్టెకు వెళ్ళండి')}</span>
          </button>

          <div className="mt-4">
            <HolographicCard lesson={inspectedLesson} />
          </div>
        </div>

        <p className="mt-5 text-center text-xs text-[#FFFBEB]/60">
          {t('కార్డుపై వేలు లేదా మౌస్ కదిలించి హోలోగ్రాఫిక్ మెరుపును చూడండి.')}
        </p>
      </div>
    );
  }

  return (
    <main className="flex flex-1 flex-col justify-between px-4 pb-8 pt-4">
      <div>
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBackHome}
            className="flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#FDE68A] hover:text-[#F59E0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded-lg"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t('పాఠాలకు వెళ్ళండి')}</span>
          </button>

          <span className="text-xs font-semibold text-[#FDE68A] tabular-nums">
            {t('మొత్తం')} {xp} XP
          </span>
        </div>

        <section className="mt-3">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-[#F59E0B]" aria-hidden="true" />
            <h1 className="font-display-te text-xl font-semibold text-[#FFFBEB]">
              {t('వీరుల సేకరణ పెట్టె')}
            </h1>
          </div>
          <p className="mt-1 text-xs text-[#FFFBEB]/75 tabular-nums">
            {t(`తీస్కున్న కార్డులు: ${unlockedCardIds.length}/${totalCards} · కార్డుపై నొక్కి పూర్తి వివరాలు చూడండి`)}
          </p>
        </section>

        {/* Sectioned 2-Column Vault Grid */}
        <div className="mt-5 space-y-6">
          {sections.map((section) => (
            <section key={section.id} aria-label={t(section.title)}>
              <h2 className="font-display-te mb-3 border-b border-[#F59E0B]/20 pb-1.5 text-sm font-bold text-[#FDE68A]">
                {t(section.title)}
              </h2>

              <div className="grid grid-cols-2 gap-3">
                {section.lessons.map((lesson) => {
                  const isUnlocked = unlockedCardIds.includes(lesson.id);

                  if (!isUnlocked) {
                    return (
                      <div
                        key={lesson.id}
                        className="flex aspect-[3/4] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-600 bg-[#121033]/75 p-3 text-center"
                      >
                        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-600 bg-slate-900 text-slate-400">
                          <Lock className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <p className="font-display-te mt-3 text-sm font-bold text-slate-300 leading-snug">
                          {t(lesson.name)}
                        </p>
                        <p className="mt-1 text-xs leading-snug text-slate-400">
                          {t('పాఠం పూర్తి చేసి పొందండి')}
                        </p>
                      </div>
                    );
                  }

                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => setInspectedLesson(lesson)}
                      className="group relative flex aspect-[3/4] flex-col overflow-hidden rounded-2xl border-2 border-[#F59E0B] bg-[#1E1B4B] text-left shadow-lg shadow-[#F59E0B]/10 transition-transform hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFBEB]"
                    >
                      <div className="holo-foil pointer-events-none absolute inset-0 z-10 opacity-30" />
                      <img
                        src={lesson.portraitUrl}
                        alt={t(lesson.name)}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/85 to-transparent p-2.5 pt-8">
                        <p className="flex items-center gap-1 text-[11px] font-bold text-[#F59E0B]">
                          <Crown className="h-3 w-3 shrink-0" aria-hidden="true" />
                          <span className="truncate">{t(lesson.titleBadge)}</span>
                        </p>
                        <p className="font-display-te text-sm font-bold leading-tight text-[#FFFBEB]">
                          {t(lesson.name)}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* Reset Progress Control */}
      <div className="mt-8 border-t border-[#FFFBEB]/10 pt-4 text-center">
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-[#FDE68A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded-lg px-3"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('పురోగతిని రీసెట్ చేయండి')}</span>
          </button>
        ) : (
          <div className="flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setConfirmReset(false);
              }}
              className="min-h-[40px] rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-500"
            >
              {t('అవును, రీసెట్ చేయండి')}
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="min-h-[40px] rounded-lg border border-slate-600 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-slate-800"
            >
              {t('రద్దు')}
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
