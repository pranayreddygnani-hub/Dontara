import { useRef } from 'react';
import { Shield, Sparkles } from 'lucide-react';
import { useScript } from '../context/ScriptContext';
import { ScriptToggle } from './ScriptToggle';
import { PWAInstallButton } from './PWAInstallButton';

interface HeaderProps {
  xp: number;
  unlockedCount: number;
  totalCount: number;
  onOpenVault: () => void;
  onGoHome: () => void;
  onOpenAnalytics?: () => void;
}

export function Header({
  xp,
  unlockedCount,
  totalCount,
  onOpenVault,
  onGoHome,
  onOpenAnalytics,
}: HeaderProps) {
  const { t } = useScript();
  const tapCountRef = useRef(0);
  const lastTapRef = useRef(0);

  const handleBrandClick = () => {
    const now = Date.now();
    if (now - lastTapRef.current < 1500) {
      tapCountRef.current += 1;
    } else {
      tapCountRef.current = 1;
    }
    lastTapRef.current = now;

    if (tapCountRef.current >= 5 && onOpenAnalytics) {
      tapCountRef.current = 0;
      onOpenAnalytics();
      return;
    }
    onGoHome();
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#F59E0B]/25 bg-[#1E1B4B]/95 backdrop-blur-md">
      <div className="flex h-14 items-center justify-between gap-2 px-4">
        <button
          type="button"
          onClick={handleBrandClick}
          className="flex min-h-[44px] items-center gap-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded-lg"
        >
          <img
            src="/pwa-192x192.png"
            alt=""
            aria-hidden="true"
            className="h-8 w-8 shrink-0 rounded-lg border border-[#F59E0B]/45 object-cover shadow-sm"
          />
          <span className="font-brand-te bg-gradient-to-r from-[#FFFBEB] via-[#FEF3C7] to-[#F59E0B] bg-clip-text text-transparent whitespace-nowrap">
            {t('దొంతర')}
          </span>
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <div
            className="flex items-center gap-1 text-xs font-semibold text-[#FDE68A] tabular-nums whitespace-nowrap"
            title={t('మొత్తం XP')}
          >
            <Sparkles className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
            <span>{xp}</span>
          </div>

          <button
            type="button"
            onClick={onOpenVault}
            className="flex min-h-[32px] items-center gap-1.5 rounded-xl border border-[#F59E0B]/50 bg-[#F59E0B]/15 px-2.5 py-1 text-xs font-semibold text-[#FFFBEB] transition-colors hover:bg-[#F59E0B]/25 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] whitespace-nowrap shrink-0"
          >
            <Shield className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
            <span>{t('పెట్టె')}</span>
            <span className="font-serif-num text-[11px] text-[#FDE68A]">
              {unlockedCount}/{totalCount}
            </span>
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-[#F59E0B]/15 bg-[#121033]/75 px-4 py-1.5">
        <div className="flex items-center">
          <PWAInstallButton />
        </div>
        <ScriptToggle compact />
      </div>
    </header>
  );
}
