import { useState } from 'react';
import { CheckCircle2, Coins, CreditCard, Lock, Smartphone, Unlock, X } from 'lucide-react';
import { StoryCard } from '../types';
import { useScript } from '../context/ScriptContext';
import { ScriptToggle } from './ScriptToggle';

export interface CoinPack {
  id: string;
  title: string;
  coins: number;
  priceInr: number;
  subtitle: string;
}

const COIN_PACKS: CoinPack[] = [
  {
    id: 'pack-100',
    title: 'చిన్న బంగారు సంచి',
    coins: 100,
    priceInr: 49,
    subtitle: '3 చివరి అధ్యాయాలు తెరవడానికి సరిపోతుంది',
  },
  {
    id: 'pack-250',
    title: 'రాజ కోశాగారం',
    coins: 250,
    priceInr: 99,
    subtitle: '8 అధ్యాయాల వరకు · +25% అదనపు నాణేలు',
  },
  {
    id: 'pack-600',
    title: 'విజయనగర సామ్రాజ్య నిధి',
    coins: 600,
    priceInr: 199,
    subtitle: 'అన్ని వంశాల చివరి అధ్యాయాలకు సరిపోతుంది',
  },
];

export interface TargetChapterPaywall {
  lessonName: string;
  card: StoryCard;
}

interface CoinStoreModalProps {
  coins: number;
  targetChapter: TargetChapterPaywall | null;
  onClose: () => void;
  onPurchaseCoins: (amount: number) => void;
  onUnlockChapter: (card: StoryCard) => void;
}

export function CoinStoreModal({
  coins,
  targetChapter,
  onClose,
  onPurchaseCoins,
  onUnlockChapter,
}: CoinStoreModalProps) {
  const { t } = useScript();
  const [selectedPack, setSelectedPack] = useState<CoinPack | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card'>('upi');
  const [justPurchasedAmount, setJustPurchasedAmount] = useState<number | null>(null);

  const requiredCoins = targetChapter?.card.coinCost ?? 0;
  const hasEnoughCoins = targetChapter ? coins >= requiredCoins : false;
  const shortfall = Math.max(0, requiredCoins - coins);

  const handleConfirmPurchase = () => {
    if (!selectedPack) return;
    onPurchaseCoins(selectedPack.coins);
    setJustPurchasedAmount(selectedPack.coins);
    setSelectedPack(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-sm sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="coin-store-title"
    >
      <div className="relative max-h-[90vh] w-full max-w-[430px] overflow-y-auto rounded-t-3xl border border-[#F59E0B]/40 bg-[#121033] px-4 pb-6 pt-4 shadow-2xl sm:rounded-3xl">
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-[#F59E0B]/30 sm:hidden" />

        <div className="flex items-start justify-between gap-3 border-b border-[#F59E0B]/20 pb-3">
          <div>
            <p className="text-xs font-medium text-[#FDE68A]">
              {t('ఇప్పటి నిల్వ')} · <span className="tabular-nums font-bold text-[#F59E0B]">{t(`${coins} నాణేలు`)}</span>
            </p>
            <h2 id="coin-store-title" className="font-display-te mt-0.5 text-xl font-bold text-[#FFFBEB]">
              {t(targetChapter ? 'చివరి సంచం అన్‌లాక్' : 'నాణేల అంగడి')}
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <ScriptToggle compact />
            <button
              type="button"
              onClick={onClose}
              aria-label={t('మూసివేయండి')}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#F59E0B]/30 text-[#FFFBEB] hover:bg-[#1E1B4B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {justPurchasedAmount !== null && (
          <div
            role="status"
            className="mt-3 flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-950/70 px-3.5 py-2.5 text-xs font-semibold text-emerald-200"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
            <span>{t(`+${justPurchasedAmount} నాణేలు మీ ఖాతాలో జమ అయ్యాయి!`)}</span>
          </div>
        )}

        {/* Target Paywalled Final Chapter Block */}
        {targetChapter && (
          <div className="mt-4 rounded-2xl border border-[#F59E0B]/40 bg-[#1E1B4B] p-4">
            <p className="text-xs font-medium text-[#FDE68A]">
              {t(`${targetChapter.lessonName} · చివరి సంచం`)}
            </p>
            <h3 className="font-display-te mt-0.5 text-base font-bold text-[#FFFBEB]">
              {t(targetChapter.card.heading)}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#FFFBEB]/75">
              {t(targetChapter.card.caption)}
            </p>

            <div className="mt-3.5 border-t border-[#F59E0B]/20 pt-3">
              {hasEnoughCoins ? (
                <button
                  type="button"
                  onClick={() => onUnlockChapter(targetChapter.card)}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-4 py-2.5 text-sm font-bold text-[#1E1B4B] shadow-lg transition-transform hover:bg-[#F59E0B]/90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFBEB]"
                >
                  <Unlock className="h-4 w-4" aria-hidden="true" />
                  <span className="tabular-nums">{t(`${requiredCoins} నాణేలతో సంచం తెరవండి`)}</span>
                </button>
              ) : (
                <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#FDE68A]">
                  <span className="flex items-center gap-1.5">
                    <Lock className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
                    {t(`తెరవడానికి ${requiredCoins} నాణేలు అక్కర`)}
                  </span>
                  <span className="text-rose-300 tabular-nums">
                    {t(`మరో ${shortfall} నాణేలు కావాలి`)}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Checkout Step for Selected Pack */}
        {selectedPack ? (
          <div className="mt-4 rounded-2xl border border-[#F59E0B] bg-[#FFFBEB] p-4 text-[#1E1B4B]">
            <div className="flex items-center justify-between border-b border-[#1E1B4B]/10 pb-2.5">
              <div>
                <p className="text-xs font-semibold text-[#92400E]">{t('నాణేల కొనుగోలు నిక్కరం')}</p>
                <h3 className="font-display-te text-base font-bold">
                  {t(`${selectedPack.title} (${selectedPack.coins} నాణేలు)`)}
                </h3>
              </div>
              <span className="font-serif-num text-lg font-bold text-[#1E1B4B]">
                ₹{selectedPack.priceInr}
              </span>
            </div>

            <p className="mt-3 text-xs font-semibold text-[#1E1B4B]/80">{t('చెల్లింపు తీరు ఎంచుకోండి')}</p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setPaymentMethod('upi')}
                className={`flex min-h-[44px] items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition-colors ${
                  paymentMethod === 'upi'
                    ? 'border-[#1E1B4B] bg-[#1E1B4B] text-[#FFFBEB]'
                    : 'border-[#1E1B4B]/20 bg-white text-[#1E1B4B]'
                }`}
              >
                <Smartphone className="h-4 w-4" aria-hidden="true" />
                <span>{t('UPI చెల్లింపు')}</span>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`flex min-h-[44px] items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition-colors ${
                  paymentMethod === 'card'
                    ? 'border-[#1E1B4B] bg-[#1E1B4B] text-[#FFFBEB]'
                    : 'border-[#1E1B4B]/20 bg-white text-[#1E1B4B]'
                }`}
              >
                <CreditCard className="h-4 w-4" aria-hidden="true" />
                <span>{t('డెబిట్ / క్రెడిట్ కార్డ్')}</span>
              </button>
            </div>

            <p className="mt-2.5 text-[11px] leading-snug text-[#92400E]">
              {t('యాప్‌లో మచ్చు కొనుగోలు — చెల్లించాక నాణేలు వెంటనే మీ ఖాతాలోకి చేరుతాయి.')}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedPack(null)}
                className="min-h-[44px] rounded-xl border border-[#1E1B4B]/25 px-3 py-2 text-xs font-bold text-[#1E1B4B] hover:bg-[#1E1B4B]/5"
              >
                {t('వెనక్కి')}
              </button>
              <button
                type="button"
                onClick={handleConfirmPurchase}
                className="min-h-[44px] rounded-xl bg-[#F59E0B] px-3 py-2 text-xs font-bold text-[#1E1B4B] shadow-md hover:bg-[#F59E0B]/90 active:scale-[0.98]"
              >
                {t(`₹${selectedPack.priceInr} చెల్లించండి`)}
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            <p className="text-xs font-semibold text-[#FDE68A]">
              {t(
                targetChapter && !hasEnoughCoins
                  ? 'చివరి అధ్యాయాన్ని తెరవడానికి నాణేలను కొనుగోలు చేయండి'
                  : 'నాణేల ప్యాక్ ఎంచుకుని కొనుగోలు చేయండి'
              )}
            </p>

            {COIN_PACKS.map((pack) => (
              <button
                key={pack.id}
                type="button"
                onClick={() => setSelectedPack(pack)}
                className="flex min-h-[68px] w-full items-center justify-between gap-3 rounded-2xl border border-[#F59E0B]/35 bg-[#1E1B4B] px-4 py-3 text-left transition-colors hover:border-[#F59E0B] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F59E0B]/40 bg-[#121033] text-[#F59E0B]">
                    <Coins className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display-te text-sm font-bold text-[#FFFBEB]">
                      {t(`${pack.coins} నాణేలు · ${pack.title}`)}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#FDE68A]/80">
                      {t(pack.subtitle)}
                    </p>
                  </div>
                </div>

                <span className="shrink-0 rounded-xl bg-[#F59E0B] px-3 py-1.5 font-serif-num text-xs font-bold text-[#1E1B4B]">
                  ₹{pack.priceInr}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
