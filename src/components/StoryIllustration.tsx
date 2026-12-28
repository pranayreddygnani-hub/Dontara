import { useEffect, useState } from 'react';
import { Crown } from 'lucide-react';
import { IllustrationSceneId, TerritoryMapId } from '../types';
import { TerritoryMap } from './TerritoryMap';
import { ChapterSvgScenes } from './ChapterSvgScenes';
import { useScript } from '../context/ScriptContext';

interface StoryIllustrationProps {
  imageUrl?: string;
  svgSceneId?: IllustrationSceneId;
  mapId?: TerritoryMapId;
  showMap?: boolean;
  alt: string;
  caption: string;
}

function CustomGraphicNovelScene({ sceneId }: { sceneId: IllustrationSceneId }) {
  const { t } = useScript();
  switch (sceneId) {
    case 'vengi-scroll':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="వేంగి ఒడ్డు దిగ్విజయం">
          <defs>
            <linearGradient id="skyVengi" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E1B4B" />
              <stop offset="65%" stopColor="#312E81" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <rect width="400" height="280" fill="url(#skyVengi)" />
          <circle cx="295" cy="95" r="42" fill="#F59E0B" opacity="0.85" />
          <path d="M0 175 Q110 140 210 165 T400 155 L400 280 L0 280 Z" fill="#131136" stroke="#0F172A" strokeWidth="3" />
          <path d="M0 205 Q100 190 210 215 T400 200 L400 280 L0 280 Z" fill="#0F172A" />
          {/* Flowing Godavari-Krishna river */}
          <path d="M55 280 Q150 235 230 240 T380 215" fill="none" stroke="#F59E0B" strokeWidth="4" opacity="0.7" />
          <path d="M85 280 Q175 245 255 250 T400 228" fill="none" stroke="#FFFBEB" strokeWidth="1.5" opacity="0.5" />
          {/* Royal Chalukya Emblem & Palm Scroll */}
          <g transform="translate(80, 52)">
            <rect x="0" y="10" width="160" height="92" rx="6" fill="#FFFBEB" stroke="#1E1B4B" strokeWidth="3" />
            <rect x="-8" y="4" width="16" height="104" rx="8" fill="#D97706" stroke="#1E1B4B" strokeWidth="2.5" />
            <rect x="152" y="4" width="16" height="104" rx="8" fill="#D97706" stroke="#1E1B4B" strokeWidth="2.5" />
            <circle cx="80" cy="46" r="20" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="2.5" />
            <path d="M70 50 L80 34 L90 50 Z" fill="#F59E0B" />
            <line x1="30" y1="78" x2="130" y2="78" stroke="#1E1B4B" strokeWidth="3" strokeLinecap="round" />
            <line x1="45" y1="88" x2="115" y2="88" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'aihole-tablet':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="ఐహోళె శిలాశాసనం">
          <rect width="400" height="280" fill="#1E1B4B" />
          <circle cx="200" cy="140" r="120" fill="#F59E0B" opacity="0.14" />
          {/* Temple arch backdrop */}
          <path d="M40 280 L40 90 L200 28 L360 90 L360 280 Z" fill="#2E296B" stroke="#0F172A" strokeWidth="3" />
          {/* Stone inscription slab */}
          <rect x="115" y="55" width="170" height="195" rx="8" fill="#FDE68A" stroke="#0F172A" strokeWidth="4" />
          <rect x="127" y="67" width="146" height="171" rx="4" fill="#FFFBEB" stroke="#B45309" strokeWidth="2" />
          {/* Sun & Moon royal seal */}
          <circle cx="170" cy="95" r="13" fill="#F59E0B" stroke="#1E1B4B" strokeWidth="2" />
          <path d="M235 84 A12 12 0 1 0 235 106 A9 9 0 1 1 235 84 Z" fill="#1E1B4B" />
          {/* Engraved lines */}
          {[125, 143, 161, 179, 197, 215].map((y, idx) => (
            <line
              key={y}
              x1="145"
              y1={y}
              x2={idx % 2 === 0 ? 255 : 238}
              y2={y}
              stroke="#1E1B4B"
              strokeWidth="4"
              strokeLinecap="round"
            />
          ))}
        </svg>
      );

    case 'hampi-chariot':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="హంపి రాతి రథం">
          <defs>
            <linearGradient id="skyHampi" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E1B4B" />
              <stop offset="70%" stopColor="#7C2D12" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>
          <rect width="400" height="280" fill="url(#skyHampi)" />
          <circle cx="95" cy="85" r="36" fill="#FDE68A" opacity="0.85" />
          {/* Granite boulders */}
          <ellipse cx="65" cy="215" rx="70" ry="42" fill="#312E81" stroke="#0F172A" strokeWidth="3" />
          <ellipse cx="335" cy="210" rx="75" ry="48" fill="#312E81" stroke="#0F172A" strokeWidth="3" />
          <rect x="0" y="232" width="400" height="48" fill="#121033" />
          {/* Stone Chariot silhouette */}
          <g transform="translate(125, 86)">
            <polygon points="75,0 120,46 30,46" fill="#F59E0B" stroke="#0F172A" strokeWidth="3" />
            <rect x="35" y="46" width="80" height="68" fill="#FFFBEB" stroke="#0F172A" strokeWidth="3" />
            <rect x="55" y="64" width="40" height="50" fill="#1E1B4B" />
            <rect x="20" y="114" width="110" height="22" fill="#D97706" stroke="#0F172A" strokeWidth="3" />
            {/* Chariot wheels */}
            <circle cx="42" cy="142" r="18" fill="#FDE68A" stroke="#0F172A" strokeWidth="3" />
            <circle cx="42" cy="142" r="5" fill="#1E1B4B" />
            <circle cx="108" cy="142" r="18" fill="#FDE68A" stroke="#0F172A" strokeWidth="3" />
            <circle cx="108" cy="142" r="5" fill="#1E1B4B" />
          </g>
        </svg>
      );

    case 'tungabhadra-fort':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="తుంగభద్ర కోటలు">
          <rect width="400" height="280" fill="#1E1B4B" />
          <path d="M0 190 L400 190 L400 280 L0 280 Z" fill="#0F172A" />
          {/* Fortification walls & bastions */}
          <rect x="38" y="118" width="324" height="92" fill="#312E81" stroke="#0F172A" strokeWidth="3" />
          <rect x="60" y="76" width="64" height="134" fill="#4338CA" stroke="#0F172A" strokeWidth="3" />
          <rect x="276" y="76" width="64" height="134" fill="#4338CA" stroke="#0F172A" strokeWidth="3" />
          {/* Battlements */}
          {[42, 72, 102, 132, 162, 192, 222, 252, 282, 312, 342].map((x) => (
            <rect key={x} x={x} y="106" width="16" height="14" fill="#F59E0B" stroke="#0F172A" strokeWidth="2" />
          ))}
          {/* Main Gate */}
          <path d="M168 210 L168 150 A32 32 0 0 1 232 150 L232 210 Z" fill="#F59E0B" stroke="#0F172A" strokeWidth="3" />
          {/* Vijayanagara Banner */}
          <line x1="200" y1="40" x2="200" y2="118" stroke="#FFFBEB" strokeWidth="3" />
          <polygon points="200,42 252,56 200,72" fill="#F59E0B" stroke="#0F172A" strokeWidth="2" />
          {/* River waves */}
          <path d="M20 245 Q90 230 160 245 T300 245 T390 245" fill="none" stroke="#F59E0B" strokeWidth="3" opacity="0.65" />
        </svg>
      );

    case 'vijayanagara-coins':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="బంగారు గద్యాణ నాణేలు">
          <rect width="400" height="280" fill="#121033" />
          <circle cx="200" cy="140" r="118" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="2" strokeDasharray="6 6" />
          {/* Large Gold Coin */}
          <circle cx="170" cy="138" r="68" fill="#F59E0B" stroke="#0F172A" strokeWidth="4" />
          <circle cx="170" cy="138" r="54" fill="#FDE68A" stroke="#92400E" strokeWidth="2" />
          <path d="M170 100 L184 128 L212 132 L190 152 L196 178 L170 164 L144 178 L150 152 L128 132 L156 128 Z" fill="#B45309" stroke="#0F172A" strokeWidth="2" />
          {/* Secondary Coin */}
          <circle cx="268" cy="168" r="46" fill="#D97706" stroke="#0F172A" strokeWidth="3.5" />
          <circle cx="268" cy="168" r="35" fill="#F59E0B" stroke="#FFFBEB" strokeWidth="1.5" />
          <circle cx="268" cy="168" r="14" fill="#1E1B4B" />
        </svg>
      );

    case 'kakatiya-sword':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="రాయగజకేసరి కత్తి">
          <rect width="400" height="280" fill="#1E1B4B" />
          <polygon points="0,280 200,50 400,280" fill="#312E81" opacity="0.55" />
          {/* Shield */}
          <path d="M135 72 L265 72 L265 155 Q265 215 200 242 Q135 215 135 155 Z" fill="#B45309" stroke="#0F172A" strokeWidth="4" />
          <path d="M150 86 L250 86 L250 152 Q250 200 200 222 Q150 200 150 152 Z" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="2.5" />
          {/* Crossed Swords */}
          <line x1="85" y1="225" x2="315" y2="55" stroke="#FFFBEB" strokeWidth="10" strokeLinecap="round" />
          <line x1="85" y1="225" x2="315" y2="55" stroke="#0F172A" strokeWidth="2" />
          <line x1="315" y1="225" x2="85" y2="55" stroke="#FFFBEB" strokeWidth="10" strokeLinecap="round" />
          <line x1="315" y1="225" x2="85" y2="55" stroke="#0F172A" strokeWidth="2" />
          {/* Center Sun Emblem */}
          <circle cx="200" cy="142" r="24" fill="#F59E0B" stroke="#0F172A" strokeWidth="3" />
          <circle cx="200" cy="142" r="10" fill="#FFFBEB" />
        </svg>
      );

    case 'motupalli-ship':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="మోటుపల్లి ఓడ వాణిజ్యం">
          <defs>
            <linearGradient id="skyShip" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E1B4B" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
          </defs>
          <rect width="400" height="280" fill="url(#skyShip)" />
          <circle cx="310" cy="78" r="32" fill="#FDE68A" />
          {/* Sea */}
          <rect x="0" y="195" width="400" height="85" fill="#0F172A" />
          <path d="M0 205 Q50 192 100 205 T200 205 T300 205 T400 205" fill="none" stroke="#F59E0B" strokeWidth="3" />
          {/* Merchant Ship */}
          <g transform="translate(95, 58)">
            <line x1="105" y1="10" x2="105" y2="128" stroke="#FFFBEB" strokeWidth="5" />
            <path d="M105 18 Q185 52 162 110 L105 110 Z" fill="#FFFBEB" stroke="#0F172A" strokeWidth="3" />
            <path d="M98 30 Q42 62 56 110 L98 110 Z" fill="#FDE68A" stroke="#0F172A" strokeWidth="3" />
            <path d="M30 122 L188 122 L160 156 L58 156 Z" fill="#D97706" stroke="#0F172A" strokeWidth="3.5" />
          </g>
        </svg>
      );

    case 'kondaveedu-pillar':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="విజయస్తంభం">
          <rect width="400" height="280" fill="#1E1B4B" />
          <polygon points="0,280 95,140 190,280" fill="#312E81" stroke="#0F172A" strokeWidth="3" />
          <polygon points="210,280 310,130 400,280" fill="#312E81" stroke="#0F172A" strokeWidth="3" />
          {/* Victory Pillar */}
          <rect x="172" y="54" width="56" height="196" fill="#F59E0B" stroke="#0F172A" strokeWidth="3.5" />
          <rect x="155" y="232" width="90" height="28" fill="#D97706" stroke="#0F172A" strokeWidth="3" />
          <polygon points="200,20 232,54 168,54" fill="#FFFBEB" stroke="#0F172A" strokeWidth="3" />
          {/* Rays */}
          <circle cx="200" cy="40" r="64" fill="none" stroke="#FDE68A" strokeWidth="2" strokeDasharray="5 7" />
        </svg>
      );

    case 'amuktamalyada-palm':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="ఆముక్తమాల్యద తాళపత్రాలు">
          <rect width="400" height="280" fill="#121033" />
          <circle cx="200" cy="140" r="108" fill="#1E1B4B" />
          {/* Palm leaf manuscript stack */}
          <g transform="translate(65, 86) rotate(-5)">
            <rect x="0" y="24" width="270" height="72" rx="12" fill="#D97706" stroke="#0F172A" strokeWidth="3" />
            <rect x="8" y="10" width="270" height="72" rx="12" fill="#FFFBEB" stroke="#0F172A" strokeWidth="3.5" />
            <circle cx="42" cy="46" r="7" fill="#B45309" stroke="#0F172A" strokeWidth="2" />
            <circle cx="242" cy="46" r="7" fill="#B45309" stroke="#0F172A" strokeWidth="2" />
            <line x1="68" y1="34" x2="216" y2="34" stroke="#1E1B4B" strokeWidth="4" strokeLinecap="round" />
            <line x1="68" y1="48" x2="205" y2="48" stroke="#1E1B4B" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="68" y1="62" x2="188" y2="62" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
          </g>
          {/* Stylus pen */}
          <line x1="255" y1="44" x2="328" y2="195" stroke="#F59E0B" strokeWidth="8" strokeLinecap="round" />
          <line x1="255" y1="44" x2="328" y2="195" stroke="#0F172A" strokeWidth="2" />
        </svg>
      );

    case 'tiber-twins':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="పాలటైన్ కొండపై కొత్త ఊరు">
          <defs>
            <linearGradient id="skyTiber" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E1B4B" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
          </defs>
          <rect width="400" height="280" fill="url(#skyTiber)" />
          <circle cx="305" cy="78" r="36" fill="#FDE68A" opacity="0.85" />
          {/* Palatine Hill */}
          <path d="M0 190 Q120 115 245 160 T400 175 L400 280 L0 280 Z" fill="#312E81" stroke="#0F172A" strokeWidth="3" />
          {/* Early Stone Wall & Gate */}
          <rect x="85" y="102" width="155" height="58" fill="#FFFBEB" stroke="#0F172A" strokeWidth="3" />
          {[90, 118, 146, 174, 202, 224].map((x) => (
            <rect key={x} x={x} y="90" width="14" height="12" fill="#F59E0B" stroke="#0F172A" strokeWidth="2" />
          ))}
          <path d="M145 160 L145 124 A18 18 0 0 1 181 124 L181 160 Z" fill="#1E1B4B" stroke="#0F172A" strokeWidth="2.5" />
          {/* Tiber River */}
          <path d="M0 232 Q115 205 225 228 T400 212 L400 280 L0 280 Z" fill="#0F172A" />
          <path d="M20 250 Q120 234 235 252 T395 238" fill="none" stroke="#F59E0B" strokeWidth="3" opacity="0.7" />
        </svg>
      );

    case 'roman-senate-early':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="తొలి రోమన్ సెనేట్">
          <rect width="400" height="280" fill="#1E1B4B" />
          <polygon points="40,86 200,26 360,86" fill="#F59E0B" stroke="#0F172A" strokeWidth="3.5" />
          <rect x="52" y="86" width="296" height="154" fill="#121033" stroke="#0F172A" strokeWidth="3" />
          {[78, 134, 266, 322].map((x) => (
            <g key={x}>
              <rect x={x - 12} y="86" width="24" height="154" fill="#FFFBEB" stroke="#0F172A" strokeWidth="3" />
              <rect x={x - 16} y="86" width="32" height="14" fill="#FDE68A" stroke="#0F172A" strokeWidth="2" />
            </g>
          ))}
          {/* Senate Scroll & Eagle */}
          <circle cx="200" cy="145" r="34" fill="#F59E0B" stroke="#0F172A" strokeWidth="3" />
          <path d="M180 150 L200 124 L220 150 L200 144 Z" fill="#1E1B4B" />
          <rect x="20" y="240" width="360" height="40" fill="#0F172A" />
        </svg>
      );

    case 'palatine-walls':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="రోమన్లు సబైన్ల ఐక్యత">
          <rect width="400" height="280" fill="#121033" />
          <circle cx="200" cy="135" r="102" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="2.5" />
          {/* Twin Shields Joined */}
          <circle cx="152" cy="138" r="56" fill="#B45309" stroke="#0F172A" strokeWidth="4" />
          <circle cx="152" cy="138" r="40" fill="#F59E0B" stroke="#FFFBEB" strokeWidth="2" />
          <circle cx="248" cy="138" r="56" fill="#312E81" stroke="#0F172A" strokeWidth="4" />
          <circle cx="248" cy="138" r="40" fill="#FFFBEB" stroke="#1E1B4B" strokeWidth="2" />
          {/* Olive Branch */}
          <path d="M140 218 Q200 184 260 218" fill="none" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'numa-temple':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="జానస్ గుడి మరియు 12 నెలల క్యాలెండర్">
          <rect width="400" height="280" fill="#1E1B4B" />
          <circle cx="200" cy="138" r="112" fill="#312E81" opacity="0.45" />
          {/* Calendar Wheel */}
          <circle cx="200" cy="138" r="88" fill="#FFFBEB" stroke="#0F172A" strokeWidth="4" />
          <circle cx="200" cy="138" r="66" fill="#121033" stroke="#F59E0B" strokeWidth="3" />
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x1 = 200 + Math.cos(angle) * 66;
            const y1 = 138 + Math.sin(angle) * 66;
            const x2 = 200 + Math.cos(angle) * 86;
            const y2 = 138 + Math.sin(angle) * 86;
            return (
              <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#0F172A" strokeWidth="2.5" />
            );
          })}
          {/* Temple Gate at Center */}
          <rect x="174" y="106" width="52" height="64" fill="#F59E0B" stroke="#0F172A" strokeWidth="3" />
          <line x1="200" y1="106" x2="200" y2="170" stroke="#1E1B4B" strokeWidth="3" />
        </svg>
      );

    case 'cloaca-servian':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="సెర్వియస్ రాతి గోడ">
          <rect width="400" height="280" fill="#1E1B4B" />
          <rect x="0" y="210" width="400" height="70" fill="#0F172A" />
          {/* Massive Servian Stone Wall */}
          <rect x="28" y="88" width="344" height="128" fill="#4338CA" stroke="#0F172A" strokeWidth="3.5" />
          {[36, 86, 136, 186, 236, 286, 336].map((x) => (
            <rect key={x} x={x} y="70" width="28" height="18" fill="#F59E0B" stroke="#0F172A" strokeWidth="2.5" />
          ))}
          {/* Arched Cloaca / Gate */}
          <path d="M150 216 L150 144 A50 50 0 0 1 250 144 L250 216 Z" fill="#121033" stroke="#F59E0B" strokeWidth="4" />
          <path d="M170 216 L170 154 A30 30 0 0 1 230 154 L230 216 Z" fill="#F59E0B" opacity="0.8" />
        </svg>
      );

    case 'tarquin-tyranny':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="టార్క్విన్ రాజు పతనం">
          <defs>
            <linearGradient id="skyTarquin" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#7F1D1D" />
            </linearGradient>
          </defs>
          <rect width="400" height="280" fill="url(#skyTarquin)" />
          {/* Tilted Fallen Crown */}
          <g transform="translate(135, 92) rotate(18)">
            <polygon points="10,70 25,18 52,48 75,10 98,48 125,18 140,70" fill="#F59E0B" stroke="#0F172A" strokeWidth="4" />
            <rect x="10" y="70" width="130" height="20" fill="#D97706" stroke="#0F172A" strokeWidth="3.5" />
          </g>
          {/* Crack / Lightning */}
          <polyline points="200,18 182,78 212,92 188,162" fill="none" stroke="#FFFBEB" strokeWidth="4" strokeLinecap="round" />
          <rect x="0" y="218" width="400" height="62" fill="#121033" />
        </svg>
      );

    case 'brutus-oath':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="గణతంత్ర ప్రమాణం">
          <rect width="400" height="280" fill="#1E1B4B" />
          <circle cx="200" cy="140" r="106" fill="#312E81" opacity="0.5" />
          {/* Oath Scroll */}
          <rect x="96" y="54" width="208" height="172" rx="10" fill="#FFFBEB" stroke="#0F172A" strokeWidth="4" />
          <rect x="112" y="70" width="176" height="140" rx="4" fill="#FEF3C7" stroke="#B45309" strokeWidth="2" />
          {/* Sword upright through laurel */}
          <circle cx="200" cy="138" r="38" fill="none" stroke="#D97706" strokeWidth="5" strokeDasharray="8 4" />
          <line x1="200" y1="84" x2="200" y2="196" stroke="#1E1B4B" strokeWidth="8" strokeLinecap="round" />
          <line x1="176" y1="168" x2="224" y2="168" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );

    case 'consuls-fasces':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="ఇద్దరు కాన్సుల్స్ మరియు ఫాస్సెస్">
          <rect width="400" height="280" fill="#121033" />
          {/* Twin Consul Chairs / Pillars */}
          <rect x="74" y="64" width="90" height="152" rx="10" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="3" />
          <rect x="236" y="64" width="90" height="152" rx="10" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="3" />
          <circle cx="119" cy="116" r="24" fill="#F59E0B" stroke="#0F172A" strokeWidth="3" />
          <circle cx="281" cy="116" r="24" fill="#F59E0B" stroke="#0F172A" strokeWidth="3" />
          {/* Center Fasces Bundle */}
          <rect x="188" y="48" width="24" height="184" rx="4" fill="#D97706" stroke="#0F172A" strokeWidth="3" />
          <path d="M212 70 L254 88 L212 114 Z" fill="#FFFBEB" stroke="#0F172A" strokeWidth="3" />
          {[95, 130, 165, 200].map((y) => (
            <line key={y} x1="184" y1={y} x2="216" y2={y + 8} stroke="#7C2D12" strokeWidth="3.5" />
          ))}
        </svg>
      );

    case 'horatius-bridge':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="గణతంత్ర కాపుదల">
          <defs>
            <linearGradient id="skyBridge" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E1B4B" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <rect width="400" height="280" fill="url(#skyBridge)" />
          <rect x="0" y="196" width="400" height="84" fill="#0F172A" />
          {/* Wooden Bridge Arches */}
          <rect x="18" y="138" width="364" height="20" fill="#B45309" stroke="#0F172A" strokeWidth="3" />
          <path d="M30 196 A65 44 0 0 1 160 196" fill="none" stroke="#F59E0B" strokeWidth="6" />
          <path d="M160 196 A65 44 0 0 1 290 196" fill="none" stroke="#F59E0B" strokeWidth="6" />
          <path d="M290 196 A65 44 0 0 1 390 196" fill="none" stroke="#F59E0B" strokeWidth="6" />
          {/* Heroic Silhouette */}
          <circle cx="195" cy="96" r="14" fill="#FFFBEB" stroke="#0F172A" strokeWidth="2.5" />
          <rect x="182" y="110" width="26" height="32" rx="4" fill="#7F1D1D" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="174" cy="124" r="16" fill="#F59E0B" stroke="#0F172A" strokeWidth="2.5" />
        </svg>
      );

    case 'lake-regillus':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="లేక్ రెగిల్లస్ యుద్ధం">
          <defs>
            <linearGradient id="skyRegillus" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E1B4B" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
          </defs>
          <rect width="400" height="280" fill="url(#skyRegillus)" />
          <circle cx="200" cy="108" r="46" fill="#FDE68A" opacity="0.75" />
          <path d="M0 165 Q100 130 200 155 T400 145 L400 280 L0 280 Z" fill="#121033" />
          {/* Lake Water */}
          <path d="M0 205 Q110 185 215 205 T400 195 L400 280 L0 280 Z" fill="#0F172A" />
          <path d="M35 235 Q130 220 220 238 T380 226" fill="none" stroke="#F59E0B" strokeWidth="3" />
          {/* Crossed Spears */}
          <line x1="125" y1="210" x2="275" y2="75" stroke="#FFFBEB" strokeWidth="6" strokeLinecap="round" />
          <line x1="275" y1="210" x2="125" y2="75" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );

    case 'foedus-cassianum':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="ఫోడస్ కాసియానమ్ ఒప్పంద స్తంభం">
          <rect width="400" height="280" fill="#121033" />
          <circle cx="200" cy="140" r="110" fill="#1E1B4B" />
          {/* Bronze Treaty Pillar */}
          <rect x="135" y="42" width="130" height="196" rx="8" fill="#D97706" stroke="#0F172A" strokeWidth="4" />
          <rect x="147" y="54" width="106" height="172" rx="4" fill="#F59E0B" stroke="#7C2D12" strokeWidth="2" />
          <circle cx="200" cy="88" r="18" fill="#1E1B4B" stroke="#FFFBEB" strokeWidth="2" />
          {[124, 144, 164, 184, 204].map((y) => (
            <line key={y} x1="164" y1={y} x2="236" y2={y} stroke="#1E1B4B" strokeWidth="4" strokeLinecap="round" />
          ))}
        </svg>
      );

    case 'latin-alliance':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="లాటిన్ లీగ్ మైత్రి కూటమి">
          <rect width="400" height="280" fill="#1E1B4B" />
          <path d="M0 198 Q100 158 200 185 T400 168 L400 280 L0 280 Z" fill="#0F172A" />
          {/* Three Allied Banners */}
          {[100, 200, 300].map((x, idx) => (
            <g key={x}>
              <line x1={x} y1="48" x2={x} y2="215" stroke="#FFFBEB" strokeWidth="4" />
              <polygon
                points={`${x},52 ${x + 56},70 ${x},92`}
                fill={idx === 1 ? '#F59E0B' : '#B45309'}
                stroke="#0F172A"
                strokeWidth="2.5"
              />
            </g>
          ))}
          <path d="M100 140 Q200 168 300 140" fill="none" stroke="#FDE68A" strokeWidth="3" strokeDasharray="6 6" />
        </svg>
      );

    case 'patricians-senate':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="100 మంది సెనేటర్లు - పెట్రీషియన్లు">
          <rect width="400" height="280" fill="#1E1B4B" />
          <circle cx="200" cy="138" r="112" fill="#121033" stroke="#F59E0B" strokeWidth="2.5" />
          {/* Curved Roman Senate Benches */}
          <path d="M58 215 Q200 138 342 215" fill="none" stroke="#D97706" strokeWidth="14" strokeLinecap="round" />
          <path d="M84 182 Q200 116 316 182" fill="none" stroke="#F59E0B" strokeWidth="12" strokeLinecap="round" />
          {/* Senator Toga Figures */}
          {[118, 160, 200, 240, 282].map((cx, i) => (
            <g key={cx}>
              <circle cx={cx} cy={104 - (i === 2 ? 12 : i === 1 || i === 3 ? 6 : 0)} r="12" fill="#FFFBEB" stroke="#0F172A" strokeWidth="2.5" />
              <path
                d={`M${cx - 14} ${144 - (i === 2 ? 10 : 0)} Q${cx} ${116 - (i === 2 ? 10 : 0)} ${cx + 14} ${144 - (i === 2 ? 10 : 0)} Z`}
                fill={i === 2 ? '#F59E0B' : '#FFFBEB'}
                stroke="#0F172A"
                strokeWidth="2.5"
              />
            </g>
          ))}
          {/* Laurel Wreath */}
          <circle cx="200" cy="222" r="24" fill="#F59E0B" stroke="#0F172A" strokeWidth="3" />
          <circle cx="200" cy="222" r="10" fill="#1E1B4B" />
        </svg>
      );

    case 'rashtrakuta-vassal':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="రాష్ట్రకూటుల సామంతులు">
          <rect width="400" height="280" fill="#1E1B4B" />
          <circle cx="200" cy="130" r="105" fill="#121033" stroke="#F59E0B" strokeWidth="2.5" />
          {/* Rashtrakuta Garuda Banner & Vassal Shield */}
          <line x1="128" y1="36" x2="128" y2="236" stroke="#FFFBEB" strokeWidth="5" />
          <polygon points="128,40 228,64 128,92" fill="#B45309" stroke="#0F172A" strokeWidth="3" />
          <path d="M185 110 L295 110 L295 178 Q295 224 240 245 Q185 224 185 178 Z" fill="#312E81" stroke="#F59E0B" strokeWidth="3.5" />
          <circle cx="240" cy="166" r="24" fill="#F59E0B" stroke="#0F172A" strokeWidth="2.5" />
          <path d="M228 172 L240 152 L252 172 Z" fill="#1E1B4B" />
        </svg>
      );

    case 'kalyani-chalukya-rise':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="హనుమకొండ చెరువులు మరియు దేవాలయ కట్టడం">
          <defs>
            <linearGradient id="skyKalyani" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E1B4B" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
          </defs>
          <rect width="400" height="280" fill="url(#skyKalyani)" />
          <circle cx="96" cy="76" r="32" fill="#FDE68A" opacity="0.85" />
          <path d="M0 175 L400 175 L400 280 L0 280 Z" fill="#0F172A" />
          {/* Irrigation Tank / Bund */}
          <path d="M25 220 Q120 202 220 220 T390 212" fill="none" stroke="#38BDF8" strokeWidth="4" opacity="0.8" />
          <path d="M40 246 Q140 232 245 246 T385 240" fill="none" stroke="#F59E0B" strokeWidth="2.5" opacity="0.7" />
          {/* Early Hanumakonda Shrine */}
          <polygon points="225,58 275,112 175,112" fill="#F59E0B" stroke="#0F172A" strokeWidth="3" />
          <rect x="182" y="112" width="86" height="68" fill="#FFFBEB" stroke="#0F172A" strokeWidth="3" />
          <rect x="210" y="135" width="30" height="45" fill="#1E1B4B" />
        </svg>
      );

    case 'hanumakonda-sovereignty':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="1163 హనుమకొండ వేయి స్తంభాల గుడి శాసనం">
          <rect width="400" height="280" fill="#121033" />
          <circle cx="200" cy="140" r="115" fill="#1E1B4B" />
          {/* Thousand Pillar Shrine Silhouette & Royal Crown */}
          <rect x="65" y="102" width="270" height="126" fill="#312E81" stroke="#0F172A" strokeWidth="3" />
          {[88, 128, 168, 208, 248, 288].map((x) => (
            <rect key={x} x={x} y="108" width="16" height="114" fill="#FFFBEB" stroke="#0F172A" strokeWidth="2.5" />
          ))}
          <polygon points="150,48 200,18 250,48 235,88 165,88" fill="#F59E0B" stroke="#0F172A" strokeWidth="3.5" />
          <rect x="40" y="228" width="320" height="28" fill="#D97706" stroke="#0F172A" strokeWidth="3" />
        </svg>
      );

    case 'palnati-coastal-andhra':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="పల్నాటి యుద్ధం మరియు కోస్తాంధ్ర విస్తరణ">
          <rect width="400" height="280" fill="#1E1B4B" />
          {/* Map-like Coastal Curve & Rivers */}
          <path d="M270 0 Q235 90 250 165 T210 280 L400 280 L400 0 Z" fill="#0F172A" stroke="#F59E0B" strokeWidth="3" />
          <path d="M20 90 Q120 125 245 142" fill="none" stroke="#F59E0B" strokeWidth="4" strokeDasharray="7 5" />
          <path d="M25 180 Q130 168 232 190" fill="none" stroke="#38BDF8" strokeWidth="3.5" />
          {/* Advancing Kakatiya Arrows */}
          <circle cx="95" cy="110" r="22" fill="#F59E0B" stroke="#0F172A" strokeWidth="3" />
          <polygon points="212,132 238,144 210,156" fill="#F59E0B" stroke="#0F172A" strokeWidth="2" />
          <polygon points="196,178 222,190 194,202" fill="#FFFBEB" stroke="#0F172A" strokeWidth="2" />
        </svg>
      );

    case 'delhi-sultanate-fall':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="1323 ఓరుగల్లు ముట్టడి మరియు పతనం">
          <defs>
            <linearGradient id="skyFall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#7F1D1D" />
            </linearGradient>
          </defs>
          <rect width="400" height="280" fill="url(#skyFall)" />
          {/* Fortified Orugallu Gate Under Siege */}
          <rect x="70" y="94" width="260" height="146" fill="#1E1B4B" stroke="#0F172A" strokeWidth="3.5" />
          <path d="M160 240 L160 156 A40 40 0 0 1 240 156 L240 240 Z" fill="#0F172A" stroke="#F59E0B" strokeWidth="3" />
          {/* Smoke / Fire Flashes */}
          <circle cx="112" cy="76" r="24" fill="#F59E0B" opacity="0.6" />
          <circle cx="288" cy="84" r="20" fill="#F59E0B" opacity="0.55" />
          <line x1="30" y1="226" x2="128" y2="165" stroke="#FFFBEB" strokeWidth="5" strokeLinecap="round" />
          <line x1="370" y1="226" x2="272" y2="165" stroke="#FFFBEB" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    case 'kakatiya-ramappa-arch':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="రామప్ప ఆలయం ఇసుక పునాది మరియు తేలే ఇటుకలు">
          <rect width="400" height="280" fill="#1E1B4B" />
          {/* Sandbox Foundation Layer */}
          <rect x="35" y="218" width="330" height="36" rx="4" fill="#FDE68A" stroke="#0F172A" strokeWidth="3" />
          <circle cx="80" cy="236" r="2.5" fill="#92400E" />
          <circle cx="135" cy="232" r="2" fill="#92400E" />
          <circle cx="205" cy="240" r="2.5" fill="#92400E" />
          <circle cx="270" cy="234" r="2" fill="#92400E" />
          <circle cx="320" cy="238" r="2.5" fill="#92400E" />
          {/* Temple Base & Star-Shaped Pillars */}
          <rect x="55" y="188" width="290" height="30" fill="#312E81" stroke="#0F172A" strokeWidth="3" />
          {[92, 148, 252, 308].map((x) => (
            <rect key={x} x={x - 10} y="102" width="20" height="86" fill="#0F172A" stroke="#F59E0B" strokeWidth="2" />
          ))}
          {/* Stepped Shikharam (Floating Bricks) */}
          <polygon points="200,26 280,102 120,102" fill="#D97706" stroke="#0F172A" strokeWidth="3.5" />
          <line x1="145" y1="78" x2="255" y2="78" stroke="#FFFBEB" strokeWidth="2.5" />
          <line x1="168" y1="54" x2="232" y2="54" stroke="#FFFBEB" strokeWidth="2.5" />
          <circle cx="200" cy="20" r="8" fill="#F59E0B" stroke="#0F172A" strokeWidth="2" />
        </svg>
      );

    case 'kakatiya-literature-palms':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="తెలుగు దేశీ నానుడి తాళపత్రాలు">
          <rect width="400" height="280" fill="#121033" />
          <circle cx="200" cy="140" r="112" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="2" strokeDasharray="6 6" />
          {/* Stacked Palm Manuscripts */}
          <g transform="translate(68, 76)">
            <rect x="12" y="42" width="256" height="68" rx="10" fill="#B45309" stroke="#0F172A" strokeWidth="3" />
            <rect x="4" y="22" width="256" height="68" rx="10" fill="#FDE68A" stroke="#0F172A" strokeWidth="3" />
            <rect x="0" y="0" width="256" height="68" rx="10" fill="#FFFBEB" stroke="#0F172A" strokeWidth="3.5" />
            <circle cx="32" cy="34" r="6" fill="#B45309" />
            <circle cx="224" cy="34" r="6" fill="#B45309" />
            <line x1="56" y1="24" x2="198" y2="24" stroke="#1E1B4B" strokeWidth="4" strokeLinecap="round" />
            <line x1="56" y1="38" x2="188" y2="38" stroke="#1E1B4B" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="56" y1="52" x2="168" y2="52" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
          </g>
          {/* Brass Oil Lamp */}
          <path d="M182 222 L218 222 L210 242 L190 242 Z" fill="#F59E0B" stroke="#0F172A" strokeWidth="2.5" />
          <path d="M200 198 Q210 210 200 220 Q190 210 200 198 Z" fill="#FDE68A" />
        </svg>
      );

    case 'kakatiya-golaki-charity':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="గోళకీ మఠం ప్రజా సేవలు">
          <rect width="400" height="280" fill="#1E1B4B" />
          <rect x="0" y="216" width="400" height="64" fill="#0F172A" />
          {/* Three Community Pavilions: Hospital, School, Satram */}
          {[78, 200, 322].map((cx, idx) => (
            <g key={cx}>
              <polygon points={`${cx},64 ${cx + 46},110 ${cx - 46},110`} fill="#F59E0B" stroke="#0F172A" strokeWidth="3" />
              <rect x={cx - 38} y="110" width="76" height="106" fill="#FFFBEB" stroke="#0F172A" strokeWidth="3" />
              <path d={`M${cx - 16} 216 L${cx - 16} 162 A16 16 0 0 1 ${cx + 16} 162 L${cx + 16} 216 Z`} fill="#1E1B4B" />
              <circle cx={cx} cy="132" r="9" fill={idx === 0 ? '#DC2626' : idx === 1 ? '#1E1B4B' : '#D97706'} />
            </g>
          ))}
        </svg>
      );

    case 'orugallu-liberation':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="1336 ఓరుగల్లు విముక్తి మరియు కాపయ నాయకుడి విజయ పతాకం">
          <defs>
            <linearGradient id="skyLiberation" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E1B4B" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <rect width="400" height="280" fill="url(#skyLiberation)" />
          <circle cx="200" cy="112" r="56" fill="#FDE68A" opacity="0.25" />
          {/* Kakatiya Kirti Toranam Silhouette */}
          <rect x="108" y="88" width="22" height="152" fill="#0F172A" stroke="#F59E0B" strokeWidth="2.5" />
          <rect x="270" y="88" width="22" height="152" fill="#0F172A" stroke="#F59E0B" strokeWidth="2.5" />
          <rect x="86" y="74" width="228" height="22" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="3" />
          <path d="M130 96 Q200 132 270 96" fill="none" stroke="#F59E0B" strokeWidth="4" />
          {/* Victory Standard Raised Above */}
          <line x1="200" y1="18" x2="200" y2="195" stroke="#FFFBEB" strokeWidth="4.5" />
          <polygon points="200,22 288,44 200,70" fill="#F59E0B" stroke="#0F172A" strokeWidth="3" />
          <circle cx="228" cy="46" r="8" fill="#1E1B4B" />
          <rect x="0" y="236" width="400" height="44" fill="#0F172A" />
        </svg>
      );

    case 'reddy-kingdom-kondaveedu':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="కొండవీడు గిరిదుర్గం మరియు శ్రీశైల మెట్ల దారి">
          <defs>
            <linearGradient id="skyKondaveedu" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#121033" />
              <stop offset="100%" stopColor="#92400E" />
            </linearGradient>
          </defs>
          <rect width="400" height="280" fill="url(#skyKondaveedu)" />
          {/* Distant Hills & Srisailam Stone Steps */}
          <path d="M0 245 L110 120 L215 190 L310 105 L400 220 L400 280 L0 280 Z" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="2.5" />
          {/* Kondaveedu Hilltop Citadel */}
          <rect x="262" y="72" width="96" height="42" fill="#312E81" stroke="#0F172A" strokeWidth="3" />
          <polygon points="262,72 276,56 290,72 304,56 318,72 332,56 346,72 358,56 358,72" fill="#F59E0B" stroke="#0F172A" strokeWidth="2" />
          {/* Stone Stairway & Irrigation Tank */}
          {[0, 1, 2, 3, 4, 5].map((step) => (
            <rect
              key={step}
              x={55 + step * 24}
              y={224 - step * 16}
              width="34"
              height="14"
              fill="#FFFBEB"
              stroke="#0F172A"
              strokeWidth="2.5"
            />
          ))}
          <path d="M18 254 Q130 236 245 254 T390 248" fill="none" stroke="#38BDF8" strokeWidth="4" />
        </svg>
      );

    case 'telugu-trinity-legacy':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="ముసునూరి, రేచర్ల, రెడ్డి రాజ్యాల సాంస్కృతిక త్రివేణి">
          <rect width="400" height="280" fill="#121033" />
          <circle cx="200" cy="138" r="112" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="2.5" />
          {/* Three Interlocking Royal Shields / Emblems */}
          <path d="M90 120 L156 120 L156 172 Q156 205 123 220 Q90 205 90 172 Z" fill="#312E81" stroke="#F59E0B" strokeWidth="3" />
          <path d="M244 120 L310 120 L310 172 Q310 205 277 220 Q244 205 244 172 Z" fill="#312E81" stroke="#F59E0B" strokeWidth="3" />
          <path d="M162 72 L238 72 L238 136 Q238 176 200 195 Q162 176 162 136 Z" fill="#D97706" stroke="#0F172A" strokeWidth="3.5" />
          {/* Golden Flame & Palm Leaf Scroll */}
          <path d="M200 94 Q216 116 200 138 Q184 116 200 94 Z" fill="#FFFBEB" />
          <rect x="132" y="218" width="136" height="24" rx="6" fill="#FFFBEB" stroke="#0F172A" strokeWidth="3" />
          <line x1="152" y1="230" x2="248" y2="230" stroke="#1E1B4B" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'chalukya-agama-society':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="తూర్పు చాళుక్య పంచారామ ఆలయాలు మరియు అగ్రహారాలు">
          <defs>
            <linearGradient id="skyChalukyaSoc" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E1B4B" />
              <stop offset="100%" stopColor="#92400E" />
            </linearGradient>
          </defs>
          <rect width="400" height="280" fill="url(#skyChalukyaSoc)" />
          <circle cx="200" cy="110" r="64" fill="#FDE68A" opacity="0.2" />
          {/* Pancharama Temple Towers */}
          {[96, 200, 304].map((cx, i) => (
            <g key={cx}>
              <polygon
                points={`${cx},${i === 1 ? 36 : 74} ${cx + (i === 1 ? 48 : 34)},${i === 1 ? 124 : 138} ${cx - (i === 1 ? 48 : 34)},${i === 1 ? 124 : 138}`}
                fill={i === 1 ? '#F59E0B' : '#312E81'}
                stroke="#0F172A"
                strokeWidth="3"
              />
              <rect
                x={cx - (i === 1 ? 40 : 28)}
                y={i === 1 ? 124 : 138}
                width={i === 1 ? 80 : 56}
                height={i === 1 ? 92 : 78}
                fill="#FFFBEB"
                stroke="#0F172A"
                strokeWidth="3"
              />
              <rect x={cx - 12} y="164" width="24" height="52" fill="#1E1B4B" />
            </g>
          ))}
          <rect x="0" y="216" width="400" height="64" fill="#0F172A" />
        </svg>
      );

    case 'kakatiya-women-tactics':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="కాకతీయ కోటల తంత్రం మరియు మహిళల దాతృత్వం">
          <rect width="400" height="280" fill="#121033" />
          <circle cx="200" cy="136" r="108" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="2.5" />
          {/* Concentric 4-Fort Ring Motifs */}
          <rect x="78" y="64" width="244" height="148" rx="14" fill="none" stroke="#F59E0B" strokeWidth="3" strokeDasharray="8 6" />
          <rect x="108" y="88" width="184" height="100" rx="10" fill="#312E81" stroke="#FFFBEB" strokeWidth="2.5" />
          {/* Central Heroic Shield & Lotus Motif */}
          <path d="M168 100 L232 100 L232 146 Q232 178 200 192 Q168 178 168 146 Z" fill="#F59E0B" stroke="#0F172A" strokeWidth="3" />
          <circle cx="200" cy="136" r="14" fill="#1E1B4B" />
          <path d="M192 140 L200 124 L208 140 Z" fill="#FFFBEB" />
          <rect x="42" y="232" width="316" height="22" fill="#B45309" stroke="#0F172A" strokeWidth="2.5" />
        </svg>
      );

    case 'reddy-food-trade':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="రెడ్డిరాజుల కాలపు పల్నాడు మరియు కోస్తా తిండి సంప్రదాయాలు">
          <rect width="400" height="280" fill="#1E1B4B" />
          <rect x="0" y="196" width="400" height="84" fill="#0F172A" />
          {/* Traditional Leaf / Brass Dining Platter & Bowls */}
          <ellipse cx="200" cy="168" rx="142" ry="62" fill="#D97706" stroke="#0F172A" strokeWidth="3.5" />
          <ellipse cx="200" cy="164" rx="124" ry="50" fill="#FFFBEB" stroke="#92400E" strokeWidth="2" />
          <circle cx="145" cy="158" r="24" fill="#FDE68A" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="205" cy="144" r="20" fill="#F59E0B" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="258" cy="160" r="22" fill="#B45309" stroke="#0F172A" strokeWidth="2.5" />
          {/* Brass Water Pitcher (Chembu) */}
          <ellipse cx="325" cy="96" rx="22" ry="26" fill="#F59E0B" stroke="#0F172A" strokeWidth="3" />
          <rect x="313" y="58" width="24" height="16" fill="#FDE68A" stroke="#0F172A" strokeWidth="2.5" />
          {/* Grain Stalks */}
          <path d="M56 118 Q72 62 96 42" fill="none" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
          <circle cx="72" cy="84" r="7" fill="#FDE68A" />
          <circle cx="84" cy="64" r="7" fill="#FDE68A" />
          <circle cx="96" cy="46" r="6" fill="#FDE68A" />
        </svg>
      );

    case 'vijayanagara-nayankara':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="తొలి విజయనగర ఆలయ బ్యాంకులు మరియు అమరనాయంకర పాలన">
          <defs>
            <linearGradient id="skyVijNay" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#121033" />
              <stop offset="100%" stopColor="#312E81" />
            </linearGradient>
          </defs>
          <rect width="400" height="280" fill="url(#skyVijNay)" />
          {/* Temple Mandapa Vault & Irrigation Reservoir */}
          <rect x="64" y="64" width="272" height="130" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="3" />
          <polygon points="48,64 200,24 352,64" fill="#F59E0B" stroke="#0F172A" strokeWidth="3" />
          {[96, 152, 248, 304].map((x) => (
            <rect key={x} x={x - 10} y="64" width="20" height="130" fill="#FFFBEB" stroke="#0F172A" strokeWidth="2.5" />
          ))}
          {/* Gold Coin Vault Emblem */}
          <circle cx="200" cy="128" r="28" fill="#F59E0B" stroke="#0F172A" strokeWidth="3" />
          <circle cx="200" cy="128" r="16" fill="#FDE68A" />
          {/* Tank Canal Flowing Forward */}
          <rect x="0" y="194" width="400" height="86" fill="#0F172A" />
          <path d="M25 232 Q125 212 215 232 T385 224" fill="none" stroke="#38BDF8" strokeWidth="4.5" />
          <path d="M40 256 Q145 240 235 256 T380 248" fill="none" stroke="#F59E0B" strokeWidth="2.5" />
        </svg>
      );

    case 'rayala-games-idioms':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="రాయల యుగపు పచ్చీసు, చదరంగం మరియు సాంస్కృతిక ఆటలు">
          <rect width="400" height="280" fill="#121033" />
          <circle cx="200" cy="140" r="115" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="2.5" />
          {/* Traditional Pachisi / Chadarangam Cross-Board */}
          <rect x="164" y="42" width="72" height="196" fill="#FFFBEB" stroke="#0F172A" strokeWidth="3" />
          <rect x="102" y="104" width="196" height="72" fill="#FFFBEB" stroke="#0F172A" strokeWidth="3" />
          <rect x="164" y="104" width="72" height="72" fill="#F59E0B" stroke="#0F172A" strokeWidth="3" />
          {/* Game Pawns & Cowrie Shells */}
          <circle cx="132" cy="140" r="12" fill="#B45309" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="268" cy="140" r="12" fill="#1E1B4B" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="200" cy="74" r="12" fill="#DC2626" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="200" cy="206" r="12" fill="#059669" stroke="#0F172A" strokeWidth="2.5" />
          {/* Kolatam Sticks */}
          <line x1="56" y1="62" x2="112" y2="108" stroke="#F59E0B" strokeWidth="7" strokeLinecap="round" />
          <line x1="344" y1="62" x2="288" y2="108" stroke="#FDE68A" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );

    case 'qutb-peerlu-ramadasu':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="భద్రాచలం రామదాసు, కూచిపూడి మరియు పీర్ల పండుగ సామరస్యం">
          <defs>
            <linearGradient id="skyQutbSoc" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#121033" />
              <stop offset="100%" stopColor="#1E1B4B" />
            </linearGradient>
          </defs>
          <rect width="400" height="280" fill="url(#skyQutbSoc)" />
          {/* Golconda Arch Framing Shrine & Alams */}
          <path d="M55 245 L55 128 Q55 44 200 32 Q345 44 345 128 L345 245 Z" fill="#312E81" stroke="#F59E0B" strokeWidth="3.5" />
          {/* Left: Bhadradri Gopuram */}
          <polygon points="130,86 168,144 92,144" fill="#F59E0B" stroke="#0F172A" strokeWidth="2.5" />
          <rect x="98" y="144" width="64" height="84" fill="#FFFBEB" stroke="#0F172A" strokeWidth="2.5" />
          {/* Right: Peerlu Alam Standard */}
          <line x1="270" y1="92" x2="270" y2="228" stroke="#FDE68A" strokeWidth="4.5" />
          <path d="M248 122 Q270 76 292 122 Q270 156 248 122 Z" fill="#F59E0B" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="270" cy="116" r="10" fill="#1E1B4B" />
          <rect x="0" y="228" width="400" height="52" fill="#0F172A" />
        </svg>
      );

    case 'company-anicut-cotton':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="ధవళేశ్వరం ఆనకట్ట మరియు చేనేత మార్పులు">
          <defs>
            <linearGradient id="skyCotton" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E1B4B" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
          </defs>
          <rect width="400" height="280" fill="url(#skyCotton)" />
          <circle cx="310" cy="64" r="30" fill="#FDE68A" opacity="0.85" />
          {/* Godavari Anicut Sluice Gates */}
          <rect x="28" y="114" width="344" height="44" fill="#FFFBEB" stroke="#0F172A" strokeWidth="3.5" />
          {[62, 118, 174, 230, 286, 342].map((x) => (
            <rect key={x} x={x - 14} y="124" width="28" height="34" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="2" />
          ))}
          {/* Cascading Irrigation Water */}
          <path d="M25 186 Q115 168 205 186 T380 180" fill="none" stroke="#38BDF8" strokeWidth="6" />
          <path d="M20 218 Q120 202 220 218 T385 212" fill="none" stroke="#38BDF8" strokeWidth="4.5" />
          {/* Handloom Shuttle Accent */}
          <path d="M120 250 Q200 232 280 250 Q200 268 120 250 Z" fill="#F59E0B" stroke="#0F172A" strokeWidth="2.5" />
        </svg>
      );

    case 'sangama-madurai-victory':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="కుమార కంపణుడి మధుర విజయం మరియు గంగాదేవి కావ్యం">
          <defs>
            <linearGradient id="skyMadurai" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E1B4B" />
              <stop offset="100%" stopColor="#92400E" />
            </linearGradient>
          </defs>
          <rect width="400" height="280" fill="url(#skyMadurai)" />
          {/* Madurai Southern Gopuram Silhouette */}
          <polygon points="200,32 252,196 148,196" fill="#312E81" stroke="#F59E0B" strokeWidth="3" />
          {[74, 106, 138, 170].map((y, idx) => (
            <line key={y} x1={182 - idx * 10} y1={y} x2={218 + idx * 10} y2={y} stroke="#F59E0B" strokeWidth="2.5" />
          ))}
          <rect x="180" y="144" width="40" height="52" fill="#0F172A" />
          {/* Southern Campaign Path & Victory Sword */}
          <path d="M24 226 Q110 198 190 226 T372 214" fill="none" stroke="#FDE68A" strokeWidth="4" strokeDasharray="7 5" />
          <circle cx="88" cy="118" r="24" fill="#F59E0B" stroke="#0F172A" strokeWidth="3" />
          <line x1="76" y1="130" x2="100" y2="106" stroke="#1E1B4B" strokeWidth="4.5" strokeLinecap="round" />
          <rect x="0" y="236" width="400" height="44" fill="#0F172A" />
        </svg>
      );

    case 'sangama-devaraya-dam':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="మొదటి దేవరాయల తుంగభద్ర ఆనకట్ట మరియు హంపి కాలువలు">
          <rect width="400" height="280" fill="#1E1B4B" />
          {/* Granite Hills & River Dam */}
          <path d="M0 135 L85 75 L165 125 L245 70 L335 120 L400 85 L400 185 L0 185 Z" fill="#121033" />
          <rect x="28" y="138" width="344" height="36" fill="#FDE68A" stroke="#0F172A" strokeWidth="3.5" />
          {[68, 128, 188, 248, 308].map((x) => (
            <rect key={x} x={x} y="146" width="24" height="28" fill="#1E1B4B" />
          ))}
          {/* 24km Aqueduct Channels */}
          <rect x="0" y="174" width="400" height="106" fill="#0F172A" />
          <path d="M18 212 Q115 194 215 212 T388 206" fill="none" stroke="#38BDF8" strokeWidth="6" />
          <path d="M30 246 Q135 228 245 246 T382 240" fill="none" stroke="#F59E0B" strokeWidth="3" />
        </svg>
      );

    case 'saluva-gajapati-clash':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="సాళువ నరసింహుడి కోస్తా కోటల పోరాటం">
          <rect width="400" height="280" fill="#121033" />
          <circle cx="200" cy="138" r="112" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="2.5" />
          {/* Two Opposing Banners & Coastal Fort */}
          <rect x="135" y="114" width="130" height="102" fill="#312E81" stroke="#0F172A" strokeWidth="3" />
          <polygon points="135,114 155,94 175,114 195,94 215,114 235,94 255,114 265,114" fill="#F59E0B" stroke="#0F172A" strokeWidth="2" />
          <line x1="88" y1="64" x2="88" y2="216" stroke="#FFFBEB" strokeWidth="4" />
          <polygon points="88,68 156,88 88,108" fill="#F59E0B" stroke="#0F172A" strokeWidth="2.5" />
          <line x1="312" y1="64" x2="312" y2="216" stroke="#FFFBEB" strokeWidth="4" />
          <polygon points="312,68 244,88 312,108" fill="#DC2626" stroke="#0F172A" strokeWidth="2.5" />
          <rect x="42" y="216" width="316" height="28" fill="#0F172A" />
        </svg>
      );

    case 'tuluva-raichur-1520':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="1520 రాయచూరు మహాసంగ్రామం">
          <defs>
            <linearGradient id="skyRaichur" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E1B4B" />
              <stop offset="100%" stopColor="#7F1D1D" />
            </linearGradient>
          </defs>
          <rect width="400" height="280" fill="url(#skyRaichur)" />
          {/* Krishna River Bank & Fort */}
          <path d="M0 196 Q120 176 235 196 T400 188 L400 280 L0 280 Z" fill="#0F172A" />
          <path d="M18 230 Q125 212 230 230 T385 224" fill="none" stroke="#38BDF8" strokeWidth="4.5" />
          {/* Crossed Sword & Victory Standard */}
          <rect x="135" y="76" width="130" height="96" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="3" />
          <line x1="78" y1="168" x2="145" y2="62" stroke="#FFFBEB" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="322" y1="168" x2="255" y2="62" stroke="#F59E0B" strokeWidth="5.5" strokeLinecap="round" />
          <circle cx="200" cy="122" r="24" fill="#F59E0B" stroke="#0F172A" strokeWidth="3" />
        </svg>
      );

    case 'tuluva-nagala-trade':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="నాగలాపురం పట్టణం మరియు అనంతసాగరం జలాశయాలు">
          <rect width="400" height="280" fill="#121033" />
          {/* Town Gateway & Tank Bund */}
          <rect x="128" y="56" width="144" height="114" fill="#312E81" stroke="#F59E0B" strokeWidth="3" />
          <polygon points="116,56 200,20 284,56" fill="#F59E0B" stroke="#0F172A" strokeWidth="3" />
          <path d="M174 170 L174 114 A26 26 0 0 1 226 114 L226 170 Z" fill="#0F172A" stroke="#FDE68A" strokeWidth="2.5" />
          <rect x="0" y="170" width="400" height="110" fill="#0F172A" />
          <path d="M20 206 Q115 186 215 206 T385 198" fill="none" stroke="#38BDF8" strokeWidth="5.5" />
          <path d="M35 238 Q135 222 240 238 T380 232" fill="none" stroke="#F59E0B" strokeWidth="3" />
        </svg>
      );

    case 'aravidu-penukonda-revival':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="1565 తర్వాత పెనుగొండలో తిరుమల దేవరాయల పునర్నిర్మాణం">
          <defs>
            <linearGradient id="skyPenukonda" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E1B4B" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
          </defs>
          <rect width="400" height="280" fill="url(#skyPenukonda)" />
          {/* Steep Penukonda Hill & Citadel */}
          <polygon points="40,224 145,74 265,74 360,224" fill="#121033" stroke="#F59E0B" strokeWidth="2.5" />
          <rect x="148" y="48" width="114" height="44" fill="#312E81" stroke="#F59E0B" strokeWidth="3" />
          <line x1="205" y1="16" x2="205" y2="50" stroke="#FFFBEB" strokeWidth="4" />
          <polygon points="205,18 255,30 205,42" fill="#F59E0B" stroke="#0F172A" strokeWidth="2" />
          {/* Treasure Caravan Silhouettes Ascending */}
          {[96, 152, 208].map((x, idx) => (
            <circle key={x} cx={x} cy={222 - idx * 14} r="12" fill="#FDE68A" stroke="#0F172A" strokeWidth="2.5" />
          ))}
          <rect x="0" y="224" width="400" height="56" fill="#0F172A" />
        </svg>
      );

    case 'toppuru-vellore-escape':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="వేలూరు కోట నుండి బాలుడు రామదేవరాయలను రక్షించిన యాచమ నాయకుడు">
          <defs>
            <linearGradient id="skyVelloreEsc" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#1E1B4B" />
            </linearGradient>
          </defs>
          <rect width="400" height="280" fill="url(#skyVelloreEsc)" />
          <circle cx="318" cy="58" r="24" fill="#FDE68A" opacity="0.7" />
          {/* Vellore Fort Wall & Moat */}
          <rect x="44" y="88" width="210" height="132" fill="#312E81" stroke="#F59E0B" strokeWidth="3" />
          <path d="M122 220 L122 152 A28 28 0 0 1 178 152 L178 220 Z" fill="#0F172A" stroke="#F59E0B" strokeWidth="2.5" />
          {/* Night Escape Torch & Loyal Rider */}
          <circle cx="292" cy="186" r="22" fill="#F59E0B" stroke="#0F172A" strokeWidth="3" />
          <path d="M225 208 Q268 188 340 208" fill="none" stroke="#38BDF8" strokeWidth="4" strokeDasharray="6 4" />
          <rect x="0" y="220" width="400" height="60" fill="#0F172A" />
        </svg>
      );

    case 'toppuru-coalition-clash':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="తోప్పూరు పోరులో రెండు మహా కూటముల మోహరింపు">
          <rect width="400" height="280" fill="#121033" />
          <rect x="0" y="208" width="400" height="72" fill="#0F172A" />
          {/* Loyalist Shield & Gold Banner (Left) */}
          <line x1="88" y1="42" x2="88" y2="210" stroke="#FFFBEB" strokeWidth="4.5" />
          <polygon points="88,46 168,68 88,92" fill="#F59E0B" stroke="#0F172A" strokeWidth="2.5" />
          <path d="M62 114 L124 114 L124 162 Q124 192 93 204 Q62 192 62 162 Z" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="3" />
          {/* Rebel Coalition Banner (Right) */}
          <line x1="312" y1="42" x2="312" y2="210" stroke="#FFFBEB" strokeWidth="4.5" />
          <polygon points="312,46 232,68 312,92" fill="#DC2626" stroke="#0F172A" strokeWidth="2.5" />
          <path d="M276 114 L338 114 L338 162 Q338 192 307 204 Q276 192 276 162 Z" fill="#312E81" stroke="#DC2626" strokeWidth="3" />
          {/* Cauvery River & Crossed Blades Center */}
          <line x1="168" y1="168" x2="232" y2="96" stroke="#FFFBEB" strokeWidth="5" strokeLinecap="round" />
          <line x1="232" y1="168" x2="168" y2="96" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
          <path d="M20 240 Q120 222 215 240 T385 234" fill="none" stroke="#38BDF8" strokeWidth="4.5" />
        </svg>
      );

    case 'ramappa-sandbox-blueprint':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('రామప్ప ఆలయ ఇసుక పునాది & తేలే ఇటుకల నిర్మాణ నమూనా')}>
          <defs>
            <linearGradient id="ramappaSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#121033" />
              <stop offset="100%" stopColor="#1E1B4B" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#ramappaSky)" />
          {/* Blueprint Grid */}
          <g stroke="#F59E0B" strokeOpacity="0.1" strokeWidth="1">
            {[40, 80, 120, 160, 200, 240, 280, 320, 360].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="300" />
            ))}
            {[40, 80, 120, 160, 200, 240].map((y) => (
              <line key={y} x1="0" y1={y} x2="400" y2={y} />
            ))}
          </g>
          {/* Floating Brick Vimana (Top) */}
          <polygon points="150,24 228,108 72,108" fill="#D97706" stroke="#FDE68A" strokeWidth="2.5" />
          <line x1="94" y1="86" x2="206" y2="86" stroke="#FFFBEB" strokeWidth="1.5" strokeDasharray="6 3" />
          <line x1="112" y1="64" x2="188" y2="64" stroke="#FFFBEB" strokeWidth="1.5" strokeDasharray="6 3" />
          <line x1="130" y1="44" x2="170" y2="44" stroke="#FFFBEB" strokeWidth="1.5" strokeDasharray="5 3" />
          <circle cx="150" cy="18" r="6" fill="#F59E0B" stroke="#FFFBEB" strokeWidth="1.5" />
          {/* Sandstone & Black Basalt Pillars */}
          <rect x="64" y="108" width="172" height="10" fill="#B45309" stroke="#FDE68A" strokeWidth="1.5" />
          {[80, 114, 186, 220].map((x) => (
            <rect key={x} x={x - 7} y="118" width="14" height="58" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.8" />
          ))}
          {/* Star Plinth */}
          <rect x="46" y="176" width="208" height="22" rx="2" fill="#92400E" stroke="#FDE68A" strokeWidth="2" />
          {/* Earth Cutaway + Sandbox Trench */}
          <rect x="0" y="198" width="400" height="102" fill="#291D16" />
          <rect x="40" y="198" width="220" height="66" rx="4" fill="#FDE68A" stroke="#F59E0B" strokeWidth="2.5" />
          {/* Sand + Lime + Jaggery grains */}
          <g fill="#92400E" opacity="0.65">
            {[55, 78, 102, 128, 152, 178, 204, 230, 248].map((x, idx) => (
              <circle key={x} cx={x} cy={216 + (idx % 3) * 14} r="2.2" />
            ))}
            {[66, 92, 116, 142, 168, 192, 218, 240].map((x, idx) => (
              <circle key={x} cx={x} cy={224 + ((idx + 1) % 3) * 14} r="1.8" />
            ))}
          </g>
          {/* Seismic wave arrows deflected by sandbox */}
          <path d="M10 245 Q22 235 34 245" fill="none" stroke="#38BDF8" strokeWidth="2.5" />
          <path d="M10 258 Q22 248 34 258" fill="none" stroke="#38BDF8" strokeWidth="2.5" />
          {/* Inset: Floating Brick in Water Bowl */}
          <g transform="translate(274, 24)">
            <rect x="0" y="0" width="112" height="104" rx="10" fill="#0F172A" stroke="#F59E0B" strokeWidth="2" />
            <ellipse cx="56" cy="56" rx="42" ry="18" fill="#0284C7" stroke="#7DD3FC" strokeWidth="2" />
            <rect x="34" y="34" width="44" height="22" rx="3" fill="#D97706" stroke="#FDE68A" strokeWidth="2" />
            <circle cx="44" cy="43" r="1.5" fill="#451A03" />
            <circle cx="56" cy="48" r="1.5" fill="#451A03" />
            <circle cx="67" cy="42" r="1.5" fill="#451A03" />
            <text x="56" y="88" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="700">
              {t('నీటిపై తేలే ఇటుక')}
            </text>
          </g>
          {/* Callout Labels */}
          <text x="274" y="152" fill="#FFFBEB" fontSize="10.5" fontWeight="700">{t('1. తేలికపాటి గోపురం')}</text>
          <text x="274" y="168" fill="#FDE68A" fontSize="9.5">{t('బరువు తగ్గించే గుల్ల ఇటుకలు')}</text>
          <text x="274" y="220" fill="#FFFBEB" fontSize="10.5" fontWeight="700">{t('2. ఇసుక పెట్టె పునాది')}</text>
          <text x="274" y="236" fill="#FDE68A" fontSize="9.5">{t('ఇసుక + సున్నం + బెల్లం')}</text>
          <text x="274" y="252" fill="#7DD3FC" fontSize="9.5">{t('భూకంప కుదుపుల తట్టుకోలు')}</text>
        </svg>
      );

    case 'thanjavur-ramp-blueprint':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('తంజావూరు పెరియ కోవిల్ 6 కి.మీ. మట్టి దారి & 80 టన్నుల కుంభం నిర్మాణం')}>
          <rect width="400" height="300" fill="#121033" />
          <g stroke="#F59E0B" strokeOpacity="0.09" strokeWidth="1">
            {[50, 100, 150, 200, 250, 300, 350].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="300" />
            ))}
            {[50, 100, 150, 200, 250].map((y) => (
              <line key={y} x1="0" y1={y} x2="400" y2={y} />
            ))}
          </g>
          {/* Ground */}
          <rect x="0" y="248" width="400" height="52" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="1.5" />
          {/* 66m Hollow-Core Granite Vimana */}
          <polygon points="88,44 146,248 30,248" fill="#B45309" stroke="#FDE68A" strokeWidth="2.5" />
          {/* Hollow Inner Pyramid Cutaway */}
          <polygon points="88,78 118,248 58,248" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.8" strokeDasharray="4 3" />
          {/* Interlocking Stone Courses */}
          {[96, 130, 164, 198, 226].map((y) => (
            <line key={y} x1="48" y1={y} x2="128" y2={y} stroke="#FFFBEB" strokeOpacity="0.35" strokeWidth="1" />
          ))}
          {/* 80-Ton Monolithic Kumbam Capstone */}
          <polygon points="75,44 101,44 106,30 88,18 70,30" fill="#F59E0B" stroke="#FFFBEB" strokeWidth="2" />
          {/* Long 6 km Sloped Earthen Ramp */}
          <polygon points="104,48 386,248 146,248" fill="#78350F" stroke="#F59E0B" strokeWidth="2" opacity="0.88" />
          {/* Rolling Stone Block on Wooden Logs */}
          <g transform="translate(215, 118) rotate(35)">
            <rect x="-18" y="-22" width="36" height="22" rx="4" fill="#FDE68A" stroke="#1E1B4B" strokeWidth="2" />
            <circle cx="-11" cy="4" r="4" fill="#F59E0B" />
            <circle cx="0" cy="4" r="4" fill="#F59E0B" />
            <circle cx="11" cy="4" r="4" fill="#F59E0B" />
          </g>
          {/* Arrow indicating haul direction */}
          <line x1="295" y1="170" x2="152" y2="66" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="6 4" />
          <polygon points="146,62 158,64 152,74" fill="#38BDF8" />
          {/* Blueprint Callouts */}
          <text x="122" y="30" fill="#FDE68A" fontSize="10.5" fontWeight="700">{t('80 టన్నుల ఏకశిలా కుంభం')}</text>
          <text x="88" y="274" textAnchor="middle" fill="#FFFBEB" fontSize="10" fontWeight="700">{t('66 మీ. బోలు గ్రానైట్ విమానం')}</text>
          <text x="275" y="102" textAnchor="middle" fill="#7DD3FC" fontSize="10.5" fontWeight="700">{t('6 కి.మీ. మట్టి ఏటవాలు దారి')}</text>
          <text x="275" y="118" textAnchor="middle" fill="#FDE68A" fontSize="9.5">{t('ఏనుగులు & కొయ్య దుంగలపై రాతి ఎత్తింపు')}</text>
          <text x="275" y="274" textAnchor="middle" fill="#FDE68A" fontSize="9.5">{t('సిమెంట్ లేకుండా రాతి కొక్కేల అల్లిక')}</text>
        </svg>
      );

    case 'ellora-topdown-blueprint':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('ఎల్లోరా కైలాసనాథ ఆలయం పై నుండి కిందికి ఏకశిలా తవ్వకం')}>
          <rect width="400" height="300" fill="#121033" />
          {/* Basalt Mountain Cliff Left & Right */}
          <path d="M0 44 L86 44 L86 242 L314 242 L314 44 L400 44 L400 300 L0 300 Z" fill="#334155" stroke="#94A3B8" strokeWidth="2.5" />
          {/* Original Mountain Peak Dashed Line */}
          <line x1="86" y1="44" x2="314" y2="44" stroke="#F59E0B" strokeWidth="2" strokeDasharray="7 5" />
          {/* Vertical Top-Down Excavation Arrows */}
          <g stroke="#38BDF8" strokeWidth="2.5">
            <line x1="112" y1="56" x2="112" y2="218" />
            <polygon points="106,214 118,214 112,226" fill="#38BDF8" stroke="none" />
            <line x1="288" y1="56" x2="288" y2="218" />
            <polygon points="282,214 294,214 288,226" fill="#38BDF8" stroke="none" />
          </g>
          {/* Monolithic Carved Temple Remaining in Center */}
          <rect x="136" y="156" width="128" height="86" fill="#D97706" stroke="#FDE68A" strokeWidth="2.2" />
          <polygon points="200,72 246,156 154,156" fill="#F59E0B" stroke="#FFFBEB" strokeWidth="2.2" />
          <rect x="184" y="194" width="32" height="48" fill="#1E1B4B" stroke="#FDE68A" strokeWidth="1.5" />
          {/* Pillar & Elephant Silhouettes */}
          <rect x="122" y="182" width="8" height="60" fill="#FDE68A" />
          <rect x="270" y="182" width="8" height="60" fill="#FDE68A" />
          {/* Labels */}
          <text x="200" y="28" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="700">
            {t('మొదటి కొండ శిఖర స్థాయి (30 మీ. లోతు)')}
          </text>
          <text x="43" y="142" textAnchor="middle" fill="#E2E8F0" fontSize="9.5" fontWeight="700">{t('ఒకే')}</text>
          <text x="43" y="156" textAnchor="middle" fill="#E2E8F0" fontSize="9.5" fontWeight="700">{t('బసాల్ట్')}</text>
          <text x="43" y="170" textAnchor="middle" fill="#E2E8F0" fontSize="9.5" fontWeight="700">{t('కొండ')}</text>
          <text x="357" y="142" textAnchor="middle" fill="#7DD3FC" fontSize="9.5" fontWeight="700">{t('పై నుండి')}</text>
          <text x="357" y="156" textAnchor="middle" fill="#7DD3FC" fontSize="9.5" fontWeight="700">{t('కిందికి')}</text>
          <text x="357" y="170" textAnchor="middle" fill="#7DD3FC" fontSize="9.5" fontWeight="700">{t('చెక్కడం')}</text>
          <text x="200" y="270" textAnchor="middle" fill="#FFFBEB" fontSize="10.5" fontWeight="700">
            {t('2,00,000 టన్నుల కొండరాయి తొలగించి చెక్కిన ఏకశిలా ఆలయం')}
          </text>
        </svg>
      );

    case 'hoysala-lathe-star-blueprint':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('బేలూరు హళేబీడు నక్షత్రాకార పీఠం & లేత్ రాతి స్తంభ నిర్మాణం')}>
          <rect width="400" height="300" fill="#121033" />
          {/* Left Panel: 16-Point Stellate (Star) Plan */}
          <rect x="14" y="18" width="178" height="264" rx="12" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="1.8" />
          <g transform="translate(103, 134)">
            {/* Rotated overlapping squares creating Hoysala stellate star plan */}
            {[0, 22.5, 45, 67.5].map((angle) => (
              <rect
                key={angle}
                x="-48"
                y="-48"
                width="96"
                height="96"
                transform={`rotate(${angle})`}
                fill="#D97706"
                fillOpacity="0.45"
                stroke="#FDE68A"
                strokeWidth="1.8"
              />
            ))}
            <circle cx="0" cy="0" r="24" fill="#121033" stroke="#F59E0B" strokeWidth="2" />
            <circle cx="0" cy="0" r="7" fill="#F59E0B" />
          </g>
          <text x="103" y="42" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700">
            {t('నక్షత్రాకార జగతి పీఠం')}
          </text>
          <text x="103" y="236" textAnchor="middle" fill="#FFFBEB" fontSize="9.5">
            {t('ఎక్కువ మూలలు = ఎక్కువ శిల్పాలు')}
          </text>
          <text x="103" y="252" textAnchor="middle" fill="#FDE68A" fontSize="9">
            {t('వెలుగు-నీడల అద్భుత ఆట')}
          </text>

          {/* Right Panel: Soapstone Pillar Turned on Wooden Lathe */}
          <rect x="208" y="18" width="178" height="264" rx="12" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="1.8" />
          <text x="297" y="42" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700">
            {t('లేత్ యంత్రంపై రాతి స్తంభం')}
          </text>
          {/* Horizontal Lathe Frame & Bell-Shaped Turned Pillar */}
          <rect x="226" y="114" width="12" height="72" fill="#92400E" stroke="#FDE68A" strokeWidth="1.5" />
          <rect x="356" y="114" width="12" height="72" fill="#92400E" stroke="#FDE68A" strokeWidth="1.5" />
          <line x1="220" y1="142" x2="374" y2="142" stroke="#38BDF8" strokeWidth="3" />
          {/* Turned Bell-Shaped Soapstone Pillar */}
          <path
            d="M244 126 L262 126 L272 114 L290 114 L298 124 L314 110 L328 124 L348 126 L348 158 L328 160 L314 174 L298 160 L290 170 L272 170 L262 158 L244 158 Z"
            fill="#0F766E"
            stroke="#FDE68A"
            strokeWidth="2"
          />
          {/* Rotation arrow */}
          <path d="M286 92 A26 14 0 0 1 318 92" fill="none" stroke="#F59E0B" strokeWidth="2.2" />
          <polygon points="315,87 324,93 314,97" fill="#F59E0B" />
          <text x="297" y="218" textAnchor="middle" fill="#FFFBEB" fontSize="9.5">
            {t('మెత్తని బలపపు రాయి (Soapstone)')}
          </text>
          <text x="297" y="236" textAnchor="middle" fill="#7DD3FC" fontSize="9">
            {t('తవ్వినప్పుడు మెత్తగా · గాలికి గట్టిపడుతుంది')}
          </text>
          <text x="297" y="252" textAnchor="middle" fill="#FDE68A" fontSize="9">
            {t('అద్దంలా మెరిసే స్తంభాల నునుపు')}
          </text>
        </svg>
      );

    case 'konark-sundial-clamp-blueprint':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('కోణార్క్ సూర్య దేవాలయ గడియార చక్రం & ఇనుప కొక్కేల నిర్మాణం')}>
          <rect width="400" height="300" fill="#121033" />
          {/* Left Panel: Precision Stone Sundial Wheel */}
          <rect x="14" y="18" width="178" height="264" rx="12" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="1.8" />
          <text x="103" y="42" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700">
            {t('సూర్య గడియార రథ చక్రం')}
          </text>
          <g transform="translate(103, 134)">
            <circle cx="0" cy="0" r="62" fill="#9A3412" stroke="#FDE68A" strokeWidth="3.5" />
            <circle cx="0" cy="0" r="50" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="2" />
            {/* 8 Major Spokes (3-hour intervals) */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1="0"
                y1="0"
                x2={Math.cos((deg * Math.PI) / 180) * 50}
                y2={Math.sin((deg * Math.PI) / 180) * 50}
                stroke="#F59E0B"
                strokeWidth="3.2"
              />
            ))}
            {/* 8 Minor Spokes (90-min intervals) */}
            {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((deg) => (
              <line
                key={deg}
                x1="0"
                y1="0"
                x2={Math.cos((deg * Math.PI) / 180) * 50}
                y2={Math.sin((deg * Math.PI) / 180) * 50}
                stroke="#FDE68A"
                strokeWidth="1.2"
                strokeDasharray="3 2"
              />
            ))}
            <circle cx="0" cy="0" r="11" fill="#F59E0B" stroke="#FFFBEB" strokeWidth="2" />
            {/* Shadow line from center hub */}
            <line x1="0" y1="0" x2="36" y2="30" stroke="#38BDF8" strokeWidth="3" />
          </g>
          <text x="103" y="222" textAnchor="middle" fill="#FFFBEB" fontSize="9.5">
            {t('24 చక్రాలు · ఒక్కోదానికి 8 పెద్ద ఆకులు')}
          </text>
          <text x="103" y="238" textAnchor="middle" fill="#7DD3FC" fontSize="9">
            {t('నీడ ఆధారంగా నిమిషం వరకు సమయం')}
          </text>

          {/* Right Panel: Iron Clamps & Forged Iron Beams */}
          <rect x="208" y="18" width="178" height="264" rx="12" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="1.8" />
          <text x="297" y="42" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700">
            {t('ఇనుప కొక్కేలు & దూలాలు')}
          </text>
          {/* Two interlocking khondalite stone blocks */}
          <rect x="224" y="88" width="68" height="46" rx="3" fill="#B45309" stroke="#FDE68A" strokeWidth="2" />
          <rect x="302" y="88" width="68" height="46" rx="3" fill="#B45309" stroke="#FDE68A" strokeWidth="2" />
          {/* Iron Clamp joining both blocks */}
          <path d="M276 118 L276 104 L318 104 L318 118" fill="none" stroke="#E2E8F0" strokeWidth="6" strokeLinecap="square" />
          {/* Heavy Forged Iron Roof Beam underneath */}
          <rect x="224" y="160" width="146" height="16" rx="2" fill="#64748B" stroke="#F8FAFC" strokeWidth="2" />
          <rect x="224" y="142" width="146" height="18" rx="2" fill="#9A3412" stroke="#FDE68A" strokeWidth="1.5" />
          <text x="297" y="206" textAnchor="middle" fill="#FFFBEB" fontSize="9.5">
            {t('సున్నం లేకుండా రాళ్ళ బంధం')}
          </text>
          <text x="297" y="224" textAnchor="middle" fill="#FDE68A" fontSize="9">
            {t('తుప్పు పట్టని 35 అడుగుల ఇనుప దూలాలు')}
          </text>
          <text x="297" y="242" textAnchor="middle" fill="#7DD3FC" fontSize="9">
            {t('ఖోండలైట్ & క్లోరైట్ శిలల కలయిక')}
          </text>
        </svg>
      );

    case 'moai-walking-blueprint':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('మోవాయ్ విగ్రహాల నడక భౌతికశాస్త్ర నిర్మాణ నమూనా')}>
          <rect width="400" height="300" fill="#121033" />
          <g stroke="#F59E0B" strokeOpacity="0.09" strokeWidth="1">
            {[50, 100, 150, 200, 250, 300, 350].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="300" />
            ))}
            {[50, 100, 150, 200, 250].map((y) => (
              <line key={y} x1="0" y1={y} x2="400" y2={y} />
            ))}
          </g>
          {/* Left Panel: Upright Moai Rocking with 3 Ropes */}
          <rect x="14" y="18" width="218" height="264" rx="12" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="1.8" />
          <text x="123" y="40" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700">
            {t('3 తాళ్ళతో నిలువుగా నడిపించే పద్ధతి')}
          </text>
          {/* Moai Silhouette (tilted slightly forward) */}
          <path
            d="M110 74 L138 74 L144 128 L152 186 Q126 206 100 186 L104 128 Z"
            fill="#64748B"
            stroke="#FDE68A"
            strokeWidth="2.2"
          />
          {/* Brow & Nose profile */}
          <path d="M138 88 L148 106 L139 108" fill="none" stroke="#FDE68A" strokeWidth="2" />
          {/* Center of Gravity Dot (shifted forward) */}
          <circle cx="131" cy="148" r="5" fill="#F59E0B" stroke="#FFFBEB" strokeWidth="1.5" />
          {/* 3 Pulling Ropes */}
          <line x1="112" y1="88" x2="34" y2="178" stroke="#F59E0B" strokeWidth="2.5" strokeDasharray="5 3" />
          <line x1="138" y1="88" x2="212" y2="178" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="5 3" />
          <line x1="116" y1="96" x2="54" y2="122" stroke="#FDE68A" strokeWidth="2" />
          {/* Rocking Arrows */}
          <path d="M90 204 Q124 222 158 204" fill="none" stroke="#38BDF8" strokeWidth="2.5" />
          <polygon points="86,201 97,201 92,210" fill="#38BDF8" />
          <polygon points="162,201 151,201 156,210" fill="#38BDF8" />
          <text x="123" y="236" textAnchor="middle" fill="#FFFBEB" fontSize="9.5">
            {t('అటూ ఇటూ ఊపుతూ ముందుకు నడక')}
          </text>
          <text x="123" y="254" textAnchor="middle" fill="#7DD3FC" fontSize="9">
            {t('వంగిన అడుగుభాగం + ముందు గురుత్వాకర్షణ')}
          </text>
          {/* Right Panel: Curved D-Shaped Base & Volcanic Tuff */}
          <rect x="242" y="18" width="144" height="264" rx="12" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="1.8" />
          <text x="314" y="42" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="700">
            {t('D-ఆకారపు అడుగు')}
          </text>
          {/* Top-down D-shape base */}
          <path d="M276 74 L352 74 Q358 122 314 134 Q270 122 276 74 Z" fill="#D97706" fillOpacity="0.55" stroke="#FDE68A" strokeWidth="2.2" />
          <circle cx="314" cy="108" r="4.5" fill="#38BDF8" />
          <text x="314" y="160" textAnchor="middle" fill="#FFFBEB" fontSize="9.2">
            {t('రనో రారకు అగ్నిపర్వత రాయి')}
          </text>
          <text x="314" y="180" textAnchor="middle" fill="#FDE68A" fontSize="9">
            {t('18 మంది · 3 తాళ్ళు')}
          </text>
          <text x="314" y="200" textAnchor="middle" fill="#7DD3FC" fontSize="9">
            {t('ఎరుపు పుకావో శిరోభూషణం')}
          </text>
          <text x="314" y="220" textAnchor="middle" fill="#FFFBEB" fontSize="9">
            {t('ఆహు వేదికపై ప్రతిష్ఠాపన')}
          </text>
        </svg>
      );

    case 'mudumal-astronomy-blueprint':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('ముడుమాల్ నిలువు రాళ్ళు పునాది & సప్తర్షి నక్షత్ర పట నమూనా')}>
          <rect width="400" height="300" fill="#121033" />
          {/* Left Panel: Megalithic Pit & Wedge Stones */}
          <rect x="14" y="18" width="178" height="264" rx="12" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="1.8" />
          <text x="103" y="40" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700">
            {t('14 అడుగుల రాతి నిలుపుదల')}
          </text>
          {/* Ground Cutaway */}
          <rect x="24" y="172" width="158" height="62" rx="4" fill="#3B2314" stroke="#F59E0B" strokeWidth="1.4" />
          {/* Dug Pit */}
          <path d="M72 172 L78 224 L128 224 L134 172 Z" fill="#121033" stroke="#FDE68A" strokeWidth="1.5" />
          {/* Tall Granite Menhir */}
          <polygon points="94,58 112,62 116,220 90,220" fill="#94A3B8" stroke="#FFFBEB" strokeWidth="2" />
          {/* Packing Wedge Boulders in Pit */}
          <circle cx="84" cy="190" r="6" fill="#D97706" stroke="#FDE68A" strokeWidth="1.2" />
          <circle cx="84" cy="208" r="7" fill="#B45309" stroke="#FDE68A" strokeWidth="1.2" />
          <circle cx="122" cy="190" r="6" fill="#D97706" stroke="#FDE68A" strokeWidth="1.2" />
          <circle cx="122" cy="208" r="7" fill="#B45309" stroke="#FDE68A" strokeWidth="1.2" />
          {/* Sun rays showing solstice alignment */}
          <circle cx="48" cy="78" r="12" fill="#F59E0B" />
          <line x1="60" y1="84" x2="154" y2="170" stroke="#F59E0B" strokeWidth="1.8" strokeDasharray="5 3" />
          <text x="103" y="252" textAnchor="middle" fill="#FFFBEB" fontSize="9.2">
            {t('లోతైన గొయ్యి + ఆధార రాళ్ళ బంధం')}
          </text>
          <text x="103" y="268" textAnchor="middle" fill="#FDE68A" fontSize="9">
            {t('3,500+ ఏళ్ళుగా నిలిచిన గ్రానైట్')}
          </text>

          {/* Right Panel: Saptarishi (Ursa Major) Sky Map Stone */}
          <rect x="208" y="18" width="178" height="264" rx="12" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="1.8" />
          <text x="297" y="40" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700">
            {t('సప్తర్షి (Ursa Major) రాతి పటం')}
          </text>
          {/* Cup-mark Star Map Boulder */}
          <ellipse cx="297" cy="142" rx="74" ry="58" fill="#334155" stroke="#FDE68A" strokeWidth="2" />
          {/* Ursa Major 7 Stars Cup Marks connected by dotted constellation line */}
          <polyline
            points="242,154 264,142 284,144 300,130 332,124 338,148 306,154 300,130"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.8"
            strokeDasharray="4 3"
          />
          {[
            [242, 154],
            [264, 142],
            [284, 144],
            [300, 130],
            [332, 124],
            [338, 148],
            [306, 154],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="4.5" fill="#F59E0B" stroke="#FFFBEB" strokeWidth="1.5" />
          ))}
          {/* Pole Star Pointer */}
          <line x1="335" y1="120" x2="346" y2="96" stroke="#FDE68A" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="348" cy="92" r="5" fill="#7DD3FC" stroke="#FFFBEB" strokeWidth="1.5" />
          <text x="297" y="222" textAnchor="middle" fill="#FFFBEB" fontSize="9.3">
            {t('భారత్‌లోనే అత్యంత ప్రాచీన ఆకాశ పటం')}
          </text>
          <text x="297" y="238" textAnchor="middle" fill="#7DD3FC" fontSize="9">
            {t('ఉత్తర దిశ & రుతువుల గణన')}
          </text>
          <text x="297" y="254" textAnchor="middle" fill="#FDE68A" fontSize="9">
            {t('నారాయణపేట జిల్లా, తెలంగాణ')}
          </text>
        </svg>
      );

    case 'stonehenge-mortise-blueprint':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('స్టోన్‌హెంజ్ రాతి వడ్రంగి జోడింపు & వేసవి అయనంత అమరిక')}>
          <rect width="400" height="300" fill="#121033" />
          {/* Left Panel: Mortise & Tenon Stone Joinery */}
          <rect x="14" y="18" width="184" height="264" rx="12" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="1.8" />
          <text x="106" y="40" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700">
            {t('రాతిలో వడ్రంగి జోడింపు')}
          </text>
          {/* Floating Lintel showing Mortise holes underneath */}
          <path
            d="M36 74 L176 74 L176 112 L152 112 L152 98 L134 98 L134 112 L78 112 L78 98 L60 98 L60 112 L36 112 Z"
            fill="#D97706"
            stroke="#FFFBEB"
            strokeWidth="2"
          />
          {/* Downward fit arrows */}
          <line x1="69" y1="118" x2="69" y2="140" stroke="#38BDF8" strokeWidth="2.5" />
          <polygon points="64,137 74,137 69,146" fill="#38BDF8" />
          <line x1="143" y1="118" x2="143" y2="140" stroke="#38BDF8" strokeWidth="2.5" />
          <polygon points="138,137 148,137 143,146" fill="#38BDF8" />
          {/* Two Upright Sarsen Pillars with protruding Tenon knobs */}
          <path d="M48 228 L48 164 L61 164 L61 150 L77 150 L77 164 L90 164 L90 228 Z" fill="#94A3B8" stroke="#FDE68A" strokeWidth="2" />
          <path d="M122 228 L122 164 L135 164 L135 150 L151 150 L151 164 L164 164 L164 228 Z" fill="#94A3B8" stroke="#FDE68A" strokeWidth="2" />
          <text x="106" y="250" textAnchor="middle" fill="#FFFBEB" fontSize="9.3">
            {t('బొడిపె (Tenon) + రంధ్రం (Mortise)')}
          </text>
          <text x="106" y="266" textAnchor="middle" fill="#7DD3FC" fontSize="9">
            {t('సున్నం లేకుండా 4,500 ఏళ్ళ బంధం')}
          </text>

          {/* Right Panel: Summer Solstice Alignment & Timber Cribbing */}
          <rect x="208" y="18" width="178" height="264" rx="12" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="1.8" />
          <text x="297" y="40" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700">
            {t('అయనంత సూర్య అమరిక')}
          </text>
          {/* Circular Stonehenge Plan */}
          <circle cx="297" cy="138" r="56" fill="none" stroke="#FDE68A" strokeWidth="6" strokeDasharray="16 8" />
          <circle cx="297" cy="138" r="34" fill="none" stroke="#38BDF8" strokeWidth="3.5" strokeDasharray="8 6" />
          {/* Solstice Axis Line NE to SW */}
          <line x1="242" y1="194" x2="354" y2="82" stroke="#F59E0B" strokeWidth="2.8" />
          <circle cx="358" cy="78" r="10" fill="#F59E0B" stroke="#FFFBEB" strokeWidth="1.8" />
          <text x="297" y="220" textAnchor="middle" fill="#FFFBEB" fontSize="9.2">
            {t('జూన్ 21 సూర్యోదయ కిరణ రేఖ')}
          </text>
          <text x="297" y="236" textAnchor="middle" fill="#7DD3FC" fontSize="9">
            {t('240 కి.మీ. వేల్స్ బ్లూస్టోన్స్')}
          </text>
          <text x="297" y="252" textAnchor="middle" fill="#FDE68A" fontSize="9">
            {t('కొయ్య బల్లకట్టుపై 7 టన్నుల దూలం')}
          </text>
        </svg>
      );

    case 'pyramid-wet-sand-blueprint':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('ఈజిప్ట్ గీజా మహా పిరమిడ్ తడి ఇసుక స్లెడ్జ్ & రాజు గదిపై పైభారాన్ని మళ్ళించే ఖాళీ గదులు')}>
          <rect width="400" height="300" fill="#121033" />
          {/* Left Panel: Pyramid Cutaway & Relieving Chambers */}
          <rect x="14" y="18" width="188" height="264" rx="12" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="1.8" />
          <text x="108" y="40" textAnchor="middle" fill="#FDE68A" fontSize="10.2" fontWeight="700">
            {t('పిరమిడ్ లోపలి బరువు రక్షణ')}
          </text>
          {/* Pyramid Cutaway */}
          <polygon points="108,58 188,216 28,216" fill="#B45309" stroke="#FDE68A" strokeWidth="2.2" />
          {/* Gabled Roof + 5 Relieving Chambers above King's Chamber */}
          <polygon points="108,112 132,128 84,128" fill="#F59E0B" stroke="#FFFBEB" strokeWidth="1.5" />
          {[132, 140, 148, 156].map((y) => (
            <rect key={y} x="88" y={y} width="40" height="5" fill="#121033" stroke="#FDE68A" strokeWidth="1" />
          ))}
          {/* King's Chamber */}
          <rect x="86" y="165" width="44" height="22" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
          {/* Force deflection arrows */}
          <line x1="108" y1="84" x2="108" y2="106" stroke="#38BDF8" strokeWidth="2" />
          <line x1="92" y1="118" x2="72" y2="140" stroke="#38BDF8" strokeWidth="2" />
          <line x1="124" y1="118" x2="144" y2="140" stroke="#38BDF8" strokeWidth="2" />
          <text x="108" y="238" textAnchor="middle" fill="#FFFBEB" fontSize="8.4">
            {t('5 పైభారాన్ని మళ్ళించే ఖాళీ గదులు')}
          </text>
          <text x="108" y="254" textAnchor="middle" fill="#7DD3FC" fontSize="9">
            {t('23 లక్షల రాళ్ళు · 0.05° ఉత్తర ఖచ్చితత్వం')}
          </text>

          {/* Right Panel: Wet Sand Sledge Friction Physics */}
          <rect x="212" y="18" width="174" height="264" rx="12" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="1.8" />
          <text x="299" y="40" textAnchor="middle" fill="#FDE68A" fontSize="10.2" fontWeight="700">
            {t('తడి ఇసుక స్లెడ్జ్ రహస్యం')}
          </text>
          {/* Wooden Sledge & 2.5-ton Limestone Block */}
          <rect x="244" y="96" width="84" height="54" rx="3" fill="#FDE68A" stroke="#92400E" strokeWidth="2" />
          <path d="M234 156 L338 156 Q348 156 352 146" fill="none" stroke="#D97706" strokeWidth="6" strokeLinecap="round" />
          {/* Water droplets poured ahead of runners */}
          <circle cx="352" cy="130" r="3.5" fill="#38BDF8" />
          <circle cx="360" cy="142" r="3.5" fill="#38BDF8" />
          <circle cx="354" cy="154" r="4" fill="#38BDF8" />
          {/* Wet Sand Layer */}
          <rect x="224" y="162" width="150" height="22" rx="4" fill="#92400E" stroke="#38BDF8" strokeWidth="1.5" />
          {/* Pulling direction arrow */}
          <line x1="252" y1="74" x2="346" y2="74" stroke="#38BDF8" strokeWidth="2.5" />
          <polygon points="344,68 356,74 344,80" fill="#38BDF8" />
          <text x="299" y="208" textAnchor="middle" fill="#FFFBEB" fontSize="9.3">
            {t('ఇసుకపై తగినంత నీరు చల్లితే')}
          </text>
          <text x="299" y="226" textAnchor="middle" fill="#7DD3FC" fontSize="9.5" fontWeight="700">
            {t('రాపిడి 50% తగ్గుతుంది!')}
          </text>
          <text x="299" y="246" textAnchor="middle" fill="#FDE68A" fontSize="9">
            {t('నైలు కాలువ పడవలు + మట్టి దారులు')}
          </text>
        </svg>
      );

    case 'vittala-pillars':
      return (
        <svg viewBox="0 0 400 280" className="h-full w-full" role="img" aria-label="విఠలస్వామి సప్తస్వర స్తంభాలు">
          <defs>
            <linearGradient id="skyVittala" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E1B4B" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <rect width="400" height="280" fill="url(#skyVittala)" />
          <rect x="40" y="42" width="320" height="26" fill="#F59E0B" stroke="#0F172A" strokeWidth="3" />
          <rect x="25" y="232" width="350" height="32" fill="#121033" stroke="#0F172A" strokeWidth="3" />
          {[74, 134, 194, 254, 314].map((x) => (
            <g key={x}>
              <rect x={x - 14} y="68" width="28" height="164" fill="#FFFBEB" stroke="#0F172A" strokeWidth="3" />
              <rect x={x - 18} y="68" width="36" height="18" fill="#FDE68A" stroke="#0F172A" strokeWidth="2.5" />
              <rect x={x - 18} y="214" width="36" height="18" fill="#FDE68A" stroke="#0F172A" strokeWidth="2.5" />
              <line x1={x - 5} y1="92" x2={x - 5} y2="206" stroke="#B45309" strokeWidth="2" />
              <line x1={x + 5} y1="92" x2={x + 5} y2="206" stroke="#B45309" strokeWidth="2" />
            </g>
          ))}
        </svg>
      );

    default:
      return <ChapterSvgScenes sceneId={sceneId} />;
  }
}

export function StoryIllustration({
  imageUrl,
  svgSceneId,
  mapId,
  showMap = false,
  alt,
  caption,
}: StoryIllustrationProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [imageUrl]);

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border-2 border-[#F59E0B]/40 bg-[#121033] shadow-lg">
      <div className="aspect-[4/3] w-full overflow-hidden bg-[#1E1B4B]">
        {showMap && mapId ? (
          <TerritoryMap mapId={mapId} />
        ) : imageUrl && !imgFailed ? (
          <img
            src={imageUrl}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : svgSceneId ? (
          <CustomGraphicNovelScene sceneId={svgSceneId} />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#1E1B4B] via-[#312E81] to-[#121033] p-6 text-center">
            <Crown className="h-10 w-10 text-[#F59E0B]" />
            <p className="font-display-te text-sm font-semibold text-[#FFFBEB]">{alt}</p>
          </div>
        )}
      </div>
      <div className="bg-gradient-to-t from-[#0F172A] via-[#0F172A]/90 to-[#0F172A]/60 px-3.5 py-2 border-t border-[#F59E0B]/25">
        <p className="text-xs font-medium text-[#FDE68A] leading-snug">{caption}</p>
      </div>
    </div>
  );
}
