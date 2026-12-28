import { useState, type MouseEvent } from 'react';
import { Crown, MapPin, Calendar, Shield, Swords, Handshake } from 'lucide-react';
import { RulerLesson } from '../types';
import { useScript } from '../context/ScriptContext';

interface HolographicCardProps {
  lesson: RulerLesson;
}

export function HolographicCard({ lesson }: HolographicCardProps) {
  const { t } = useScript();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  const [imgError, setImgError] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 14;
    const rotateX = (0.5 - y) * 14;
    setTilt({
      rotateX,
      rotateY,
      glareX: Math.round(x * 100),
      glareY: Math.round(y * 100),
    });
  };

  const resetTilt = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  };

  const statRows = [
    {
      label: 'వ్యూహం',
      value: lesson.stats.strategy,
      icon: Shield,
      barColor: 'bg-amber-400',
    },
    {
      label: 'శౌర్యం',
      value: lesson.stats.valor,
      icon: Swords,
      barColor: 'bg-rose-400',
    },
    {
      label: 'దౌత్యం',
      value: lesson.stats.diplomacy,
      icon: Handshake,
      barColor: 'bg-indigo-300',
    },
  ];

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      className="relative mx-auto w-full max-w-[350px] select-none"
      style={{ perspective: '900px' }}
    >
      <div
        className="relative overflow-hidden rounded-3xl border-2 border-[#F59E0B] bg-gradient-to-b from-[#1E1B4B] via-[#17143B] to-[#0F172A] p-3.5 shadow-2xl shadow-[#F59E0B]/20 transition-transform duration-150 ease-out"
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        }}
      >
        {/* Holographic Prismatic Foil Layer */}
        <div
          className="holo-foil pointer-events-none absolute inset-0 z-20 opacity-45 mix-blend-screen"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 z-20 opacity-35 transition-opacity"
          style={{
            background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255, 251, 235, 0.55) 0%, rgba(245, 158, 11, 0.15) 35%, transparent 68%)`,
          }}
          aria-hidden="true"
        />

        {/* Inner Frame */}
        <div className="relative z-10 overflow-hidden rounded-2xl border border-[#F59E0B]/50 bg-[#121033]/90">
          {/* Top Title Banner */}
          <div className="flex items-center justify-between gap-2 border-b border-[#F59E0B]/30 bg-[#1E1B4B] px-3.5 py-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <Crown className="h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
              <span className="truncate text-xs font-bold text-[#FDE68A]">
                {t(lesson.titleBadge)}
              </span>
            </div>
            <span className="font-serif-num shrink-0 text-xs font-bold text-[#F59E0B]">
              #{String(lesson.order).padStart(2, '0')}
            </span>
          </div>

          {/* Portrait Artwork */}
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1E1B4B]">
            {!imgError ? (
              <img
                src={lesson.portraitUrl}
                alt={t(lesson.name)}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-[#1E1B4B] p-4">
                <Crown className="h-12 w-12 text-[#F59E0B]" />
              </div>
            )}
            <div
              className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#121033] via-[#121033]/75 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-2.5 left-3.5 right-3.5">
              <p className="text-[11px] font-medium text-[#FDE68A]">{t(lesson.dynasty)}</p>
              <h3 className="font-display-te text-xl font-bold leading-tight text-[#FFFBEB]">
                {t(lesson.name)}
              </h3>
            </div>
          </div>

          {/* Historical Metadata + Stat Bars */}
          <div className="space-y-3 p-3.5">
            {/* Reign & Capital */}
            <div className="grid grid-cols-2 gap-2 border-b border-[#FFFBEB]/10 pb-2.5 text-xs">
              <div className="flex items-start gap-1.5">
                <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                <div>
                  <p className="text-[10px] text-[#FFFBEB]/60">{t('పాలనా తరి')}</p>
                  <p className="font-semibold text-[#FFFBEB] tabular-nums">{t(lesson.reignPeriod)}</p>
                </div>
              </div>
              <div className="flex items-start gap-1.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                <div>
                  <p className="text-[10px] text-[#FFFBEB]/60">{t('రాజధాని')}</p>
                  <p className="font-semibold text-[#FFFBEB]">{t(lesson.capitalCity)}</p>
                </div>
              </div>
            </div>

            {/* Strategy / Valor / Diplomacy Stat Bars */}
            <div className="space-y-2">
              {statRows.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-1.5 font-medium text-[#FFFBEB]/90">
                        <Icon className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
                        {t(stat.label)}
                      </span>
                      <span className="font-serif-num font-bold text-[#FDE68A] tabular-nums">
                        {stat.value}/100
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#FFFBEB]/15">
                      <div
                        className={`h-full rounded-full ${stat.barColor} transition-all duration-500`}
                        style={{ width: `${stat.value}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quote */}
            <p className="border-t border-[#FFFBEB]/10 pt-2.5 text-xs italic leading-relaxed text-[#FDE68A]/90">
              "{t(lesson.cardQuote)}"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
