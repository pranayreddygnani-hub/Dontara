import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { useScript } from '../context/ScriptContext';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();
  const { t } = useScript();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-xl border border-[#F59E0B]/60 bg-[#121033]/95 px-3.5 py-2 text-xs font-semibold text-[#FDE68A] shadow-xl backdrop-blur-md"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
      <span className="whitespace-nowrap">
        {t('ఆఫ్‌లైన్ మోడ్ — సేవ్ అయిన కథలు అందుబాటులో ఉన్నాయి')}
      </span>
    </div>
  );
}
