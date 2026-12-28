import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  MoreVertical,
  PlusSquare,
  Share,
  X,
} from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useScript } from '../context/ScriptContext';
import { trackInstallClick, trackInstallGuideOpen } from '../utils/analytics';

export function PWAInstallButton() {
  const { canPromptNatively, isInstalled, isIOS, isInAppBrowser, install } = usePWAInstall();
  const { t } = useScript();
  const [showGuide, setShowGuide] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (!showGuide) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowGuide(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showGuide]);

  if (isInstalled) {
    return null;
  }

  const handleInstallClick = async () => {
    trackInstallClick();
    if (canPromptNatively) {
      const outcome = await install();
      if (outcome === 'unavailable') {
        trackInstallGuideOpen();
        setShowGuide(true);
      }
      return;
    }
    trackInstallGuideOpen();
    setShowGuide(true);
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      setCopiedLink(false);
    }
  };

  const modalTitle = isInAppBrowser
    ? 'బ్రౌజర్‌లో తెరిచి ఇన్‌స్టాల్ చేయండి'
    : isIOS
      ? 'ఐఫోన్‌లో యాప్‌లా ఇన్‌స్టాల్ చేయండి'
      : 'ఫోన్‌లో యాప్ ఇన్‌స్టాల్ చేయండి';

  return (
    <>
      <button
        type="button"
        onClick={handleInstallClick}
        className="flex min-h-[30px] items-center gap-1.5 rounded-lg border border-[#F59E0B]/70 bg-[#F59E0B] px-2.5 py-1 text-xs font-bold text-[#1E1B4B] shadow-sm transition-transform hover:bg-[#F59E0B]/90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFBEB] whitespace-nowrap shrink-0"
      >
        <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{t('యాప్ ఇన్‌స్టాల్')}</span>
      </button>

      {showGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(modalTitle)}
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowGuide(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-sm rounded-2xl border border-[#F59E0B]/45 bg-[#1E1B4B] p-5 text-[#FFFBEB] shadow-2xl">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-display-te text-base font-bold leading-snug text-[#FDE68A]">
                {t(modalTitle)}
              </h3>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label={t('మూసివేయండి')}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#FFFBEB]/15 bg-[#121033] text-[#FFFBEB]/80 hover:text-[#FFFBEB]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {isInAppBrowser ? (
              <>
                <p className="mt-2 text-xs leading-relaxed text-[#FFFBEB]/80">
                  {t(
                    'ఇన్‌స్టాగ్రామ్ లేదా వాట్సాప్ లోపల నేరుగా ఇన్‌స్టాల్ కాదు — 2 సెకన్లలో ఇలా చేయండి:'
                  )}
                </p>
                <ol className="mt-3.5 space-y-3 text-xs leading-relaxed text-[#FFFBEB]/95">
                  <li className="flex items-start gap-2.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#F59E0B]/20 text-[#F59E0B]">
                      <MoreVertical className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>
                      {t('1. పై కుడివైపు ఉన్న')}{' '}
                      <strong className="text-[#FDE68A]">⋮ / ⋯</strong>{' '}
                      {t('మెనూ నొక్కండి.')}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#F59E0B]/20 text-[#F59E0B]">
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>
                      {isIOS ? (
                        <>
                          {t('2.')}{' '}
                          <strong className="text-[#FDE68A]">Open in Safari</strong>{' '}
                          {t('ఎంచుకుని, అక్కడ Share → Add to Home Screen నొక్కండి.')}
                        </>
                      ) : (
                        <>
                          {t('2.')}{' '}
                          <strong className="text-[#FDE68A]">Open in Chrome</strong>{' '}
                          {t('ఎంచుకుని, అక్కడ యాప్ ఇన్‌స్టాల్ బటన్ నొక్కండి.')}
                        </>
                      )}
                    </span>
                  </li>
                </ol>

                <div className="mt-5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyUrl}
                    className="flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#F59E0B]/45 bg-[#121033] px-3 py-2 text-xs font-semibold text-[#FDE68A] hover:bg-[#121033]/80"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        <span>{t('లింక్ కాపీ అయింది')}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t('లింక్ కాపీ')}</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowGuide(false)}
                    className="flex min-h-[42px] flex-1 items-center justify-center rounded-xl bg-[#F59E0B] px-4 py-2 text-xs font-bold text-[#1E1B4B] shadow-md hover:bg-[#F59E0B]/90"
                  >
                    {t('సరే')}
                  </button>
                </div>
              </>
            ) : isIOS ? (
              <>
                <ol className="mt-3.5 space-y-3 text-xs leading-relaxed text-[#FFFBEB]/95">
                  <li className="flex items-start gap-2.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#F59E0B]/20 text-[#F59E0B]">
                      <Share className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>
                      {t('1. సఫారీ కింద ఉన్న')}{' '}
                      <strong className="text-[#FDE68A]">Share</strong>{' '}
                      {t('బటన్ నొక్కండి.')}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#F59E0B]/20 text-[#F59E0B]">
                      <PlusSquare className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>
                      {t('2. కిందకు స్క్రోల్ చేసి')}{' '}
                      <strong className="text-[#FDE68A]">Add to Home Screen</strong>{' '}
                      {t('ఎంచుకుని Add నొక్కండి.')}
                    </span>
                  </li>
                </ol>

                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  className="mt-5 flex min-h-[42px] w-full items-center justify-center rounded-xl bg-[#F59E0B] px-4 py-2 text-xs font-bold text-[#1E1B4B] shadow-md hover:bg-[#F59E0B]/90"
                >
                  {t('సరే, అర్థమైంది')}
                </button>
              </>
            ) : (
              <>
                <ol className="mt-3.5 space-y-3 text-xs leading-relaxed text-[#FFFBEB]/95">
                  <li className="flex items-start gap-2.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#F59E0B]/20 text-[#F59E0B]">
                      <MoreVertical className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>
                      {t('1. క్రోమ్ / బ్రౌజర్ పై కుడివైపు ఉన్న మెనూ')}{' '}
                      <strong className="text-[#FDE68A]">(⋮)</strong>{' '}
                      {t('నొక్కండి.')}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#F59E0B]/20 text-[#F59E0B]">
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>
                      {t('2.')}{' '}
                      <strong className="text-[#FDE68A]">Install app</strong>{' '}
                      {t('లేదా')}{' '}
                      <strong className="text-[#FDE68A]">Add to Home screen</strong>{' '}
                      {t('ఎంచుకుని Install నొక్కండి.')}
                    </span>
                  </li>
                </ol>

                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  className="mt-5 flex min-h-[42px] w-full items-center justify-center rounded-xl bg-[#F59E0B] px-4 py-2 text-xs font-bold text-[#1E1B4B] shadow-md hover:bg-[#F59E0B]/90"
                >
                  {t('సరే, అర్థమైంది')}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
