import { useScript } from '../context/ScriptContext';

interface ScriptToggleProps {
  compact?: boolean;
}

export function ScriptToggle({ compact = false }: ScriptToggleProps) {
  const { script, setScript } = useScript();

  const btnHeight = compact ? 'min-h-[26px]' : 'min-h-[30px]';

  return (
    <div
      role="group"
      aria-label="లిపి ఎంపిక"
      className="inline-flex shrink-0 items-center rounded-lg border border-[#F59E0B]/35 bg-[#121033] p-0.5"
    >
      <button
        type="button"
        onClick={() => setScript('telugu')}
        aria-pressed={script === 'telugu'}
        className={`${btnHeight} whitespace-nowrap rounded-md px-2.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
          script === 'telugu'
            ? 'bg-[#F59E0B] text-[#1E1B4B]'
            : 'text-[#FDE68A]/80 hover:text-[#FFFBEB]'
        }`}
      >
        తెలుగు
      </button>
      <button
        type="button"
        onClick={() => setScript('tenglish')}
        aria-pressed={script === 'tenglish'}
        className={`${btnHeight} whitespace-nowrap rounded-md px-2.5 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
          script === 'tenglish'
            ? 'bg-[#F59E0B] text-[#1E1B4B]'
            : 'text-[#FDE68A]/80 hover:text-[#FFFBEB]'
        }`}
      >
        Tenglish
      </button>
    </div>
  );
}
