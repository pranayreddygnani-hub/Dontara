import { IllustrationSceneId } from '../types';
import { useScript } from '../context/ScriptContext';

export function ChapterSvgScenes({ sceneId }: { sceneId: IllustrationSceneId }) {
  const { t } = useScript();

  switch (sceneId) {
    /* ============================ ANCIENT TEMPLES & STONE WONDERS ============================ */
    case 'ramappa-madanika-basalt':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('రామప్ప ఆలయ నల్ల బసాల్ట్ మదనిక శిల్పాలు')}>
          <defs>
            <linearGradient id="ramBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E1B4B" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#ramBg)" />
          {/* Warm temple sanctuary glow */}
          <radialGradient id="ramGlow" cx="50%" cy="45%" r="48%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
          <rect width="400" height="300" fill="url(#ramGlow)" />
          {/* Red sandstone temple cornice & beams */}
          <rect x="20" y="24" width="360" height="24" rx="3" fill="#9A3412" stroke="#FDE68A" strokeWidth="2" />
          <rect x="20" y="236" width="360" height="22" rx="3" fill="#7C2D12" stroke="#F59E0B" strokeWidth="1.5" />
          {/* Mirror-polished black dolerite/basalt pillars */}
          {[76, 324].map((x) => (
            <g key={x}>
              <rect x={x - 18} y="48" width="36" height="188" rx="3" fill="#0F172A" stroke="#F59E0B" strokeWidth="2.2" />
              <line x1={x - 6} y1="58" x2={x - 6} y2="224" stroke="#E2E8F0" strokeOpacity="0.4" strokeWidth="2.5" />
              <rect x={x - 24} y="48" width="48" height="16" rx="2" fill="#1E293B" stroke="#FDE68A" strokeWidth="1.6" />
              <rect x={x - 24} y="220" width="48" height="16" rx="2" fill="#1E293B" stroke="#FDE68A" strokeWidth="1.6" />
            </g>
          ))}
          {/* Two slanted black-basalt Madanika dancer brackets */}
          <g transform="translate(132, 60)">
            <path d="M-34 0 L18 32 L4 110 L-22 86 Z" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" />
            {/* Graceful stylized Madanika dancer silhouette */}
            <circle cx="-4" cy="30" r="9" fill="#0F172A" stroke="#FDE68A" strokeWidth="1.8" />
            <path d="M-4 40 Q-14 58 -2 76 Q10 92 -10 106" fill="none" stroke="#FDE68A" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M-16 48 Q-4 42 12 52" fill="none" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
          </g>
          <g transform="translate(268, 60)">
            <path d="M34 0 L-18 32 L-4 110 L22 86 Z" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" />
            <circle cx="4" cy="30" r="9" fill="#0F172A" stroke="#FDE68A" strokeWidth="1.8" />
            <path d="M4 40 Q14 58 2 76 Q-10 92 10 106" fill="none" stroke="#FDE68A" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M16 48 Q4 42 -12 52" fill="none" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
          </g>
          {/* Central musical/mirror luster badge */}
          <circle cx="200" cy="144" r="42" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="2.5" />
          <path d="M188 122 Q200 108 212 122 L208 164 Q200 174 192 164 Z" fill="#0F172A" stroke="#FDE68A" strokeWidth="2" />
          <line x1="196" y1="126" x2="196" y2="160" stroke="#7DD3FC" strokeWidth="2" opacity="0.8" />
          <text x="200" y="206" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700">
            {t('అద్దంలా మెరిసే నల్ల డోలరైట్ మదనికలు')}
          </text>
          <text x="200" y="280" textAnchor="middle" fill="#FFFBEB" fontSize="10.5" fontWeight="700">
            {t('ఎర్ర ఇసుకరాయి గోడలు + నల్ల బసాల్ట్ శిల్పాల అద్భుత మేళవింపు')}
          </text>
        </svg>
      );

    case 'thanjavur-nandi-inscriptions':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('తంజావూరు ఏకశిలా నంది & తమిళ రాతి శాసనాలు')}>
          <rect width="400" height="300" fill="#121033" />
          {/* Left Panel: Monolithic 20-ton Nandi Pavilion */}
          <rect x="14" y="18" width="178" height="264" rx="12" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="1.8" />
          <text x="103" y="42" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700">
            {t('20 టన్నుల ఏకశిలా నంది')}
          </text>
          {/* Mandapa Roof */}
          <polygon points="34,88 103,58 172,88" fill="#B45309" stroke="#FDE68A" strokeWidth="2" />
          <rect x="44" y="88" width="10" height="106" fill="#92400E" stroke="#FDE68A" strokeWidth="1.5" />
          <rect x="152" y="88" width="10" height="106" fill="#92400E" stroke="#FDE68A" strokeWidth="1.5" />
          {/* Pedestal */}
          <rect x="36" y="194" width="134" height="20" rx="2" fill="#78350F" stroke="#F59E0B" strokeWidth="1.8" />
          {/* Seated Sacred Nandi Silhouette */}
          <path
            d="M66 194 L66 156 Q72 136 92 140 Q108 134 126 140 Q140 140 144 156 L146 194 Z"
            fill="#334155"
            stroke="#FDE68A"
            strokeWidth="2.2"
          />
          <circle cx="136" cy="144" r="10" fill="#334155" stroke="#FDE68A" strokeWidth="2" />
          <path d="M134 134 Q138 122 146 124" fill="none" stroke="#FDE68A" strokeWidth="2.2" />
          <path d="M90 156 Q106 168 126 156" fill="none" stroke="#F59E0B" strokeWidth="2" strokeDasharray="3 2" />
          <text x="103" y="236" textAnchor="middle" fill="#FFFBEB" fontSize="9.5">
            {t('ఒకే గ్రానైట్ శిలలో చెక్కిన మహా నంది')}
          </text>
          <text x="103" y="254" textAnchor="middle" fill="#7DD3FC" fontSize="9">
            {t('లోపల చోళ కుడ్యచిత్రాలు (Frescoes)')}
          </text>

          {/* Right Panel: Tamil Granite Wall Inscriptions */}
          <rect x="208" y="18" width="178" height="264" rx="12" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="1.8" />
          <text x="297" y="42" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700">
            {t('రాతి గోడలపై పూర్తి లెక్కలు')}
          </text>
          {/* Granite Wall Blocks with Inscribed Lines */}
          <rect x="226" y="60" width="142" height="132" rx="6" fill="#78350F" stroke="#FDE68A" strokeWidth="2" />
          {[78, 96, 114, 132, 150, 168].map((y, idx) => (
            <g key={y}>
              <line x1="238" y1={y} x2={356 - (idx % 2) * 14} y2={y} stroke="#FDE68A" strokeWidth="2.2" strokeDasharray="10 4 5 4" />
            </g>
          ))}
          <text x="297" y="216" textAnchor="middle" fill="#FFFBEB" fontSize="9.5">
            {t('శిల్పులు · 400 నర్తకీమణులు')}
          </text>
          <text x="297" y="234" textAnchor="middle" fill="#FDE68A" fontSize="9">
            {t('దాన గ్రామాలు · బంగారు లెక్కలు')}
          </text>
          <text x="297" y="252" textAnchor="middle" fill="#7DD3FC" fontSize="9">
            {t('చోళ ఆర్థిక & సాంస్కృతిక కేంద్రం')}
          </text>
        </svg>
      );

    case 'ellora-drainage-shikhara':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('ఎల్లోరా వర్షపు నీటి కాలువలు & ద్రావిడ శిఖర సమన్వయం')}>
          <rect width="400" height="300" fill="#121033" />
          {/* Monsoon Raindrops */}
          <g stroke="#38BDF8" strokeWidth="1.8" opacity="0.7">
            {[42, 76, 110, 290, 326, 360].map((x, idx) => (
              <line key={x} x1={x} y1={18 + (idx % 2) * 12} x2={x - 8} y2={48 + (idx % 2) * 12} />
            ))}
          </g>
          {/* Canyon walls */}
          <rect x="0" y="64" width="44" height="176" fill="#334155" stroke="#94A3B8" strokeWidth="1.8" />
          <rect x="356" y="64" width="44" height="176" fill="#334155" stroke="#94A3B8" strokeWidth="1.8" />
          {/* Dravida-Nagara Fusion Shikhara */}
          <polygon points="200,32 254,108 146,108" fill="#D97706" stroke="#FDE68A" strokeWidth="2.2" />
          <rect x="132" y="108" width="136" height="96" fill="#B45309" stroke="#FDE68A" strokeWidth="2" />
          <rect x="180" y="148" width="40" height="56" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="1.8" />
          {/* Courtyard Floor & Carved Subterranean Basalt Drainage Channels */}
          <rect x="0" y="204" width="400" height="96" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.8" />
          {/* Hidden Rock-Cut Drainage Ducts with flowing blue water */}
          <path d="M56 204 L56 238 L344 238 L344 204" fill="none" stroke="#38BDF8" strokeWidth="6" strokeLinejoin="round" />
          <path d="M344 238 L398 252" fill="none" stroke="#38BDF8" strokeWidth="6" />
          {/* Water flow arrows */}
          <polygon points="150,238 140,232 140,244" fill="#FFFBEB" />
          <polygon points="260,238 250,232 250,244" fill="#FFFBEB" />
          <polygon points="376,246 365,241 368,252" fill="#FFFBEB" />
          {/* Labels */}
          <text x="200" y="24" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700">
            {t('పట్టడకల్ & కాంచీపురం శైలుల సంగమ శిఖరం')}
          </text>
          <text x="200" y="268" textAnchor="middle" fill="#7DD3FC" fontSize="10.5" fontWeight="700">
            {t('రాతి నేలలోనే ముందే చెక్కిన రహస్య వర్షపు నీటి కాలువలు')}
          </text>
          <text x="200" y="286" textAnchor="middle" fill="#FFFBEB" fontSize="9.5">
            {t('100 అడుగుల లోతు ప్రాంగణంలో వాన నీరు నిలవని ఇంజనీరింగ్')}
          </text>
        </svg>
      );

    case 'hoysala-elephant-frieze':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('హళేబీడు అంచెలంచెల శిల్ప వరుసలు & 2,000 ఏనుగులు')}>
          <rect width="400" height="300" fill="#121033" />
          <text x="200" y="26" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="700">
            {t('హళేబీడు గోడపై అంచెలంచెల శిల్ప వరుసలు')}
          </text>
          {/* Tier 4: Ramayana & Mahabharata Epics */}
          <rect x="24" y="42" width="352" height="42" rx="5" fill="#312E81" stroke="#F59E0B" strokeWidth="1.8" />
          <text x="200" y="67" textAnchor="middle" fill="#FFFBEB" fontSize="10.5" fontWeight="700">
            {t('4వ అంచె · రామాయణ & మహాభారత ఇతిహాస ఘట్టాలు')}
          </text>
          {/* Tier 3: Cavalry Horsemen */}
          <rect x="24" y="92" width="352" height="40" rx="5" fill="#1E3A8A" stroke="#FDE68A" strokeWidth="1.6" />
          <text x="200" y="116" textAnchor="middle" fill="#7DD3FC" fontSize="10.5" fontWeight="700">
            {t('3వ అంచె · వేగంగా పరుగెత్తే అశ్వదళ శిల్పాలు')}
          </text>
          {/* Tier 2: Lions (Strength) */}
          <rect x="24" y="140" width="352" height="40" rx="5" fill="#7C2D12" stroke="#F59E0B" strokeWidth="1.6" />
          <text x="200" y="164" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700">
            {t('2వ అంచె · వీరత్వానికి ప్రతీకగా సింహాల వరుస')}
          </text>
          {/* Tier 1: Base Row of 2,000 Unique Elephants */}
          <rect x="24" y="188" width="352" height="62" rx="5" fill="#0F766E" stroke="#FDE68A" strokeWidth="2.2" />
          {[56, 114, 172, 230, 288, 344].map((x, idx) => (
            <g key={x} transform={`translate(${x}, 214)`}>
              {/* Distinct stylized elephant silhouettes */}
              <ellipse cx="0" cy="4" rx="15" ry="10" fill="#134E4A" stroke="#FDE68A" strokeWidth="1.6" />
              <circle cx="14" cy="-1" r="6" fill="#134E4A" stroke="#FDE68A" strokeWidth="1.5" />
              <path
                d={idx % 2 === 0 ? 'M20 0 Q26 8 22 14' : 'M20 -2 Q28 -6 25 6'}
                fill="none"
                stroke="#FDE68A"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <line x1="-8" y1="12" x2="-8" y2="20" stroke="#FDE68A" strokeWidth="2.5" />
              <line x1="6" y1="12" x2="6" y2="20" stroke="#FDE68A" strokeWidth="2.5" />
            </g>
          ))}
          <text x="200" y="274" textAnchor="middle" fill="#FFFBEB" fontSize="10" fontWeight="700">
            {t('1వ అంచె · ఏ రెండూ ఒకేలా ఉండని 2,000+ విభిన్న ఏనుగులు & సున్నం లేని జోడింపు')}
          </text>
        </svg>
      );

    case 'konark-iron-beams-construction':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('కోణార్క్ నదీ తెప్పలు & 35 అడుగుల ఇనుప దూలాలు')}>
          <rect width="400" height="300" fill="#121033" />
          {/* Top half: Stepped Jagamohana with Forged Iron Beams */}
          <rect x="20" y="18" width="360" height="148" rx="10" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="1.8" />
          {/* Stepped Pyramid Roof of Jagamohana */}
          <polygon points="200,32 308,100 92,100" fill="#9A3412" stroke="#FDE68A" strokeWidth="2" />
          <line x1="124" y1="80" x2="276" y2="80" stroke="#FDE68A" strokeWidth="1.5" />
          <line x1="154" y1="60" x2="246" y2="60" stroke="#FDE68A" strokeWidth="1.5" />
          {/* 35-ft Forged Rust-Resistant Iron Beams supporting roof */}
          <rect x="74" y="100" width="252" height="14" rx="2" fill="#94A3B8" stroke="#FFFBEB" strokeWidth="2" />
          <rect x="92" y="114" width="24" height="44" fill="#7C2D12" stroke="#F59E0B" strokeWidth="1.5" />
          <rect x="284" y="114" width="24" height="44" fill="#7C2D12" stroke="#F59E0B" strokeWidth="1.5" />
          {/* Iron Clamps highlighted */}
          <path d="M126 126 L126 118 L152 118 L152 126" fill="none" stroke="#38BDF8" strokeWidth="4" />
          <path d="M248 126 L248 118 L274 118 L274 126" fill="none" stroke="#38BDF8" strokeWidth="4" />
          <text x="200" y="148" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="700">
            {t('తుప్పు పట్టని 35 అడుగుల స్వచ్ఛమైన ఇనుప దూలాలు & కొక్కేలు')}
          </text>

          {/* Bottom half: River Rafts carrying Khondalite Stones */}
          <rect x="20" y="178" width="360" height="104" rx="10" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.6" />
          {/* River waves */}
          <path d="M26 244 Q76 232 126 244 T226 244 T326 244 T376 244" fill="none" stroke="#38BDF8" strokeWidth="2.5" />
          <path d="M26 258 Q76 248 126 258 T226 258 T326 258 T376 258" fill="none" stroke="#0284C7" strokeWidth="2" />
          {/* Wooden Raft with Stone Blocks */}
          <rect x="112" y="226" width="176" height="14" rx="4" fill="#78350F" stroke="#FDE68A" strokeWidth="1.8" />
          <rect x="130" y="198" width="44" height="28" rx="2" fill="#B45309" stroke="#FDE68A" strokeWidth="1.8" />
          <rect x="180" y="194" width="46" height="32" rx="2" fill="#9A3412" stroke="#FDE68A" strokeWidth="1.8" />
          <rect x="232" y="202" width="38" height="24" rx="2" fill="#0F766E" stroke="#FDE68A" strokeWidth="1.8" />
          <text x="200" y="274" textAnchor="middle" fill="#FFFBEB" fontSize="9.5" fontWeight="700">
            {t('దూరపు కొండల నుండి నదీ తెప్పలపై ఖోండలైట్ & క్లోరైట్ శిలల తరలింపు')}
          </text>
        </svg>
      );

    case 'pyramid-star-alignment-leveling':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('నక్షత్ర దిక్సూచి ఖచ్చితత్వం & నీటి సమతల పద్ధతి')}>
          <rect width="400" height="300" fill="#0F172A" />
          {/* Night sky stars & Circumpolar North Star sighting */}
          {[40, 88, 134, 268, 318, 362].map((x, idx) => (
            <circle key={x} cx={x} cy={28 + (idx % 3) * 18} r="2" fill="#FDE68A" />
          ))}
          {/* Circumpolar North Star & Orbit Circle */}
          <circle cx="200" cy="54" r="24" fill="none" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="200" cy="54" r="5" fill="#F59E0B" stroke="#FFFBEB" strokeWidth="1.5" />
          <line x1="200" y1="54" x2="200" y2="162" stroke="#38BDF8" strokeWidth="2" strokeDasharray="5 4" />
          <text x="200" y="22" textAnchor="middle" fill="#7DD3FC" fontSize="10" fontWeight="700">
            {t('ధ్రువ నక్షత్ర గమనం · ఉత్తర దిశ 0.05° ఖచ్చితత్వం')}
          </text>
          {/* Compass Rose & Pyramid Base */}
          <polygon points="200,118 286,184 114,184" fill="#B45309" fillOpacity="0.6" stroke="#FDE68A" strokeWidth="2" />
          {/* Water-filled Leveling Trench across 13-acre base */}
          <rect x="44" y="184" width="312" height="22" rx="3" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.8" />
          <rect x="52" y="191" width="296" height="10" rx="2" fill="#0284C7" />
          <line x1="52" y1="191" x2="348" y2="191" stroke="#7DD3FC" strokeWidth="2" />
          {/* Copper Saw & Quartz Sand Inset */}
          <rect x="44" y="220" width="312" height="62" rx="8" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="1.6" />
          <text x="200" y="242" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700">
            {t('నీటి గాడులతో (Water Leveling) 13 ఎకరాల సంపూర్ణ సమతలం')}
          </text>
          <text x="200" y="264" textAnchor="middle" fill="#FFFBEB" fontSize="9.5">
            {t('రాగి రంపాలు + క్వార్ట్జ్ ఇసుకతో కోత & వెడల్పైన మట్టి ఏటవాలు దారులు')}
          </text>
        </svg>
      );

    /* ============================ MEDIEVAL CHRISTIANITY ============================ */
    case 'christian-great-schism-1054':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('క్రీ.శ. 1054 తూర్పు-పడమర మహా చీలిక')}>
          <rect width="400" height="300" fill="#121033" />
          {/* Central golden rift line */}
          <path d="M200 46 L192 98 L208 148 L194 202 L202 252" fill="none" stroke="#F59E0B" strokeWidth="3.5" strokeDasharray="7 4" />
          {/* Left Panel: Rome — Roman Catholic */}
          <rect x="18" y="46" width="166" height="202" rx="12" fill="#1E1B4B" stroke="#FDE68A" strokeWidth="2" />
          <path d="M62 150 L62 104 Q101 64 140 104 L140 150 Z" fill="#7C2D12" stroke="#FDE68A" strokeWidth="2" />
          <line x1="101" y1="68" x2="101" y2="96" stroke="#FDE68A" strokeWidth="3" />
          <line x1="90" y1="80" x2="112" y2="80" stroke="#FDE68A" strokeWidth="3" />
          <text x="101" y="176" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="700">
            {t('రోమన్ కాథలిక్')}
          </text>
          <text x="101" y="196" textAnchor="middle" fill="#FFFBEB" fontSize="9.5">
            {t('పడమర · రోమ్ (పోప్)')}
          </text>
          <text x="101" y="214" textAnchor="middle" fill="#7DD3FC" fontSize="9">
            {t('లాటిన్ కట్టుబాటు')}
          </text>

          {/* Right Panel: Constantinople — Eastern Orthodox */}
          <rect x="216" y="46" width="166" height="202" rx="12" fill="#1E1B4B" stroke="#38BDF8" strokeWidth="2" />
          <path d="M254 150 L254 114 Q299 72 344 114 L344 150 Z" fill="#0F766E" stroke="#7DD3FC" strokeWidth="2" />
          <circle cx="299" cy="108" r="18" fill="#134E4A" stroke="#FDE68A" strokeWidth="2" />
          <line x1="299" y1="74" x2="299" y2="98" stroke="#FDE68A" strokeWidth="3" />
          <line x1="290" y1="84" x2="308" y2="84" stroke="#FDE68A" strokeWidth="2.5" />
          <text x="299" y="176" textAnchor="middle" fill="#7DD3FC" fontSize="11" fontWeight="700">
            {t('ఈస్టర్న్ ఆర్థోడాక్స్')}
          </text>
          <text x="299" y="196" textAnchor="middle" fill="#FFFBEB" fontSize="9.5">
            {t('తూర్పు · కాన్‌స్టాంటినోపుల్')}
          </text>
          <text x="299" y="214" textAnchor="middle" fill="#FDE68A" fontSize="9">
            {t('గ్రీకు · రష్యా సంప్రదాయం')}
          </text>

          <text x="200" y="28" textAnchor="middle" fill="#F59E0B" fontSize="12" fontWeight="700">
            {t('క్రీ.శ. 1054 మహా చీలిక (The Great Schism)')}
          </text>
          <text x="200" y="276" textAnchor="middle" fill="#FFFBEB" fontSize="10" fontWeight="700">
            {t('క్రైస్తవ ప్రపంచం రెండు ప్రధాన శాఖలుగా విడిపోయిన చారిత్రక మలుపు')}
          </text>
        </svg>
      );

    case 'christian-gothic-universities':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('గోతిక్ కేథడ్రల్స్ & తొలి విశ్వవిద్యాలయాలు')}>
          <rect width="400" height="300" fill="#121033" />
          {/* Gothic Cathedral Twin Towers & Pointed Arches */}
          <rect x="64" y="42" width="52" height="178" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" />
          <rect x="284" y="42" width="52" height="178" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" />
          <rect x="116" y="76" width="168" height="144" fill="#1E1B4B" stroke="#FDE68A" strokeWidth="2" />
          {/* Luminous Rose Window */}
          <circle cx="200" cy="126" r="34" fill="#312E81" stroke="#F59E0B" strokeWidth="3" />
          {[0, 45, 90, 135].map((deg) => (
            <line
              key={deg}
              x1={200 - Math.cos((deg * Math.PI) / 180) * 32}
              y1={126 - Math.sin((deg * Math.PI) / 180) * 32}
              x2={200 + Math.cos((deg * Math.PI) / 180) * 32}
              y2={126 + Math.sin((deg * Math.PI) / 180) * 32}
              stroke="#FDE68A"
              strokeWidth="1.8"
            />
          ))}
          <circle cx="200" cy="126" r="10" fill="#F59E0B" />
          {/* Pointed Arch Doorway */}
          <path d="M174 220 L174 188 Q200 162 226 188 L226 220 Z" fill="#0F172A" stroke="#FDE68A" strokeWidth="2" />
          {/* University Badges along bottom */}
          <rect x="26" y="226" width="348" height="58" rx="10" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.8" />
          <text x="200" y="250" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="700">
            {t('బోలోగ్నా · పారిస్ · ఆక్స్‌ఫర్డ్ తొలి విశ్వవిద్యాలయాలు')}
          </text>
          <text x="200" y="270" textAnchor="middle" fill="#7DD3FC" fontSize="9.5">
            {t('కేథడ్రల్ పాఠశాలలు & థామస్ అక్వినాస్ తార్కిక విద్యా సమన్వయం')}
          </text>
        </svg>
      );

    /* ============================ INFLUENTIAL PERSONALITIES ============================ */
    /* --- MARIE CURIE --- */
    case 'curie-warsaw-sorbonne':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('వార్సా ఫ్లయింగ్ యూనివర్సిటీ నుండి పారిస్ సోర్బోన్ వరకు')}>
          <rect width="400" height="300" fill="#121033" />
          {/* Left: Secret Warsaw Lantern & Books */}
          <rect x="18" y="24" width="168" height="214" rx="12" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="1.8" />
          <text x="102" y="48" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700">
            {t('వార్సా · రహస్య విద్య')}
          </text>
          {/* Glowing study lantern */}
          <circle cx="102" cy="116" r="34" fill="#F59E0B" opacity="0.2" />
          <rect x="88" y="96" width="28" height="38" rx="6" fill="#F59E0B" stroke="#FFFBEB" strokeWidth="2" />
          <rect x="82" y="88" width="40" height="8" rx="3" fill="#92400E" />
          {/* Stacked books */}
          <rect x="52" y="148" width="100" height="16" rx="3" fill="#B45309" stroke="#FDE68A" strokeWidth="1.5" />
          <rect x="60" y="164" width="84" height="16" rx="3" fill="#0F766E" stroke="#FDE68A" strokeWidth="1.5" />
          <text x="102" y="210" textAnchor="middle" fill="#FFFBEB" fontSize="9.5">
            {t('"ఫ్లయింగ్ యూనివర్సిటీ"')}
          </text>

          {/* Connecting Journey Arrow */}
          <line x1="186" y1="130" x2="212" y2="130" stroke="#38BDF8" strokeWidth="3" />
          <polygon points="214,130 204,124 204,136" fill="#38BDF8" />

          {/* Right: Paris Sorbonne University Dome */}
          <rect x="214" y="24" width="168" height="214" rx="12" fill="#1E1B4B" stroke="#38BDF8" strokeWidth="1.8" />
          <text x="298" y="48" textAnchor="middle" fill="#7DD3FC" fontSize="10.5" fontWeight="700">
            {t('పారిస్ · సోర్బోన్ (1891)')}
          </text>
          {/* Sorbonne Dome Silhouette */}
          <path d="M254 140 Q298 74 342 140 Z" fill="#334155" stroke="#FDE68A" strokeWidth="2" />
          <rect x="242" y="140" width="112" height="44" fill="#1E293B" stroke="#FDE68A" strokeWidth="1.8" />
          {[258, 284, 312, 338].map((x) => (
            <line key={x} x1={x} y1="142" x2={x} y2="182" stroke="#F59E0B" strokeWidth="3" />
          ))}
          <text x="298" y="210" textAnchor="middle" fill="#FFFBEB" fontSize="9.5">
            {t('భౌతిక & గణిత మాస్టర్స్')}
          </text>

          <text x="200" y="270" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700">
            {t('మారియా స్క్లోడోవ్స్కా నుండి ప్రపంచ విజ్ఞాన శిఖరం వైపు పయనం')}
          </text>
        </svg>
      );

    case 'curie-two-nobels':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('రెండు నోబెల్ బహుమతులు - 1903 భౌతికశాస్త్రం & 1911 రసాయనశాస్త్రం')}>
          <rect width="400" height="300" fill="#121033" />
          {/* Radiant atomic rings behind */}
          <ellipse cx="200" cy="128" rx="150" ry="42" fill="none" stroke="#38BDF8" strokeOpacity="0.25" strokeWidth="2" />
          <ellipse cx="200" cy="128" rx="150" ry="42" transform="rotate(24 200 128)" fill="none" stroke="#10B981" strokeOpacity="0.25" strokeWidth="2" />
          {/* Left Golden Nobel Medal: 1903 Physics */}
          <g transform="translate(115, 118)">
            <circle cx="0" cy="0" r="56" fill="#D97706" stroke="#FDE68A" strokeWidth="4" />
            <circle cx="0" cy="0" r="44" fill="#B45309" stroke="#FFFBEB" strokeWidth="1.5" strokeDasharray="4 3" />
            <text x="0" y="-10" textAnchor="middle" fill="#FFFBEB" fontSize="16" fontWeight="800">1903</text>
            <text x="0" y="10" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="700">{t('భౌతికశాస్త్రం')}</text>
            <text x="0" y="26" textAnchor="middle" fill="#FFFBEB" fontSize="9">Po · 84</text>
          </g>
          {/* Right Golden Nobel Medal: 1911 Chemistry */}
          <g transform="translate(285, 118)">
            <circle cx="0" cy="0" r="56" fill="#0F766E" stroke="#FDE68A" strokeWidth="4" />
            <circle cx="0" cy="0" r="44" fill="#115E59" stroke="#FFFBEB" strokeWidth="1.5" strokeDasharray="4 3" />
            <text x="0" y="-10" textAnchor="middle" fill="#FFFBEB" fontSize="16" fontWeight="800">1911</text>
            <text x="0" y="10" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="700">{t('రసాయనశాస్త్రం')}</text>
            <text x="0" y="26" textAnchor="middle" fill="#7DD3FC" fontSize="9">Ra · 88</text>
          </g>
          <text x="200" y="34" textAnchor="middle" fill="#FDE68A" fontSize="12" fontWeight="700">
            {t('రెండు వేర్వేరు శాస్త్రాలలో నోబెల్ — చరిత్రలో ఏకైక వ్యక్తి')}
          </text>
          <rect x="34" y="206" width="332" height="68" rx="10" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="1.8" />
          <text x="200" y="232" textAnchor="middle" fill="#FFFBEB" fontSize="10.5" fontWeight="700">
            {t('నోబెల్ గెలిచిన తొలి మహిళ & సోర్బోన్ తొలి మహిళా ప్రొఫెసర్')}
          </text>
          <text x="200" y="256" textAnchor="middle" fill="#7DD3FC" fontSize="9.5">
            {t('పొలోనియం (84) & శుద్ధ రేడియం (88) ఆవిష్కరణలు')}
          </text>
        </svg>
      );

    case 'curie-petites-xray':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('మొదటి ప్రపంచ యుద్ధం పెటిట్స్ క్యూరీస్ సంచార ఎక్స్-రే వాహనం')}>
          <rect width="400" height="300" fill="#121033" />
          <text x="200" y="30" textAnchor="middle" fill="#FDE68A" fontSize="11.5" fontWeight="700">
            {t('"పెటిట్స్ క్యూరీస్" — సంచార ఎక్స్-రే వైద్య వాహనాలు (1914–18)')}
          </text>
          {/* Horizon / Road */}
          <rect x="0" y="206" width="400" height="94" fill="#0F172A" />
          <line x1="0" y1="206" x2="400" y2="206" stroke="#F59E0B" strokeWidth="2" />
          {/* Vintage WWI Ambulance Van */}
          <rect x="66" y="102" width="166" height="84" rx="8" fill="#E2E8F0" stroke="#0F172A" strokeWidth="3" />
          <path d="M232 126 L284 126 L300 156 L300 186 L232 186 Z" fill="#CBD5E1" stroke="#0F172A" strokeWidth="3" />
          <rect x="242" y="134" width="34" height="22" rx="3" fill="#38BDF8" stroke="#0F172A" strokeWidth="2" />
          {/* Red Cross on Van */}
          <rect x="138" y="120" width="16" height="48" rx="2" fill="#DC2626" />
          <rect x="122" y="136" width="48" height="16" rx="2" fill="#DC2626" />
          {/* Wheels */}
          <circle cx="116" cy="194" r="20" fill="#1E293B" stroke="#FDE68A" strokeWidth="3" />
          <circle cx="264" cy="194" r="20" fill="#1E293B" stroke="#FDE68A" strokeWidth="3" />
          {/* X-Ray glowing beam cone from van */}
          <polygon points="300,148 386,102 386,194" fill="#38BDF8" opacity="0.22" />
          <circle cx="352" cy="148" r="22" fill="none" stroke="#7DD3FC" strokeWidth="2" strokeDasharray="4 3" />
          <text x="352" y="152" textAnchor="middle" fill="#7DD3FC" fontSize="11" fontWeight="800">X-RAY</text>
          <text x="200" y="242" textAnchor="middle" fill="#FFFBEB" fontSize="10.5" fontWeight="700">
            {t('20 సంచార ఎక్స్-రే వాహనాలతో యుద్ధభూమిలో సైనికుల ప్రాణ రక్షణ')}
          </text>
          <text x="200" y="266" textAnchor="middle" fill="#7DD3FC" fontSize="9.5">
            {t('పేటెంట్ తీసుకోకుండా రేడియం విజ్ఞానాన్ని మానవాళికి ఉచితంగా అందించిన మానవతావాది')}
          </text>
        </svg>
      );

    /* --- ISAAC NEWTON --- */
    case 'newton-apple-moon-gravity':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('వూల్స్‌థోర్ప్ 1665-66 ఆపిల్ & చంద్రుడి గురుత్వాకర్షణ')}>
          <rect width="400" height="300" fill="#0F172A" />
          {/* Deep night-twilight sky with stars & glowing Moon */}
          <circle cx="316" cy="70" r="28" fill="#FDE68A" stroke="#F59E0B" strokeWidth="2.5" />
          <circle cx="308" cy="64" r="5" fill="#D97706" opacity="0.35" />
          <circle cx="326" cy="78" r="7" fill="#D97706" opacity="0.3" />
          {/* Dashed gravitational orbit curve linking Moon to Earth/Apple */}
          <path d="M90 198 Q186 42 290 74" fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="6 4" />
          {/* Woolsthorpe Apple Tree */}
          <rect x="64" y="138" width="22" height="102" fill="#78350F" stroke="#FDE68A" strokeWidth="1.5" />
          <circle cx="75" cy="112" r="46" fill="#065F46" stroke="#10B981" strokeWidth="2" />
          <circle cx="114" cy="126" r="34" fill="#047857" stroke="#10B981" strokeWidth="1.8" />
          {/* Falling Apple with vertical drop arrow */}
          <circle cx="136" cy="196" r="10" fill="#EF4444" stroke="#FFFBEB" strokeWidth="2" />
          <line x1="136" y1="150" x2="136" y2="180" stroke="#F59E0B" strokeWidth="2.5" strokeDasharray="4 3" />
          <polygon points="136,184 130,174 142,174" fill="#F59E0B" />
          {/* Rolling English meadow */}
          <path d="M0 236 Q180 218 400 238 L400 300 L0 300 Z" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="1.8" />
          <text x="200" y="262" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="700">
            {t('1665–66 అద్భుత సంవత్సరం · ఆపిల్‌ను లాగే శక్తే చంద్రుడినీ తిప్పుతుంది!')}
          </text>
          <text x="200" y="282" textAnchor="middle" fill="#7DD3FC" fontSize="9.5">
            {t('భూమిపై వస్తువులకూ, ఆకాశంలోని గ్రహాలకూ ఒకే విశ్వ గురుత్వాకర్షణ నియమం')}
          </text>
        </svg>
      );

    case 'newton-principia-orbits':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('1687 ప్రిన్సిపియా గ్రంథం & గతి నియమాలు')}>
          <rect width="400" height="300" fill="#121033" />
          <text x="200" y="28" textAnchor="middle" fill="#FDE68A" fontSize="12" fontWeight="700">
            {t('1687 "ప్రిన్సిపియా" — గతి & గురుత్వాకర్షణ నియమాలు')}
          </text>
          {/* Open Historic Treatise Book */}
          <rect x="34" y="46" width="166" height="170" rx="6" fill="#FFFBEB" stroke="#B45309" strokeWidth="3" />
          <rect x="200" y="46" width="166" height="170" rx="6" fill="#FEF3C7" stroke="#B45309" strokeWidth="3" />
          {/* Left Page: Three Laws of Motion */}
          <text x="117" y="74" textAnchor="middle" fill="#1E1B4B" fontSize="11" fontWeight="800">PRINCIPIA</text>
          <text x="117" y="108" textAnchor="middle" fill="#9A3412" fontSize="18" fontWeight="800">F = m · a</text>
          <text x="117" y="138" textAnchor="middle" fill="#1E293B" fontSize="9.5" fontWeight="700">{t('1. జడత్వ నియమం')}</text>
          <text x="117" y="160" textAnchor="middle" fill="#1E293B" fontSize="9.5" fontWeight="700">{t('2. బలం = ద్రవ్యరాశి × త్వరణం')}</text>
          <text x="117" y="182" textAnchor="middle" fill="#1E293B" fontSize="9.5" fontWeight="700">{t('3. చర్య – ప్రతిచర్య')}</text>
          {/* Right Page: Elliptical Planetary Orbit */}
          <ellipse cx="283" cy="126" rx="62" ry="40" fill="none" stroke="#1E1B4B" strokeWidth="2.2" />
          <circle cx="262" cy="126" r="14" fill="#F59E0B" stroke="#9A3412" strokeWidth="2" />
          <circle cx="342" cy="116" r="7" fill="#0284C7" stroke="#1E1B4B" strokeWidth="1.5" />
          <text x="283" y="192" textAnchor="middle" fill="#1E1B4B" fontSize="11" fontWeight="800">F = G m₁m₂ / r²</text>
          <text x="200" y="252" textAnchor="middle" fill="#FFFBEB" fontSize="10.5" fontWeight="700">
            {t('గణిత సూత్రాలతో విశ్వ కదలికలను ఏకం చేసిన మహా గ్రంథం')}
          </text>
          <text x="200" y="274" textAnchor="middle" fill="#7DD3FC" fontSize="9.5">
            {t('ఆధునిక భౌతికశాస్త్రం & ఖగోళ గణితానికి శాశ్వత పునాది')}
          </text>
        </svg>
      );

    case 'newton-royal-rockets':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('రాయల్ సొసైటీ & ఆధునిక రాకెట్ ఇంజనీరింగ్')}>
          <rect width="400" height="300" fill="#121033" />
          {/* Left: Royal Mint Coin & Bridge */}
          <rect x="18" y="24" width="170" height="202" rx="12" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="1.8" />
          <circle cx="103" cy="86" r="34" fill="#D97706" stroke="#FDE68A" strokeWidth="3" />
          <text x="103" y="84" textAnchor="middle" fill="#FFFBEB" fontSize="10" fontWeight="800">ROYAL</text>
          <text x="103" y="98" textAnchor="middle" fill="#FDE68A" fontSize="9" fontWeight="700">MINT 1696</text>
          {/* Suspension Bridge */}
          <path d="M36 176 Q103 136 170 176" fill="none" stroke="#7DD3FC" strokeWidth="2.5" />
          <line x1="32" y1="176" x2="174" y2="176" stroke="#FDE68A" strokeWidth="3" />
          <text x="103" y="206" textAnchor="middle" fill="#FFFBEB" fontSize="9.5">
            {t('రాయల్ సొసైటీ · వంతెనలు')}
          </text>

          {/* Right: Modern Space Rocket Trajectory */}
          <rect x="212" y="24" width="170" height="202" rx="12" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.8" />
          <path d="M242 194 Q286 112 346 58" fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="5 4" />
          {/* Rocket */}
          <g transform="translate(324, 78) rotate(36)">
            <path d="M0 -24 L10 10 L-10 10 Z" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="2" />
            <polygon points="-10,10 -16,20 -6,12" fill="#EF4444" />
            <polygon points="10,10 16,20 6,12" fill="#EF4444" />
            <polygon points="0,12 5,26 -5,26" fill="#F59E0B" />
          </g>
          <text x="297" y="206" textAnchor="middle" fill="#7DD3FC" fontSize="9.5">
            {t('చంద్రయాన్ · అంతరిక్ష రాకెట్లు')}
          </text>

          <text x="200" y="262" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700">
            {t('నేటి వంతెనలు, విమానాలు, రాకెట్ గణనలన్నీ న్యూటన్ గతి నియమాలపైనే!')}
          </text>
        </svg>
      );

    /* --- ALBERT EINSTEIN --- */
    case 'einstein-compass-patent':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('బాల్యపు దిక్సూచి & బెర్న్ పేటెంట్ కార్యాలయ ఆలోచనా ప్రయోగాలు')}>
          <rect width="400" height="300" fill="#121033" />
          {/* Left: Glowing Pocket Magnetic Compass */}
          <rect x="18" y="24" width="170" height="202" rx="12" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="1.8" />
          <circle cx="103" cy="112" r="48" fill="#0F172A" stroke="#F59E0B" strokeWidth="4" />
          <circle cx="103" cy="112" r="38" fill="#1E293B" stroke="#FDE68A" strokeWidth="1.5" />
          {/* Compass Needle */}
          <polygon points="103,76 111,112 95,112" fill="#EF4444" />
          <polygon points="103,148 111,112 95,112" fill="#E2E8F0" />
          <circle cx="103" cy="112" r="5" fill="#F59E0B" />
          <text x="103" y="190" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="700">
            {t('ఐదేళ్ల వయసులో దిక్సూచి')}
          </text>
          <text x="103" y="208" textAnchor="middle" fill="#FFFBEB" fontSize="9">
            {t('అదృశ్య అయస్కాంత శక్తి ఆశ్చర్యం')}
          </text>

          {/* Right: Bern Clock Tower & Light Beam Thought Experiment */}
          <rect x="212" y="24" width="170" height="202" rx="12" fill="#1E1B4B" stroke="#38BDF8" strokeWidth="1.8" />
          {/* Golden light wave */}
          <path d="M232 96 Q254 70 276 96 T320 96 T364 96" fill="none" stroke="#F59E0B" strokeWidth="3.5" />
          <circle cx="297" cy="146" r="24" fill="#0F172A" stroke="#7DD3FC" strokeWidth="2.5" />
          <line x1="297" y1="146" x2="297" y2="130" stroke="#FDE68A" strokeWidth="2.5" />
          <line x1="297" y1="146" x2="310" y2="146" stroke="#F59E0B" strokeWidth="2" />
          <text x="297" y="190" textAnchor="middle" fill="#7DD3FC" fontSize="10" fontWeight="700">
            {t('బెర్న్ పేటెంట్ కార్యాలయం')}
          </text>
          <text x="297" y="208" textAnchor="middle" fill="#FFFBEB" fontSize="9">
            {t('కాంతి వేగంపై ఆలోచనా ప్రయోగాలు')}
          </text>

          <text x="200" y="264" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700">
            {t('చిన్నప్పటి కుతూహలం నుండి కాలం & కాంతి రహస్యాల అన్వేషణ')}
          </text>
        </svg>
      );

    case 'einstein-1905-photons':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('1905 ఫోటోఎలెక్ట్రిక్ ప్రభావం & E = mc²')}>
          <rect width="400" height="300" fill="#121033" />
          {/* Top radiant E = mc² banner */}
          <rect x="28" y="20" width="344" height="72" rx="12" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="2.2" />
          <text x="200" y="64" textAnchor="middle" fill="#FDE68A" fontSize="30" fontWeight="800">
            E = m · c²
          </text>
          <text x="200" y="84" textAnchor="middle" fill="#7DD3FC" fontSize="9.5" fontWeight="700">
            {t('1905 అద్భుత సంవత్సరం · ద్రవ్యరాశి & శక్తి సమీకరణం')}
          </text>

          {/* Bottom Diagram: Photoelectric Effect (1921 Nobel) */}
          <rect x="28" y="108" width="344" height="168" rx="12" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.8" />
          {/* Metal Plate */}
          <rect x="52" y="204" width="296" height="22" rx="4" fill="#475569" stroke="#E2E8F0" strokeWidth="2" />
          {/* Incoming Photon Waves */}
          {[96, 168, 240].map((x) => (
            <g key={x}>
              <line x1={x - 30} y1="130" x2={x} y2="198" stroke="#F59E0B" strokeWidth="3" strokeDasharray="6 3" />
              <circle cx={x - 15} cy="164" r="5" fill="#FDE68A" />
              {/* Ejected Electrons */}
              <line x1={x + 8} y1="198" x2={x + 42} y2="136" stroke="#38BDF8" strokeWidth="2.5" />
              <circle cx={x + 44} cy="134" r="6" fill="#38BDF8" stroke="#FFFBEB" strokeWidth="1.5" />
            </g>
          ))}
          <text x="200" y="254" textAnchor="middle" fill="#FFFBEB" fontSize="10.5" fontWeight="700">
            {t('ఫోటోఎలెక్ట్రిక్ ప్రభావం (కాంతి ఫోటాన్లు) — 1921 భౌతికశాస్త్ర నోబెల్')}
          </text>
        </svg>
      );

    case 'einstein-princeton-peace':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('ప్రిన్స్‌టన్ జీవితం & ప్రపంచ శాంతి సందేశం')}>
          <rect width="400" height="300" fill="#121033" />
          {/* Subtle world globe */}
          <circle cx="200" cy="134" r="84" fill="#1E1B4B" stroke="#38BDF8" strokeWidth="2.2" />
          <ellipse cx="200" cy="134" rx="42" ry="84" fill="none" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.5" />
          <line x1="116" y1="134" x2="284" y2="134" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.5" />
          <line x1="128" y1="94" x2="272" y2="94" stroke="#38BDF8" strokeOpacity="0.35" strokeWidth="1.2" />
          <line x1="128" y1="174" x2="272" y2="174" stroke="#38BDF8" strokeOpacity="0.35" strokeWidth="1.2" />
          {/* Golden Peace Dove & Olive Branch */}
          <path
            d="M150 132 Q186 92 224 114 Q248 94 256 120 Q232 146 196 154 Q170 156 150 132 Z"
            fill="#FFFBEB"
            stroke="#F59E0B"
            strokeWidth="2.5"
          />
          <path d="M242 122 Q264 134 274 148" fill="none" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
          <circle cx="264" cy="134" r="4" fill="#10B981" />
          <circle cx="272" cy="142" r="4" fill="#10B981" />
          <text x="200" y="34" textAnchor="middle" fill="#FDE68A" fontSize="11.5" fontWeight="700">
            {t('ప్రిన్స్‌టన్ (1933–1955) · శాంతి & మానవ సమానత్వం')}
          </text>
          <text x="200" y="252" textAnchor="middle" fill="#FFFBEB" fontSize="10.5" fontWeight="700">
            {t('అణ్వాయుధాలకు వ్యతిరేకంగా, పౌర హక్కుల కోసం గళమెత్తిన శాస్త్రవేత్త')}
          </text>
          <text x="200" y="274" textAnchor="middle" fill="#7DD3FC" fontSize="9.5">
            {t('విజ్ఞానం మానవాళి సంక్షేమానికే ఉపయోగపడాలన్న ఆదర్శం')}
          </text>
        </svg>
      );

    /* --- MARTIN LUTHER --- */
    case 'luther-storm-wittenberg':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('1505 గాలివాన & విట్టెన్‌బర్గ్ పండితుడు మార్టిన్ లూథర్')}>
          <rect width="400" height="300" fill="#0F172A" />
          {/* Storm clouds & Dramatic 1505 Lightning Bolt */}
          <path d="M36 62 Q72 28 118 48 Q154 22 198 48 Q232 34 252 64 Z" fill="#334155" />
          <polyline points="146,56 122,114 148,118 116,184" fill="none" stroke="#FDE68A" strokeWidth="4.5" strokeLinejoin="round" />
          {/* Wittenberg Candlelit Lectern & Open Scripture */}
          <rect x="206" y="72" width="166" height="148" rx="12" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="2" />
          <rect x="234" y="128" width="54" height="58" rx="3" fill="#FFFBEB" stroke="#B45309" strokeWidth="2" />
          <rect x="288" y="128" width="54" height="58" rx="3" fill="#FEF3C7" stroke="#B45309" strokeWidth="2" />
          <line x1="244" y1="144" x2="278" y2="144" stroke="#1E1B4B" strokeWidth="2" />
          <line x1="244" y1="158" x2="278" y2="158" stroke="#1E1B4B" strokeWidth="2" />
          <line x1="298" y1="144" x2="332" y2="144" stroke="#1E1B4B" strokeWidth="2" />
          <line x1="298" y1="158" x2="332" y2="158" stroke="#1E1B4B" strokeWidth="2" />
          {/* Warm candle */}
          <rect x="284" y="96" width="8" height="24" fill="#FDE68A" />
          <ellipse cx="288" cy="90" rx="5" ry="9" fill="#F59E0B" />
          <text x="104" y="212" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="700">
            {t('1505 గాలివాన మలుపు')}
          </text>
          <text x="200" y="254" textAnchor="middle" fill="#FFFBEB" fontSize="10.5" fontWeight="700">
            {t('విట్టెన్‌బర్గ్ విశ్వవిద్యాలయంలో వేదాంత ప్రొఫెసర్‌గా లోతైన అధ్యయనం')}
          </text>
          <text x="200" y="276" textAnchor="middle" fill="#7DD3FC" fontSize="9.5">
            {t('డబ్బు పత్రాల కంటే నిజమైన విశ్వాసమే ప్రధానమని ప్రకటించిన సంస్కర్త')}
          </text>
        </svg>
      );

    case 'luther-wartburg-bible':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('1521 వార్మ్స్ సభ & వార్ట్‌బర్గ్ కోటలో జర్మన్ బైబిల్ అనువాదం')}>
          <rect width="400" height="300" fill="#121033" />
          {/* Hilltop Wartburg Castle silhouette */}
          <path d="M0 198 Q110 132 200 166 T400 184 L400 300 L0 300 Z" fill="#1E293B" />
          <rect x="64" y="76" width="88" height="82" fill="#334155" stroke="#FDE68A" strokeWidth="2" />
          <polygon points="56,76 108,42 160,76" fill="#7C2D12" stroke="#FDE68A" strokeWidth="2" />
          <rect x="96" y="100" width="24" height="32" rx="12" fill="#F59E0B" />
          {/* Translation Scroll: Latin -> German */}
          <rect x="184" y="54" width="192" height="148" rx="12" fill="#FFFBEB" stroke="#B45309" strokeWidth="3" />
          <text x="280" y="84" textAnchor="middle" fill="#9A3412" fontSize="11" fontWeight="800">
            {t('లాటిన్  →  వాడుక జర్మన్')}
          </text>
          <line x1="206" y1="106" x2="354" y2="106" stroke="#1E1B4B" strokeWidth="2.5" strokeDasharray="12 5" />
          <line x1="206" y1="128" x2="342" y2="128" stroke="#1E1B4B" strokeWidth="2.5" />
          <line x1="206" y1="150" x2="350" y2="150" stroke="#1E1B4B" strokeWidth="2.5" />
          {/* Feather Quill */}
          <path d="M332 168 Q364 134 380 96 Q356 124 328 164 Z" fill="#0F766E" stroke="#FDE68A" strokeWidth="1.5" />
          <text x="280" y="182" textAnchor="middle" fill="#0F766E" fontSize="10" fontWeight="700">
            {t('వార్ట్‌బర్గ్ కోట అనువాదం (1521)')}
          </text>
          <text x="200" y="246" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700">
            {t('1521 వార్మ్స్ సభ ధైర్యం & సామాన్యుల భాషలోకి గ్రంథ అనువాదం')}
          </text>
          <text x="200" y="270" textAnchor="middle" fill="#FFFBEB" fontSize="9.5">
            {t('ఆధునిక ప్రామాణిక జర్మన్ భాష నిర్మాణానికి పునాది')}
          </text>
        </svg>
      );

    case 'luther-public-schools':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('సార్వత్రిక విద్య & యూరప్‌లో అక్షరాస్యత విస్తరణ')}>
          <rect width="400" height="300" fill="#121033" />
          {/* Rising Sun of Literacy */}
          <circle cx="200" cy="118" r="56" fill="#F59E0B" opacity="0.22" />
          <circle cx="200" cy="118" r="34" fill="#F59E0B" stroke="#FFFBEB" strokeWidth="2.5" />
          {/* Open Books arrayed like wings */}
          <path d="M64 186 Q132 152 200 186 Q268 152 336 186 L336 220 Q268 188 200 220 Q132 188 64 220 Z" fill="#FFFBEB" stroke="#B45309" strokeWidth="3" />
          <line x1="200" y1="186" x2="200" y2="220" stroke="#B45309" strokeWidth="3" />
          {/* Schoolhouse roof above */}
          <polygon points="154,114 200,82 246,114" fill="#1E1B4B" stroke="#FDE68A" strokeWidth="2" />
          <rect x="168" y="114" width="64" height="34" fill="#312E81" stroke="#FDE68A" strokeWidth="2" />
          <text x="200" y="34" textAnchor="middle" fill="#FDE68A" fontSize="11.5" fontWeight="700">
            {t('బాలబాలికలందరికీ ప్రభుత్వ పాఠశాలలు & అక్షరాస్యత')}
          </text>
          <text x="200" y="254" textAnchor="middle" fill="#FFFBEB" fontSize="10.5" fontWeight="700">
            {t('ప్రతి ఒక్కరూ స్వయంగా చదువుకోవాలన్న ప్రజా విద్యా ఉద్యమం')}
          </text>
          <text x="200" y="276" textAnchor="middle" fill="#7DD3FC" fontSize="9.5">
            {t('భావ ప్రకటన స్వేచ్ఛ & ప్రశ్నించే తత్వానికి కొత్త దారి')}
          </text>
        </svg>
      );

    /* --- MARTIN LUTHER KING JR. --- */
    case 'mlk-gandhi-ahimsa':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('మహాత్మా గాంధీ అహింసా స్ఫూర్తి & కింగ్ 1959 భారత పర్యటన')}>
          <rect width="400" height="300" fill="#121033" />
          {/* Glowing Golden Bridge of Ahimsa linking India & USA */}
          <path d="M54 166 Q200 66 346 166" fill="none" stroke="#F59E0B" strokeWidth="4" />
          <line x1="42" y1="166" x2="358" y2="166" stroke="#FDE68A" strokeWidth="3" />
          {/* Left Emblem: Gandhi's Charkha Wheel (India) */}
          <circle cx="96" cy="116" r="38" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="2.5" />
          <circle cx="96" cy="116" r="24" fill="none" stroke="#FDE68A" strokeWidth="2" />
          {[0, 45, 90, 135].map((deg) => (
            <line
              key={deg}
              x1={96 - Math.cos((deg * Math.PI) / 180) * 24}
              y1={116 - Math.sin((deg * Math.PI) / 180) * 24}
              x2={96 + Math.cos((deg * Math.PI) / 180) * 24}
              y2={116 + Math.sin((deg * Math.PI) / 180) * 24}
              stroke="#F59E0B"
              strokeWidth="1.8"
            />
          ))}
          <text x="96" y="192" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700">
            {t('గాంధీజీ సత్యాగ్రహం')}
          </text>
          <text x="96" y="210" textAnchor="middle" fill="#FFFBEB" fontSize="9">
            {t('భారత్ (1959 నివాళి)')}
          </text>

          {/* Right Emblem: MLK Civil Rights Torch / Podium (Atlanta) */}
          <circle cx="304" cy="116" r="38" fill="#1E1B4B" stroke="#38BDF8" strokeWidth="2.5" />
          <rect x="296" y="114" width="16" height="28" rx="3" fill="#CBD5E1" />
          <circle cx="304" cy="104" r="11" fill="#F59E0B" stroke="#FFFBEB" strokeWidth="2" />
          <text x="304" y="192" textAnchor="middle" fill="#7DD3FC" fontSize="10.5" fontWeight="700">
            {t('కింగ్ పౌర హక్కులు')}
          </text>
          <text x="304" y="210" textAnchor="middle" fill="#FFFBEB" fontSize="9">
            {t('అట్లాంటా · అమెరికా')}
          </text>

          <text x="200" y="34" textAnchor="middle" fill="#FDE68A" fontSize="11.5" fontWeight="700">
            {t('అహింసా వారధి — సత్యాగ్రహం నుండి పౌర హక్కుల పోరాటం వరకు')}
          </text>
          <text x="200" y="264" textAnchor="middle" fill="#FFFBEB" fontSize="10" fontWeight="700">
            {t('శాంతియుత నిరసనతోనే జాతి వివక్షపై చారిత్రక గెలుపు')}
          </text>
        </svg>
      );

    case 'mlk-montgomery-boycott':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('1955-56 మాంట్‌గోమరీ 381 నాళ్ళ బస్సు బహిష్కరణ')}>
          <rect width="400" height="300" fill="#121033" />
          <text x="200" y="30" textAnchor="middle" fill="#FDE68A" fontSize="11.5" fontWeight="700">
            {t('1955–56 మాంట్‌గోమరీ బస్సు బహిష్కరణ · 381 నాళ్ళ ఐక్యత')}
          </text>
          {/* Empty Bus in Background */}
          <rect x="44" y="64" width="184" height="84" rx="10" fill="#334155" stroke="#94A3B8" strokeWidth="2.5" />
          {[58, 98, 138, 178].map((x) => (
            <rect key={x} x={x} y="78" width="32" height="28" rx="3" fill="#0F172A" stroke="#64748B" strokeWidth="1.5" />
          ))}
          <circle cx="84" cy="152" r="14" fill="#0F172A" stroke="#CBD5E1" strokeWidth="2.5" />
          <circle cx="188" cy="152" r="14" fill="#0F172A" stroke="#CBD5E1" strokeWidth="2.5" />
          <line x1="40" y1="60" x2="232" y2="152" stroke="#EF4444" strokeWidth="3.5" opacity="0.8" />

          {/* Determined Citizens Walking Together on Sidewalk */}
          <rect x="0" y="178" width="400" height="122" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="1.8" />
          {[246, 278, 310, 342].map((x, idx) => (
            <g key={x} transform={`translate(${x}, ${142 + (idx % 2) * 4})`}>
              <circle cx="0" cy="-16" r="8" fill="#FDE68A" />
              <line x1="0" y1="-8" x2="0" y2="16" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
              <line x1="0" y1="16" x2="-8" y2="34" stroke="#FDE68A" strokeWidth="3" strokeLinecap="round" />
              <line x1="0" y1="16" x2="9" y2="34" stroke="#FDE68A" strokeWidth="3" strokeLinecap="round" />
            </g>
          ))}
          <text x="200" y="220" textAnchor="middle" fill="#FFFBEB" fontSize="10.5" fontWeight="700">
            {t('రోజా పార్క్స్ ధైర్యం → వేలాది మంది మైళ్ల దూరం నడుస్తూ శాంతియుత నిరసన')}
          </text>
          <text x="200" y="246" textAnchor="middle" fill="#7DD3FC" fontSize="9.5">
            {t('1956 సుప్రీంకోర్టు తీర్పు: ప్రజా బస్సుల్లో జాతి వివక్ష రాజ్యాంగ విరుద్ధం!')}
          </text>
        </svg>
      );

    case 'mlk-selma-voting':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('1965 సెల్మా పాదయాత్ర & ఓటు హక్కు చట్టం')}>
          <rect width="400" height="300" fill="#121033" />
          {/* Iconic Arched Edmund Pettus Bridge (Selma) */}
          <path d="M36 184 Q156 68 276 184" fill="none" stroke="#F59E0B" strokeWidth="5" />
          {[76, 116, 156, 196, 236].map((x) => (
            <line key={x} x1={x} y1="126" x2={x} y2="184" stroke="#FDE68A" strokeWidth="2" />
          ))}
          <line x1="20" y1="184" x2="290" y2="184" stroke="#FFFBEB" strokeWidth="3.5" />
          {/* Marchers crossing bridge */}
          {[74, 98, 122, 146, 170, 194, 218].map((x) => (
            <g key={x} transform={`translate(${x}, 168)`}>
              <circle cx="0" cy="-12" r="4.5" fill="#7DD3FC" />
              <line x1="0" y1="-7" x2="0" y2="14" stroke="#FDE68A" strokeWidth="2.8" />
            </g>
          ))}
          {/* Right: 1965 Voting Rights Ballot Box */}
          <rect x="294" y="102" width="84" height="82" rx="8" fill="#0F766E" stroke="#FDE68A" strokeWidth="2.5" />
          <rect x="312" y="114" width="48" height="8" rx="2" fill="#0F172A" />
          <rect x="322" y="84" width="28" height="32" rx="2" fill="#FFFBEB" stroke="#1E1B4B" strokeWidth="2" />
          <text x="336" y="156" textAnchor="middle" fill="#FDE68A" fontSize="13" fontWeight="800">1965</text>
          <text x="336" y="174" textAnchor="middle" fill="#FFFBEB" fontSize="9" fontWeight="700">VOTE</text>

          <text x="200" y="34" textAnchor="middle" fill="#FDE68A" fontSize="11.5" fontWeight="700">
            {t('1965 సెల్మా నుండి మాంట్‌గోమరీ పాదయాత్ర')}
          </text>
          <text x="200" y="238" textAnchor="middle" fill="#FFFBEB" fontSize="10.5" fontWeight="700">
            {t('అందరికీ సమాన ఓటు హక్కు చట్టం (Voting Rights Act 1965)')}
          </text>
          <text x="200" y="262" textAnchor="middle" fill="#7DD3FC" fontSize="9.5">
            {t('ప్రజాస్వామ్య సమానత్వం & మానవ హక్కులకు శాశ్వత స్ఫూర్తి')}
          </text>
        </svg>
      );

    /* --- AMOGHAVARSHA I --- */
    case 'amo-manyakheta-capital':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('మాన్యఖేట రాజధాని & అమోఘవర్షుడి 64 ఏళ్ల పాలన')}>
          <defs>
            <linearGradient id="amoSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E1B4B" />
              <stop offset="100%" stopColor="#7C2D12" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#amoSky)" />
          <circle cx="310" cy="72" r="34" fill="#F59E0B" opacity="0.85" />
          {/* Grand Manyakheta Walled Citadel & Palace Towers */}
          <rect x="34" y="144" width="332" height="72" fill="#92400E" stroke="#FDE68A" strokeWidth="2.2" />
          {/* Palace Spires */}
          <polygon points="122,74 156,144 88,144" fill="#B45309" stroke="#FDE68A" strokeWidth="2" />
          <polygon points="200,52 246,144 154,144" fill="#D97706" stroke="#FFFBEB" strokeWidth="2.5" />
          <polygon points="278,74 312,144 244,144" fill="#B45309" stroke="#FDE68A" strokeWidth="2" />
          {/* Royal Arch Gate */}
          <path d="M174 216 L174 176 Q200 152 226 176 L226 216 Z" fill="#1E1B4B" stroke="#FDE68A" strokeWidth="2" />
          {/* Bottom banner */}
          <rect x="0" y="216" width="400" height="84" fill="#0F172A" stroke="#F59E0B" strokeWidth="2" />
          <text x="200" y="246" textAnchor="middle" fill="#FDE68A" fontSize="11.5" fontWeight="700">
            {t('మాన్యఖేట (మల్ఖేడ్) కొత్త రాజధాని · 64 ఏళ్ల సుదీర్ఘ పాలన')}
          </text>
          <text x="200" y="272" textAnchor="middle" fill="#FFFBEB" fontSize="9.5">
            {t('క్రీ.శ. 814–878 · 14 ఏళ్ల వయసులో సింహాసనం ఎక్కిన రాష్ట్రకూట చక్రవర్తి')}
          </text>
        </svg>
      );

    case 'amo-four-empires-sulaiman':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('అరబ్ యాత్రికుడు సులైమాన్ 851 ప్రశంస - నాలుగు మహా సామ్రాజ్యాలు')}>
          <rect width="400" height="300" fill="#121033" />
          <text x="200" y="30" textAnchor="middle" fill="#FDE68A" fontSize="11.5" fontWeight="700">
            {t('క్రీ.శ. 851 అరబ్ యాత్రికుడు సులైమాన్ ప్రశంస · ప్రపంచపు 4 మహా సామ్రాజ్యాలు')}
          </text>
          {/* Four World Empire Medallions */}
          {[
            { x: 106, y: 104, label: 'బాగ్దాద్ ఖిలాఫత్', color: '#0F766E' },
            { x: 294, y: 104, label: 'టాంగ్ చైనా', color: '#9A3412' },
            { x: 106, y: 196, label: 'బైజాంటైన్', color: '#312E81' },
            { x: 294, y: 196, label: 'రాష్ట్రకూట సామ్రాజ్యం', color: '#D97706' },
          ].map((item, idx) => (
            <g key={item.label}>
              <rect
                x={item.x - 82}
                y={item.y - 32}
                width="164"
                height="64"
                rx="12"
                fill={item.color}
                stroke={idx === 3 ? '#FFFBEB' : '#FDE68A'}
                strokeWidth={idx === 3 ? 3 : 1.8}
              />
              <text x={item.x} y={item.y + 4} textAnchor="middle" fill="#FFFBEB" fontSize="11" fontWeight="700">
                {t(item.label)}
              </text>
            </g>
          ))}
          <text x="200" y="272" textAnchor="middle" fill="#7DD3FC" fontSize="10" fontWeight="700">
            {t('"దక్షిణ అశోకుడు" — శాంతి, దౌత్యం & సర్వమత సామరస్యానికి అంతర్జాతీయ ఖ్యాతి')}
          </text>
        </svg>
      );

    case 'amo-deccan-harmony':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('కన్నడ-తెలుగు-సంస్కృత సాంస్కృతిక సంగమం')}>
          <rect width="400" height="300" fill="#121033" />
          <text x="200" y="30" textAnchor="middle" fill="#FDE68A" fontSize="11.5" fontWeight="700">
            {t('దక్కన్ సాంస్కృతిక సంగమం & వేంగి చాళుక్య దౌత్యం')}
          </text>
          {/* Three Harmonious Arches for Kannada, Telugu, Sanskrit */}
          {[
            { x: 80, title: 'కన్నడ', sub: 'కవిరాజమార్గం', color: '#B45309' },
            { x: 200, title: 'తెలుగు', sub: 'వేంగి మైత్రి', color: '#0F766E' },
            { x: 320, title: 'సంస్కృతం', sub: 'ప్రశ్నోత్తర రత్నమాలిక', color: '#312E81' },
          ].map((a) => (
            <g key={a.title}>
              <path
                d={`M${a.x - 48} 206 L${a.x - 48} 102 Q${a.x} 58 ${a.x + 48} 102 L${a.x + 48} 206 Z`}
                fill={a.color}
                stroke="#FDE68A"
                strokeWidth="2.2"
              />
              <text x={a.x} y="132" textAnchor="middle" fill="#FFFBEB" fontSize="12" fontWeight="800">
                {t(a.title)}
              </text>
              <text x={a.x} y="158" textAnchor="middle" fill="#FDE68A" fontSize="9" fontWeight="600">
                {t(a.sub)}
              </text>
            </g>
          ))}
          <text x="200" y="246" textAnchor="middle" fill="#FFFBEB" fontSize="10.5" fontWeight="700">
            {t('జైన, హిందూ, బౌద్ధ మతాల సమన్వయం & ఆధ్యాత్మిక వారసత్వం')}
          </text>
          <text x="200" y="270" textAnchor="middle" fill="#7DD3FC" fontSize="9.5">
            {t('దక్కన్ కవిత్వం, గణితం, శాంతికి స్వర్ణ అధ్యాయం')}
          </text>
        </svg>
      );

    /* --- RAJENDRA CHOLA I --- */
    case 'rajendra-imperial-crest':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('చోళ వ్యాఘ్ర పతాకం & దక్షిణ భారత-శ్రీలంక ఏకీకరణ')}>
          <rect width="400" height="300" fill="#121033" />
          {/* Grand Royal Chola Tiger Crest Banner */}
          <path d="M90 36 L310 36 L310 174 L200 222 L90 174 Z" fill="#9A3412" stroke="#FDE68A" strokeWidth="3.5" />
          <path d="M104 48 L296 48 L296 164 L200 206 L104 164 Z" fill="#B45309" stroke="#F59E0B" strokeWidth="1.5" />
          {/* Stylized Golden Chola Sun & Royal Insignia */}
          <circle cx="200" cy="110" r="36" fill="#1E1B4B" stroke="#FDE68A" strokeWidth="2.5" />
          <polygon points="200,82 208,102 228,102 212,114 218,134 200,122 182,134 188,114 172,102 192,102" fill="#F59E0B" />
          <text x="200" y="174" textAnchor="middle" fill="#FFFBEB" fontSize="12" fontWeight="800">
            {t('చోళ వ్యాఘ్ర పతాకం (1014)')}
          </text>
          <text x="200" y="252" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700">
            {t('శ్రీలంక, పాండ్య, చేర విజయాలు & వేంగి చాళుక్య పెళ్ళి మైత్రి')}
          </text>
          <text x="200" y="274" textAnchor="middle" fill="#7DD3FC" fontSize="9.5">
            {t('రాజరాజ చోళుడి వారసత్వాన్ని ఆసియా మహా సామ్రాజ్యంగా విస్తరించిన చక్రవర్తి')}
          </text>
        </svg>
      );

    case 'rajendra-ganga-expedition':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('1022-23 గంగా దిగ్విజయం & చోళగంగం తటాకం')}>
          <rect width="400" height="300" fill="#121033" />
          <text x="200" y="28" textAnchor="middle" fill="#FDE68A" fontSize="11.5" fontWeight="700">
            {t('1022–23 "గంగైకొండ చోళుడు" — గంగా దిగ్విజయం')}
          </text>
          {/* Golden Kalasha pouring sacred Ganga water */}
          <ellipse cx="200" cy="108" rx="34" ry="26" fill="#D97706" stroke="#FFFBEB" strokeWidth="2.5" />
          <rect x="184" y="68" width="32" height="18" rx="4" fill="#F59E0B" stroke="#FFFBEB" strokeWidth="2" />
          <ellipse cx="200" cy="68" rx="22" ry="6" fill="#FDE68A" />
          {/* Flowing sacred blue stream into Cholagangam Irrigation Lake */}
          <path d="M200 134 Q192 162 200 184" fill="none" stroke="#38BDF8" strokeWidth="8" strokeLinecap="round" />
          {/* Vast Cholagangam Lake */}
          <ellipse cx="200" cy="204" rx="154" ry="30" fill="#0284C7" stroke="#7DD3FC" strokeWidth="2.5" />
          <path d="M96 204 Q148 194 200 204 T304 204" fill="none" stroke="#FFFBEB" strokeOpacity="0.6" strokeWidth="2" />
          <text x="200" y="262" textAnchor="middle" fill="#FFFBEB" fontSize="10.5" fontWeight="700">
            {t('బంగారు కలశాలలో గంగా జలం → గంగైకొండ చోళపురం & చోళగంగం సరస్సు')}
          </text>
          <text x="200" y="282" textAnchor="middle" fill="#7DD3FC" fontSize="9.5">
            {t('కళింగ, ఒడిశా మీదుగా బెంగాల్ వరకు జైత్రయాత్ర')}
          </text>
        </svg>
      );

    case 'rajendra-temple-kudavolai':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={t('గంగైకొండ చోళపురం ఆలయం, కుడవోలై ఎన్నికలు & చైనా దౌత్యం')}>
          <rect width="400" height="300" fill="#121033" />
          {/* Left: Graceful Curved Vimana of Gangaikonda Cholapuram */}
          <rect x="16" y="20" width="174" height="214" rx="12" fill="#1E1B4B" stroke="#F59E0B" strokeWidth="1.8" />
          <path d="M103 44 Q124 114 148 178 L58 178 Q82 114 103 44 Z" fill="#B45309" stroke="#FDE68A" strokeWidth="2.2" />
          <circle cx="103" cy="38" r="7" fill="#F59E0B" stroke="#FFFBEB" strokeWidth="1.5" />
          <text x="103" y="204" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="700">
            {t('గంగైకొండ చోళపురం')}
          </text>
          <text x="103" y="220" textAnchor="middle" fill="#FFFBEB" fontSize="9">
            {t('UNESCO వారసత్వ ఆలయం')}
          </text>

          {/* Right: Kudavolai Village Ballot Pot & Song China Ship */}
          <rect x="210" y="20" width="174" height="214" rx="12" fill="#1E1B4B" stroke="#38BDF8" strokeWidth="1.8" />
          {/* Kudavolai Election Pot */}
          <ellipse cx="297" cy="112" rx="34" ry="26" fill="#9A3412" stroke="#FDE68A" strokeWidth="2.2" />
          <rect x="281" y="76" width="32" height="14" rx="3" fill="#B45309" stroke="#FDE68A" strokeWidth="1.8" />
          {/* Palm-leaf ballots sticking out */}
          <rect x="287" y="54" width="8" height="24" rx="2" fill="#FFFBEB" transform="rotate(-10 291 66)" />
          <rect x="299" y="52" width="8" height="26" rx="2" fill="#FDE68A" transform="rotate(10 303 65)" />
          <text x="297" y="166" textAnchor="middle" fill="#7DD3FC" fontSize="10.5" fontWeight="700">
            {t('కుడవోలై గ్రామ ఎన్నికలు')}
          </text>
          <text x="297" y="186" textAnchor="middle" fill="#FFFBEB" fontSize="9">
            {t('& చైనా సాంగ్ రాజవంశ దౌత్యం')}
          </text>
          <text x="297" y="206" textAnchor="middle" fill="#FDE68A" fontSize="9">
            {t('చోళ కాంస్య శిల్ప వైభవం')}
          </text>

          <text x="200" y="268" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700">
            {t('గ్రామ స్వయంపాలన, ఆలయ వాస్తుకళ & ఆసియా వ్యాప్త చోళ సాంస్కృతిక ముద్ర')}
          </text>
        </svg>
      );

    default:
      return null;
  }
}
