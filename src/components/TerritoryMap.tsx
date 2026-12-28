import { TerritoryMapId } from '../types';
import { useScript } from '../context/ScriptContext';

interface MapPin {
  x: number;
  y: number;
  label: string;
  isCapital?: boolean;
  dx?: number;
  dy?: number;
  anchor?: 'start' | 'middle' | 'end';
}

interface KingdomZone {
  id: string;
  name: string;
  path: string;
  fill: string;
  stroke: string;
  labelX: number;
  labelY: number;
  labelColor?: string;
  fillOpacity?: number;
}

type ArrowTone = 'red' | 'gold' | 'green' | 'purple' | 'sky';

interface BattleArrow {
  d: string;
  tone: ArrowTone;
  dashed?: boolean;
}

interface BattleFlashpoint {
  x: number;
  y: number;
  label: string;
  dx?: number;
  dy?: number;
  anchor?: 'start' | 'middle' | 'end';
}

interface TerritoryMeta {
  title: string;
  subtitle: string;
  baseMap: 'india' | 'bay-of-bengal' | 'italy' | 'middle-east' | 'hijaz' | 'palnadu';
  territoryPath?: string;
  secondaryPath?: string;
  kingdoms?: KingdomZone[];
  expeditionArrows?: string[];
  battleArrows?: BattleArrow[];
  battleFlashpoints?: BattleFlashpoint[];
  pins: MapPin[];
  legendLabel?: string;
  secondaryLegend?: string;
}

const ARROW_COLORS: Record<ArrowTone, string> = {
  red: '#F87171',
  gold: '#FBBF24',
  green: '#34D399',
  purple: '#C084FC',
  sky: '#38BDF8',
};

// Accurate Peninsular & Central India outline (viewBox 440 x 330)
const INDIA_LAND_PATH =
  'M 42 0 L 440 0 L 440 126 L 392 146 L 368 128 L 346 116 L 316 112 L 298 118 L 280 132 L 258 152 L 236 172 L 222 184 L 208 206 L 208 232 L 202 258 L 194 282 L 178 296 L 166 284 L 158 256 L 150 226 L 140 190 L 134 152 L 132 118 L 122 104 L 116 116 L 94 114 L 84 98 L 96 86 L 78 78 L 88 64 L 68 44 L 42 22 Z';

const SRI_LANKA_PATH =
  'M 204 288 C 213 288 222 298 220 310 C 217 320 207 322 201 314 C 197 306 198 292 204 288 Z';

const TERRITORY_MAP_DATA: Record<TerritoryMapId, TerritoryMeta> = {
  'badami-chalukya-early': {
    title: 'మొదటి బాదామి చాళుక్య రాజ్యం',
    subtitle: 'క్రీ.శ. 543 – 609 · మొదటి పులకేశి నుండి మంగళేశుడి వరకు',
    baseMap: 'india',
    territoryPath:
      'M 134 134 C 156 128 184 138 196 164 C 202 186 192 210 172 220 C 156 226 144 214 140 192 C 135 168 131 148 134 134 Z',
    pins: [
      { x: 158, y: 184, label: 'వాతాపి (బాదామి)', isCapital: true, dx: 8, dy: -6, anchor: 'start' },
      { x: 141, y: 188, label: 'కొంకణం', dx: -8, dy: 4, anchor: 'end' },
      { x: 155, y: 204, label: 'బనవాసి', dx: 8, dy: 8, anchor: 'start' },
      { x: 162, y: 146, label: 'మాహిష్మతి వైపు', dx: 8, dy: -4, anchor: 'start' },
    ],
    legendLabel: 'తొలి బాదామి చాళుక్య పాలన',
  },
  'badami-chalukya-peak': {
    title: 'బాదామి చాళుక్య మహా సామ్రాజ్యం',
    subtitle: 'క్రీ.శ. 609 – 753 · ఇమ్మడి పులకేశి & విక్రమాదిత్యుల విస్తరణ',
    baseMap: 'india',
    territoryPath:
      'M 132 110 C 166 102 214 106 242 134 C 254 150 242 174 224 190 C 210 202 202 220 186 228 C 164 236 146 220 138 192 C 132 162 128 132 132 110 Z',
    secondaryPath:
      'M 206 164 C 222 158 242 162 246 176 C 240 190 222 200 208 196 C 198 186 198 172 206 164 Z',
    expeditionArrows: [
      'M 162 180 Q 178 138 188 106',
      'M 164 186 Q 190 212 200 232',
    ],
    pins: [
      { x: 158, y: 184, label: 'వాతాపి (బాదామి)', isCapital: true, dx: -8, dy: -6, anchor: 'end' },
      { x: 166, y: 181, label: 'పట్టడకల్ · ఐహోళె', dx: 8, dy: -10, anchor: 'start' },
      { x: 188, y: 104, label: 'నర్మదా పొలిమేర', dx: 8, dy: -4, anchor: 'start' },
      { x: 222, y: 178, label: 'వేంగి', dx: 8, dy: 4, anchor: 'start' },
      { x: 202, y: 234, label: 'కంచి', dx: 8, dy: 5, anchor: 'start' },
    ],
    legendLabel: 'బాదామి చాళుక్య సామ్రాజ్యం',
    secondaryLegend: 'వేంగి లేట & దండయాత్రలు',
  },
  'eastern-chalukya-vengi': {
    title: 'వేంగి తూర్పు చాళుక్య రాజ్యం',
    subtitle: 'క్రీ.శ. 624 – 1070 · గోదావరి–కృష్ణా ఒడ్డు తెలుగు నేల',
    baseMap: 'india',
    territoryPath:
      'M 212 152 C 232 140 258 140 264 156 C 254 176 234 196 212 214 C 200 214 196 198 200 180 C 202 166 205 158 212 152 Z',
    pins: [
      { x: 222, y: 178, label: 'వేంగి', isCapital: true, dx: -8, dy: -4, anchor: 'end' },
      { x: 232, y: 171, label: 'రాజమండ్రి', isCapital: true, dx: 8, dy: -6, anchor: 'start' },
      { x: 236, y: 180, label: 'ద్రాక్షారామం', dx: 8, dy: 8, anchor: 'start' },
      { x: 208, y: 202, label: 'అద్దంకి · నెల్లూరు', dx: 8, dy: 8, anchor: 'start' },
    ],
    legendLabel: 'వేంగి తూర్పు చాళుక్య పాలన',
  },
  'western-chalukya-kalyani': {
    title: 'కళ్యాణి పడమటి చాళుక్య సామ్రాజ్యం',
    subtitle: 'క్రీ.శ. 973 – 1189 · తైలపుడు II నుండి ఆరో విక్రమాదిత్యుడు',
    baseMap: 'india',
    territoryPath:
      'M 134 128 C 166 122 206 130 222 156 C 228 180 212 206 188 222 C 166 230 148 218 140 194 C 132 168 130 144 134 128 Z',
    pins: [
      { x: 174, y: 162, label: 'కళ్యాణి (బసవకళ్యాణ్)', isCapital: true, dx: 9, dy: -6, anchor: 'start' },
      { x: 176, y: 170, label: 'మాన్యఖేట', dx: 9, dy: 7, anchor: 'start' },
      { x: 158, y: 196, label: 'లక్కుండి · ఇటగి', dx: -8, dy: 6, anchor: 'end' },
      { x: 204, y: 164, label: 'హనుమకొండ (సామంతులు)', dx: 8, dy: 12, anchor: 'start' },
    ],
    legendLabel: 'కళ్యాణి చాళుక్య పాలనా చోటు',
  },
  'kakatiya-empire': {
    title: 'కాకతీయ మహా సామ్రాజ్యం',
    subtitle: 'క్రీ.శ. 1163 – 1323 · గణపతిదేవుడు – రుద్రమదేవి – ప్రతాపరుద్రుడు',
    baseMap: 'india',
    territoryPath:
      'M 184 146 C 210 138 242 146 254 166 C 242 192 222 216 204 226 C 186 226 176 208 176 184 C 176 164 178 152 184 146 Z',
    pins: [
      { x: 204, y: 164, label: 'ఓరుగల్లు (వరంగల్)', isCapital: true, dx: 9, dy: -7, anchor: 'start' },
      { x: 212, y: 196, label: 'మోటుపల్లి రేవు', dx: 9, dy: 4, anchor: 'start' },
      { x: 206, y: 184, label: 'కొల్లూరు · పల్నాడు', dx: -9, dy: 4, anchor: 'end' },
      { x: 204, y: 216, label: 'నెల్లూరు', dx: 9, dy: 6, anchor: 'start' },
    ],
    legendLabel: 'కాకతీయ ఏకీకృత తెలుగు సామ్రాజ్యం',
  },
  'vijayanagara-empire': {
    title: 'విజయనగర సామ్రాజ్యం',
    subtitle: 'క్రీ.శ. 1336 – 1646 · మూడు సముద్రాల నడుమ దక్షిణ భారత సామ్రాజ్యం',
    baseMap: 'india',
    territoryPath:
      'M 142 186 C 172 178 214 178 228 196 C 220 226 208 262 194 286 C 180 296 166 286 158 258 C 150 230 142 206 142 186 Z',
    pins: [
      { x: 168, y: 198, label: 'హంపి (విజయనగరం)', isCapital: true, dx: -8, dy: -6, anchor: 'end' },
      { x: 180, y: 188, label: 'రాయచూరు అంతర్వేది', dx: 8, dy: -8, anchor: 'start' },
      { x: 210, y: 192, label: 'కొండవీడు', dx: 9, dy: 0, anchor: 'start' },
      { x: 188, y: 222, label: 'పెనుగొండ · చంద్రగిరి', dx: 9, dy: 6, anchor: 'start' },
      { x: 192, y: 274, label: 'మధురై', dx: 9, dy: 4, anchor: 'start' },
    ],
    legendLabel: 'విజయనగర సామ్రాజ్య విస్తీర్ణం',
  },
  'rashtrakuta-empire': {
    title: 'రాష్ట్రకూట సామ్రాజ్యం (అమోఘవర్షుడు - I)',
    subtitle: 'క్రీ.శ. 753 – 973 · నర్మద నుండి కావేరి వరకు దక్కన్ సామ్రాజ్యం',
    baseMap: 'india',
    territoryPath:
      'M 132 104 C 176 92 232 102 252 136 C 244 170 222 204 198 228 C 172 238 148 222 140 192 C 130 156 126 124 132 104 Z',
    pins: [
      { x: 174, y: 168, label: 'మాన్యఖేట (రాజధాని)', isCapital: true, dx: 9, dy: -6, anchor: 'start' },
      { x: 152, y: 132, label: 'ఎల్లోరా', dx: -8, dy: -4, anchor: 'end' },
      { x: 190, y: 102, label: 'నర్మదా ఒడ్డు', dx: 8, dy: -4, anchor: 'start' },
      { x: 222, y: 178, label: 'వేంగి పొలిమేర', dx: 9, dy: 6, anchor: 'start' },
    ],
    legendLabel: 'రాష్ట్రకూట సామ్రాజ్యం',
  },
  'rajendra-chola-empire': {
    title: 'రాజేంద్ర చోళుడి కడలి సామ్రాజ్యం',
    subtitle: 'క్రీ.శ. 1014 – 1044 · గంగా దిగ్విజయం & 1025 శ్రీవిజయ నావికా యాత్ర',
    baseMap: 'bay-of-bengal',
    territoryPath:
      'M 102 182 C 122 174 136 184 136 208 C 132 234 118 256 104 252 C 94 238 94 202 102 182 Z',
    secondaryPath:
      'M 304 186 C 324 192 346 226 364 252 C 378 274 398 290 384 302 C 362 298 334 272 316 242 C 304 220 296 198 304 186 Z',
    expeditionArrows: [
      'M 128 202 Q 158 156 194 98',
      'M 134 218 Q 222 210 310 218',
      'M 132 226 Q 228 254 342 276',
    ],
    pins: [
      { x: 120, y: 218, label: 'గంగైకొండ చోళపురం', isCapital: true, dx: -8, dy: -6, anchor: 'end' },
      { x: 134, y: 256, label: 'శ్రీలంక', dx: -8, dy: 12, anchor: 'end' },
      { x: 194, y: 96, label: 'గంగా దిగ్విజయం (1022)', dx: 8, dy: -4, anchor: 'start' },
      { x: 316, y: 216, label: 'కడారం (మలేషియా)', dx: 8, dy: -6, anchor: 'start' },
      { x: 348, y: 278, label: 'శ్రీవిజయ (సుమత్రా · 1025)', dx: -10, dy: 14, anchor: 'end' },
    ],
    legendLabel: 'చోళ మొదటి సామ్రాజ్యం & శ్రీలంక',
    secondaryLegend: '1025 నావికా ఆధిపత్యం (శ్రీవిజయ)',
  },
  'roman-republic': {
    title: 'మొదటి రోమన్ గణతంత్రం & లాటియం',
    subtitle: 'క్రీ.పూ. 509 – 300 · రోమ్, టైబర్ యేరు & ఇటలీ ద్వీపకల్పం',
    baseMap: 'italy',
    territoryPath:
      'M 164 134 C 194 128 228 148 242 178 C 234 202 204 208 176 190 C 158 174 152 148 164 134 Z',
    pins: [
      { x: 196, y: 164, label: 'రోమ్ (టైబర్ ఒడ్డు)', isCapital: true, dx: -10, dy: -6, anchor: 'end' },
      { x: 212, y: 172, label: 'లేక్ రెగిల్లస్', dx: 10, dy: -4, anchor: 'start' },
      { x: 186, y: 176, label: 'ఓస్టియా రేవు', dx: -10, dy: 10, anchor: 'end' },
      { x: 218, y: 192, label: 'లాటిన్ లీగ్ నగరాలు', dx: 10, dy: 8, anchor: 'start' },
    ],
    legendLabel: 'రోమన్ గణతంత్రం & లాటిన్ కూటమి',
  },
  'islamic-caliphate': {
    title: 'రాషిదూన్ & ఉమయ్యద్ ఖిలాఫత్ ప్రపంచ పటం',
    subtitle: 'క్రీ.శ. 632 – 750 · స్పెయిన్ (అల్-అందలూస్) నుండి అరేబియా, పర్షియా & సింధు వరకు',
    baseMap: 'middle-east',
    territoryPath:
      'M 157 157 L 196 159 L 216 158 L 224 130 L 239 119 L 269 108 L 287 126 L 307 124 L 342 124 L 351 152 L 340 188 L 313 183 L 286 167 L 276 171 L 291 192 L 313 188 L 328 207 L 303 237 L 263 260 L 250 240 L 231 196 L 218 168 L 214 177 L 210 199 L 192 199 L 170 174 Z',
    secondaryPath:
      'M 157 157 L 144 161 L 123 150 L 110 126 L 78 128 L 62 134 L 39 134 L 41 132 L 26 127 L 26 97 L 58 96 L 78 97 L 63 119 L 54 129 L 41 133 L 24 152 L 23 171 L 52 166 L 87 160 L 122 174 L 170 174 Z M 342 124 L 331 97 L 366 99 L 379 113 L 379 138 L 384 157 L 378 174 L 371 196 L 360 194 L 335 192 L 340 188 L 351 152 Z',
    expeditionArrows: [
      'M 152 158 Q 102 142 46 124',
      'M 318 134 Q 344 122 358 114',
      'M 326 166 Q 348 176 364 184',
    ],
    pins: [
      { x: 44, y: 122, label: 'స్పెయిన్ (అల్-అందలూస్ · 711)', dx: -24, dy: -26, anchor: 'start' },
      { x: 202, y: 166, label: 'కైరో (ఈజిప్ట్)', dx: -9, dy: 14, anchor: 'end' },
      { x: 220, y: 156, label: 'జెరూసలేం', dx: -8, dy: 4, anchor: 'end' },
      { x: 225, y: 146, label: 'డమాస్కస్', isCapital: true, dx: -8, dy: -9, anchor: 'end' },
      { x: 260, y: 154, label: 'కూఫా', isCapital: true, dx: 7, dy: -6, anchor: 'start' },
      { x: 239, y: 196, label: 'మదీనా', isCapital: true, dx: 8, dy: -2, anchor: 'start' },
      { x: 240, y: 213, label: 'మక్కా', isCapital: true, dx: 8, dy: 6, anchor: 'start' },
      { x: 360, y: 113, label: 'సమర్ఖండ్', dx: 0, dy: -9, anchor: 'middle' },
      { x: 366, y: 185, label: 'సింధు (711)', dx: 8, dy: 4, anchor: 'start' },
    ],
    legendLabel: 'రాషిదూన్ (632–661)',
    secondaryLegend: 'ఉమయ్యద్ విస్తరణ (661–750)',
  },

  // ─── MULTI-KINGDOM TERRITORIAL BATTLE & BORDER MAPS ──────────────────────

  'battle-vijayanagara-bahmani-gajapati': {
    title: 'విజయనగరం vs బహమనీ & గజపతులు',
    subtitle: 'క్రీ.శ. 1446 – 1518 · వాయువ్య సరిహద్దులో బహమనీ, ఈశాన్య తీరంలో ఒడిశా గజపతులు',
    baseMap: 'india',
    kingdoms: [
      {
        id: 'bahmani',
        name: 'బహమనీ సుల్తానేట్',
        path: 'M 134 126 L 214 126 L 218 176 L 178 176 L 142 178 L 134 152 Z',
        fill: '#EF4444',
        stroke: '#FCA5A5',
        labelX: 170,
        labelY: 146,
        labelColor: '#FEE2E2',
      },
      {
        id: 'gajapati',
        name: 'ఒడిశా గజపతులు',
        path: 'M 214 126 L 298 118 L 280 132 L 258 152 L 236 172 L 222 184 L 212 198 L 208 184 L 218 176 Z',
        fill: '#10B981',
        stroke: '#6EE7B7',
        labelX: 256,
        labelY: 144,
        labelColor: '#D1FAE5',
      },
      {
        id: 'vijayanagara',
        name: 'విజయనగరం',
        path: 'M 142 182 L 180 180 L 212 196 L 208 232 L 202 258 L 194 282 L 178 294 L 166 284 L 158 256 L 150 226 L 140 192 Z',
        fill: '#F59E0B',
        stroke: '#FDE68A',
        labelX: 176,
        labelY: 236,
        labelColor: '#FEF3C7',
      },
    ],
    battleArrows: [
      { d: 'M 174 154 Q 178 168 179 181', tone: 'red' },
      { d: 'M 262 138 Q 238 164 214 190', tone: 'green' },
      { d: 'M 176 206 Q 208 186 244 158', tone: 'gold', dashed: true },
    ],
    battleFlashpoints: [
      { x: 178, y: 185, label: 'రాయచూరు సరిహద్దు', dx: -8, dy: -7, anchor: 'end' },
      { x: 214, y: 194, label: 'కొండవీడు · ఉదయగిరి', dx: 9, dy: 2, anchor: 'start' },
    ],
    pins: [
      { x: 168, y: 202, label: 'హంపి', isCapital: true, dx: -8, dy: 5, anchor: 'end' },
      { x: 172, y: 156, label: 'గుల్బర్గా · బీదర్', isCapital: true, dx: -8, dy: -4, anchor: 'end' },
      { x: 274, y: 128, label: 'కటక్', isCapital: true, dx: 8, dy: -4, anchor: 'start' },
      { x: 244, y: 160, label: 'సింహాద్రి', dx: 8, dy: 4, anchor: 'start' },
    ],
  },

  'battle-raichur-1520': {
    title: '1520 రాయచూరు సంగ్రామం — కృష్ణా–తుంగభద్ర సరిహద్దు',
    subtitle: 'బీజాపూర్ ఆదిల్ షా vs శ్రీకృష్ణదేవరాయలు · సరిహద్దు కోటల పోరు',
    baseMap: 'india',
    kingdoms: [
      {
        id: 'bijapur',
        name: 'బీజాపూర్ ఆదిల్ షాహి',
        path: 'M 134 140 L 184 142 L 188 176 L 142 182 L 136 164 Z',
        fill: '#EF4444',
        stroke: '#FCA5A5',
        labelX: 158,
        labelY: 160,
        labelColor: '#FEE2E2',
      },
      {
        id: 'golconda',
        name: 'గోల్కొండ · బీదర్',
        path: 'M 184 142 L 228 148 L 222 182 L 188 176 Z',
        fill: '#8B5CF6',
        stroke: '#DDD6FE',
        labelX: 208,
        labelY: 162,
        labelColor: '#EDE9FE',
      },
      {
        id: 'vijayanagara',
        name: 'విజయనగరం (రాయలు)',
        path: 'M 142 186 L 186 184 L 220 186 L 208 214 L 208 238 L 202 262 L 194 282 L 178 294 L 166 284 L 158 256 L 150 226 L 140 194 Z',
        fill: '#F59E0B',
        stroke: '#FDE68A',
        labelX: 176,
        labelY: 238,
        labelColor: '#FEF3C7',
      },
    ],
    battleArrows: [
      { d: 'M 164 166 Q 172 174 178 182', tone: 'red' },
      { d: 'M 168 202 Q 176 194 181 186', tone: 'gold' },
      { d: 'M 178 182 Q 172 164 176 150', tone: 'gold', dashed: true },
    ],
    battleFlashpoints: [
      { x: 181, y: 184, label: 'రాయచూరు (1520)', dx: 9, dy: -5, anchor: 'start' },
    ],
    pins: [
      { x: 158, y: 168, label: 'బీజాపూర్', isCapital: true, dx: -8, dy: 2, anchor: 'end' },
      { x: 168, y: 202, label: 'హంపి (విజయనగరం)', isCapital: true, dx: -8, dy: 8, anchor: 'end' },
      { x: 176, y: 152, label: 'గుల్బర్గా', dx: 8, dy: -4, anchor: 'start' },
      { x: 140, y: 192, label: 'గోవా (పోర్చుగీసు)', dx: -8, dy: 4, anchor: 'end' },
    ],
  },

  'battle-talikota-1565': {
    title: '1565 తళ్లికోట (రాక్షసి–తంగడి) మహా యుద్ధం',
    subtitle: 'నలుగురు దక్కన్ సుల్తానుల ఉమ్మడి కూటమి vs విజయనగర సామ్రాజ్యం',
    baseMap: 'india',
    kingdoms: [
      {
        id: 'deccan-coalition',
        name: 'దక్కన్ సుల్తాన్ కూటమి (4)',
        path: 'M 134 124 L 228 134 L 234 174 L 182 178 L 140 180 L 134 152 Z',
        fill: '#EF4444',
        stroke: '#FCA5A5',
        labelX: 184,
        labelY: 144,
        labelColor: '#FEE2E2',
      },
      {
        id: 'vijayanagara',
        name: 'విజయనగరం (రామరాయలు)',
        path: 'M 140 184 L 184 182 L 222 186 L 208 214 L 208 238 L 202 262 L 194 282 L 178 294 L 166 284 L 158 256 L 150 226 L 140 194 Z',
        fill: '#F59E0B',
        stroke: '#FDE68A',
        labelX: 176,
        labelY: 242,
        labelColor: '#FEF3C7',
      },
    ],
    battleArrows: [
      { d: 'M 148 138 Q 160 158 172 176', tone: 'red' },
      { d: 'M 184 150 Q 178 164 175 176', tone: 'red' },
      { d: 'M 212 164 Q 194 172 178 178', tone: 'red' },
      { d: 'M 168 198 Q 171 190 174 182', tone: 'gold' },
      { d: 'M 174 182 Q 170 194 188 220', tone: 'gold', dashed: true },
    ],
    battleFlashpoints: [
      { x: 174, y: 179, label: 'రాక్షసి–తంగడి (1565)', dx: 9, dy: -4, anchor: 'start' },
    ],
    pins: [
      { x: 148, y: 138, label: 'అహ్మద్‌నగర్', dx: -8, dy: -2, anchor: 'end' },
      { x: 162, y: 164, label: 'బీజాపూర్', dx: -8, dy: 4, anchor: 'end' },
      { x: 186, y: 154, label: 'బీదర్', dx: 7, dy: -4, anchor: 'start' },
      { x: 214, y: 166, label: 'గోల్కొండ', dx: 8, dy: 4, anchor: 'start' },
      { x: 168, y: 198, label: 'హంపి', isCapital: true, dx: -8, dy: 4, anchor: 'end' },
      { x: 188, y: 222, label: 'పెనుగొండ (పునరుద్ధరణ)', dx: 8, dy: 4, anchor: 'start' },
    ],
  },

  'battle-toppuru-1616': {
    title: '1616 తోప్పూరు అంతర్యుద్ధం — దక్షిణ భారత కూటములు',
    subtitle: 'యాచమ–తంజావూరు కూటమి vs జగ్గరాయ–మధురై–జింజీ కూటమి',
    baseMap: 'india',
    kingdoms: [
      {
        id: 'loyalist-chandragiri',
        name: 'యాచమ & తంజావూరు పక్షం',
        path: 'M 184 212 L 210 212 L 208 236 L 194 236 L 182 224 Z M 192 248 L 206 248 L 202 266 L 190 264 Z',
        fill: '#F59E0B',
        stroke: '#FDE68A',
        labelX: 224,
        labelY: 224,
        labelColor: '#FEF3C7',
      },
      {
        id: 'rebel-madurai-gingee',
        name: 'జగ్గరాయ · మధురై · జింజీ',
        path: 'M 192 234 L 208 234 L 206 248 L 190 248 Z M 168 258 L 198 264 L 192 288 L 178 294 L 166 282 Z',
        fill: '#EF4444',
        stroke: '#FCA5A5',
        labelX: 168,
        labelY: 280,
        labelColor: '#FEE2E2',
      },
      {
        id: 'mysore',
        name: 'మైసూరు (తటస్థం)',
        path: 'M 154 224 L 182 224 L 186 254 L 160 256 Z',
        fill: '#38BDF8',
        stroke: '#BAE6FD',
        labelX: 168,
        labelY: 242,
        labelColor: '#E0F2FE',
        fillOpacity: 0.34,
      },
    ],
    battleArrows: [
      { d: 'M 198 224 Q 194 238 193 252', tone: 'gold' },
      { d: 'M 202 256 L 196 255', tone: 'gold' },
      { d: 'M 186 274 Q 190 266 192 258', tone: 'red' },
      { d: 'M 202 240 L 196 251', tone: 'red' },
    ],
    battleFlashpoints: [
      { x: 193, y: 255, label: 'తోప్పూరు (1616)', dx: 10, dy: -2, anchor: 'start' },
    ],
    pins: [
      { x: 198, y: 222, label: 'చంద్రగిరి · వేలూరు', isCapital: true, dx: 9, dy: -6, anchor: 'start' },
      { x: 204, y: 240, label: 'జింజీ', dx: 9, dy: 0, anchor: 'start' },
      { x: 202, y: 262, label: 'తంజావూరు', isCapital: true, dx: 9, dy: 6, anchor: 'start' },
      { x: 184, y: 278, label: 'మధురై', isCapital: true, dx: -9, dy: 4, anchor: 'end' },
    ],
  },

  'battle-madurai-vijayanagara': {
    title: 'విజయనగర దక్షిణ దిగ్విజయం — మధురై విముక్తి',
    subtitle: 'కుమార కంపణుడు (1371) & తుళువ నరసనాయకుడి దక్షిణ దండయాత్ర',
    baseMap: 'india',
    kingdoms: [
      {
        id: 'vijayanagara-north',
        name: 'విజయనగరం (హంపి)',
        path: 'M 142 186 L 210 188 L 208 232 L 154 234 L 142 204 Z',
        fill: '#F59E0B',
        stroke: '#FDE68A',
        labelX: 176,
        labelY: 212,
        labelColor: '#FEF3C7',
      },
      {
        id: 'madurai-sultanate',
        name: 'మధురై సుల్తానేట్ / దక్షిణం',
        path: 'M 156 236 L 206 236 L 200 264 L 192 286 L 178 294 L 166 284 L 158 256 Z',
        fill: '#EF4444',
        stroke: '#FCA5A5',
        labelX: 180,
        labelY: 266,
        labelColor: '#FEE2E2',
      },
    ],
    battleArrows: [
      { d: 'M 168 200 Q 196 220 202 234', tone: 'gold' },
      { d: 'M 200 236 Q 194 256 186 274', tone: 'gold' },
    ],
    battleFlashpoints: [
      { x: 186, y: 276, label: 'మధురై విజయం (1371)', dx: -9, dy: 4, anchor: 'end' },
    ],
    pins: [
      { x: 168, y: 198, label: 'హంపి', isCapital: true, dx: -8, dy: -4, anchor: 'end' },
      { x: 204, y: 234, label: 'కంచి · శ్రీరంగం', dx: 9, dy: 2, anchor: 'start' },
      { x: 194, y: 282, label: 'రామేశ్వరం', dx: 9, dy: 4, anchor: 'start' },
    ],
  },

  'battle-pulakeshin-narmada-pallava': {
    title: 'చాళుక్యులు vs హర్షవర్ధనుడు & కంచి పల్లవులు',
    subtitle: 'క్రీ.శ. 618 – 744 · ఉత్తర నర్మద సరిహద్దు & దక్షిణ పల్లవ సరిహద్దు పోరు',
    baseMap: 'india',
    kingdoms: [
      {
        id: 'harsha',
        name: 'హర్షవర్ధనుడు (కన్నౌజ్)',
        path: 'M 88 58 L 284 54 L 286 102 L 132 112 L 122 100 L 94 98 Z',
        fill: '#8B5CF6',
        stroke: '#DDD6FE',
        labelX: 188,
        labelY: 82,
        labelColor: '#EDE9FE',
      },
      {
        id: 'badami-chalukya',
        name: 'బాదామి చాళుక్యులు',
        path: 'M 132 114 L 216 112 L 214 192 L 188 220 L 154 222 L 140 192 L 134 152 Z',
        fill: '#F59E0B',
        stroke: '#FDE68A',
        labelX: 172,
        labelY: 164,
        labelColor: '#FEF3C7',
      },
      {
        id: 'vengi',
        name: 'వేంగి (తూర్పు చాళుక్య)',
        path: 'M 216 148 L 254 152 L 236 176 L 214 206 L 204 196 L 212 162 Z',
        fill: '#10B981',
        stroke: '#6EE7B7',
        labelX: 230,
        labelY: 174,
        labelColor: '#D1FAE5',
      },
      {
        id: 'pallava',
        name: 'కంచి పల్లవులు',
        path: 'M 176 222 L 212 210 L 208 238 L 202 260 L 182 260 L 172 240 Z',
        fill: '#EF4444',
        stroke: '#FCA5A5',
        labelX: 194,
        labelY: 246,
        labelColor: '#FEE2E2',
      },
    ],
    battleArrows: [
      { d: 'M 190 88 L 188 104', tone: 'purple' },
      { d: 'M 164 176 Q 176 138 186 112', tone: 'gold' },
      { d: 'M 166 188 Q 186 212 198 228', tone: 'gold' },
      { d: 'M 200 230 Q 178 214 162 190', tone: 'red', dashed: true },
    ],
    battleFlashpoints: [
      { x: 188, y: 108, label: 'నర్మదా యుద్ధం (618)', dx: 9, dy: 2, anchor: 'start' },
      { x: 198, y: 232, label: 'కంచి · వాతాపి వైరం', dx: 9, dy: 4, anchor: 'start' },
    ],
    pins: [
      { x: 158, y: 184, label: 'వాతాపి (బాదామి)', isCapital: true, dx: -8, dy: 4, anchor: 'end' },
      { x: 224, y: 180, label: 'వేంగి', dx: 9, dy: 4, anchor: 'start' },
    ],
  },

  'battle-rashtrakuta-chola-kalyani': {
    title: 'రాష్ట్రకూట · కళ్యాణి · వేంగి · చోళ సరిహద్దు పోరు',
    subtitle: 'క్రీ.శ. 753 – 1150 · తుంగభద్ర & వేంగి పీఠం కోసం 400 ఏళ్ళ ఆధిపత్య పోటీ',
    baseMap: 'india',
    kingdoms: [
      {
        id: 'deccan-kalyani',
        name: 'రాష్ట్రకూట / కళ్యాణి దక్కన్',
        path: 'M 134 118 L 218 122 L 214 178 L 194 206 L 154 214 L 140 190 L 134 152 Z',
        fill: '#F59E0B',
        stroke: '#FDE68A',
        labelX: 168,
        labelY: 156,
        labelColor: '#FEF3C7',
      },
      {
        id: 'vengi-buffer',
        name: 'వేంగి తూర్పు చాళుక్య',
        path: 'M 216 146 L 258 150 L 236 174 L 214 204 L 204 192 L 212 162 Z',
        fill: '#8B5CF6',
        stroke: '#DDD6FE',
        labelX: 230,
        labelY: 174,
        labelColor: '#EDE9FE',
      },
      {
        id: 'chola-empire',
        name: 'తంజావూరు చోళులు',
        path: 'M 156 218 L 208 208 L 208 236 L 202 260 L 194 282 L 178 294 L 166 284 L 158 256 Z',
        fill: '#10B981',
        stroke: '#6EE7B7',
        labelX: 182,
        labelY: 258,
        labelColor: '#D1FAE5',
      },
    ],
    battleArrows: [
      { d: 'M 176 172 Q 194 202 200 224', tone: 'gold' },
      { d: 'M 196 248 Q 204 218 218 188', tone: 'green' },
      { d: 'M 184 226 Q 178 208 176 194', tone: 'green', dashed: true },
    ],
    battleFlashpoints: [
      { x: 176, y: 194, label: 'కొప్పం · తుంగభద్ర పోరు', dx: -8, dy: 3, anchor: 'end' },
      { x: 202, y: 228, label: 'తక్కోలం (949)', dx: 9, dy: 4, anchor: 'start' },
    ],
    pins: [
      { x: 174, y: 164, label: 'మాన్యఖేట · కళ్యాణి', isCapital: true, dx: -8, dy: -6, anchor: 'end' },
      { x: 224, y: 178, label: 'వేంగి (మధ్యలో)', isCapital: true, dx: 9, dy: 2, anchor: 'start' },
      { x: 198, y: 256, label: 'తంజావూరు', isCapital: true, dx: 9, dy: 4, anchor: 'start' },
    ],
  },

  'battle-kakatiya-yadavas-delhi': {
    title: 'కాకతీయులు vs దేవగిరి యాదవులు & ఢిల్లీ సుల్తానేట్',
    subtitle: 'క్రీ.శ. 1262 – 1323 · రుద్రమదేవి యాదవ విజయం & 1323 ఓరుగల్లు ముట్టడి',
    baseMap: 'india',
    kingdoms: [
      {
        id: 'delhi-sultanate',
        name: 'ఢిల్లీ సుల్తానేట్',
        path: 'M 86 44 L 300 44 L 296 106 L 132 114 L 94 102 Z',
        fill: '#EF4444',
        stroke: '#FCA5A5',
        labelX: 196,
        labelY: 78,
        labelColor: '#FEE2E2',
      },
      {
        id: 'yadavas',
        name: 'దేవగిరి యాదవులు',
        path: 'M 134 118 L 194 120 L 190 162 L 176 184 L 140 184 L 134 152 Z',
        fill: '#8B5CF6',
        stroke: '#DDD6FE',
        labelX: 162,
        labelY: 150,
        labelColor: '#EDE9FE',
      },
      {
        id: 'kakatiya',
        name: 'కాకతీయులు (ఓరుగల్లు)',
        path: 'M 192 142 L 246 154 L 234 176 L 214 206 L 194 216 L 178 192 L 186 156 Z',
        fill: '#F59E0B',
        stroke: '#FDE68A',
        labelX: 208,
        labelY: 184,
        labelColor: '#FEF3C7',
      },
      {
        id: 'hoysala-pandya',
        name: 'హొయసల · పాండ్య',
        path: 'M 148 202 L 198 214 L 204 252 L 194 282 L 178 294 L 166 284 L 154 242 Z',
        fill: '#10B981',
        stroke: '#6EE7B7',
        labelX: 176,
        labelY: 254,
        labelColor: '#D1FAE5',
        fillOpacity: 0.36,
      },
    ],
    battleArrows: [
      { d: 'M 162 142 Q 182 152 198 162', tone: 'purple' },
      { d: 'M 200 166 Q 180 156 164 146', tone: 'gold', dashed: true },
      { d: 'M 198 92 Q 204 126 204 156', tone: 'red' },
    ],
    battleFlashpoints: [
      { x: 204, y: 164, label: 'ఓరుగల్లు పోరు (1268 / 1323)', dx: 10, dy: -4, anchor: 'start' },
    ],
    pins: [
      { x: 158, y: 138, label: 'దేవగిరి', isCapital: true, dx: -8, dy: -2, anchor: 'end' },
      { x: 172, y: 232, label: 'ద్వారసముద్రం', dx: -8, dy: 4, anchor: 'end' },
      { x: 212, y: 196, label: 'మోటుపల్లి', dx: 9, dy: 6, anchor: 'start' },
    ],
  },

  'battle-musunuri-telugu-liberation': {
    title: '1336 తెలుగు విముక్తి — తుగ్లక్ vs కొత్త దక్షిణ రాజ్యాలు',
    subtitle: 'ముసునూరి (ఓరుగల్లు) · రెడ్డి (కొండవీడు) · రేచర్ల · విజయనగరం (హంపి)',
    baseMap: 'india',
    kingdoms: [
      {
        id: 'tughlaq-north',
        name: 'తుగ్లక్ / బహమనీ ఉత్తరం',
        path: 'M 134 116 L 222 118 L 210 154 L 168 172 L 136 168 Z',
        fill: '#EF4444',
        stroke: '#FCA5A5',
        labelX: 172,
        labelY: 140,
        labelColor: '#FEE2E2',
      },
      {
        id: 'musunuri-recharla',
        name: 'ముసునూరి · రేచర్ల (తెలంగాణ)',
        path: 'M 178 154 L 224 152 L 224 182 L 182 184 Z',
        fill: '#F59E0B',
        stroke: '#FDE68A',
        labelX: 202,
        labelY: 168,
        labelColor: '#FEF3C7',
      },
      {
        id: 'reddy-kingdom',
        name: 'రెడ్డి రాజ్యం (కొండవీడు)',
        path: 'M 212 178 L 236 172 L 222 192 L 208 210 L 198 202 Z',
        fill: '#10B981',
        stroke: '#6EE7B7',
        labelX: 224,
        labelY: 194,
        labelColor: '#D1FAE5',
      },
      {
        id: 'early-vijayanagara',
        name: 'తొలి విజయనగరం (హంపి)',
        path: 'M 142 186 L 196 186 L 204 226 L 184 252 L 154 242 L 142 204 Z',
        fill: '#38BDF8',
        stroke: '#BAE6FD',
        labelX: 172,
        labelY: 222,
        labelColor: '#E0F2FE',
      },
    ],
    battleArrows: [
      { d: 'M 224 170 Q 214 166 206 164', tone: 'gold' },
      { d: 'M 174 222 Q 170 208 168 196', tone: 'sky' },
      { d: 'M 172 154 Q 186 164 196 170', tone: 'red', dashed: true },
    ],
    battleFlashpoints: [
      { x: 204, y: 164, label: 'ఓరుగల్లు విముక్తి (1336)', dx: 9, dy: -6, anchor: 'start' },
    ],
    pins: [
      { x: 226, y: 170, label: 'రేఖపల్లి', dx: 9, dy: 4, anchor: 'start' },
      { x: 212, y: 192, label: 'కొండవీడు', isCapital: true, dx: 9, dy: 4, anchor: 'start' },
      { x: 168, y: 198, label: 'హంపి (1336)', isCapital: true, dx: -8, dy: 2, anchor: 'end' },
    ],
  },

  'battle-palnati-1182': {
    title: '1182 పల్నాటి మహా యుద్ధం — సరిహద్దు & రణరంగం',
    subtitle: 'మాచర్ల (బ్రహ్మనాయుడు) vs గురజాల (నాగమ్మ) · ఉత్తరాన కాకతీయ సరిహద్దు',
    baseMap: 'palnadu',
    kingdoms: [
      {
        id: 'kakatiya-north',
        name: 'కాకతీయులు (ఉత్తరం)',
        path: 'M 26 42 L 414 42 L 414 114 Q 300 132 210 112 Q 110 92 26 118 Z',
        fill: '#8B5CF6',
        stroke: '#DDD6FE',
        labelX: 218,
        labelY: 78,
        labelColor: '#EDE9FE',
        fillOpacity: 0.34,
      },
      {
        id: 'macherla',
        name: 'మాచర్ల (బ్రహ్మనాయుడు)',
        path: 'M 36 132 Q 116 112 198 128 L 210 264 L 54 264 Z',
        fill: '#F59E0B',
        stroke: '#FDE68A',
        labelX: 118,
        labelY: 186,
        labelColor: '#FEF3C7',
      },
      {
        id: 'gurazala',
        name: 'గురజాల (నలగామ · నాగమ్మ)',
        path: 'M 218 128 Q 312 136 394 128 L 386 264 L 228 264 Z',
        fill: '#EF4444',
        stroke: '#FCA5A5',
        labelX: 312,
        labelY: 186,
        labelColor: '#FEE2E2',
      },
    ],
    battleArrows: [
      { d: 'M 134 202 Q 174 214 208 214', tone: 'gold' },
      { d: 'M 304 196 Q 264 212 230 214', tone: 'red' },
      { d: 'M 232 94 Q 258 134 274 166', tone: 'purple', dashed: true },
    ],
    battleFlashpoints: [
      { x: 218, y: 214, label: 'కారంపూడి (నాగులేరు · 1182)', dx: 0, dy: 22, anchor: 'middle' },
    ],
    pins: [
      { x: 112, y: 202, label: 'మాచర్ల', isCapital: true, dx: 0, dy: 16, anchor: 'middle' },
      { x: 320, y: 196, label: 'గురజాల', isCapital: true, dx: 0, dy: 16, anchor: 'middle' },
      { x: 218, y: 60, label: 'ఓరుగల్లు వైపు', dx: 8, dy: 0, anchor: 'start' },
      { x: 356, y: 244, label: 'వెలనాటి చోళులు', dx: -8, dy: 0, anchor: 'end' },
    ],
  },

  'battle-arabia-badr-uhud-khandaq': {
    title: 'మదీనా vs మక్కా ఖురైష్ — బద్ర్ · ఉహుద్ · ఖందక్',
    subtitle: 'క్రీ.శ. 624 – 627 · హిజాజ్ సరిహద్దు & వాణిజ్య మార్గంలో 3 మహా సంగ్రామాలు',
    baseMap: 'hijaz',
    kingdoms: [
      {
        id: 'medina-state',
        name: 'మదీనా పౌర రాజ్యం',
        path: 'M 152 68 C 194 58 264 62 282 96 C 282 128 242 146 184 142 C 154 134 140 94 152 68 Z',
        fill: '#10B981',
        stroke: '#6EE7B7',
        labelX: 216,
        labelY: 108,
        labelColor: '#D1FAE5',
      },
      {
        id: 'mecca-quraysh',
        name: 'మక్కా ఖురైష్ కూటమి',
        path: 'M 192 204 C 244 198 308 206 322 240 C 318 272 264 282 214 274 C 186 264 176 226 192 204 Z',
        fill: '#EF4444',
        stroke: '#FCA5A5',
        labelX: 254,
        labelY: 244,
        labelColor: '#FEE2E2',
      },
      {
        id: 'najd-allies',
        name: 'నజ్ద్ / గతాఫాన్ తెగలు',
        path: 'M 304 114 C 350 112 396 130 402 164 C 396 194 352 206 312 192 C 296 172 294 134 304 114 Z',
        fill: '#8B5CF6',
        stroke: '#DDD6FE',
        labelX: 350,
        labelY: 158,
        labelColor: '#EDE9FE',
        fillOpacity: 0.34,
      },
    ],
    battleArrows: [
      { d: 'M 232 214 Q 200 184 174 158', tone: 'red' },
      { d: 'M 250 206 Q 248 160 228 122', tone: 'red' },
      { d: 'M 314 146 Q 278 128 238 112', tone: 'purple', dashed: true },
      { d: 'M 206 116 Q 186 134 172 150', tone: 'green' },
    ],
    battleFlashpoints: [
      { x: 168, y: 154, label: 'బద్ర్ లోయ (624)', dx: -10, dy: 4, anchor: 'end' },
      { x: 222, y: 92, label: 'ఉహుద్ (625) · ఖందక్ (627)', dx: 10, dy: -6, anchor: 'start' },
    ],
    pins: [
      { x: 214, y: 114, label: 'మదీనా', isCapital: true, dx: 10, dy: 6, anchor: 'start' },
      { x: 248, y: 238, label: 'మక్కా', isCapital: true, dx: 10, dy: 4, anchor: 'start' },
      { x: 156, y: 58, label: 'సిరియా వాణిజ్య దారి', dx: -8, dy: 0, anchor: 'end' },
    ],
  },

  'battle-rome-lake-regillus': {
    title: 'రోమన్ గణతంత్రం vs ఎట్రుస్కాన్లు & లాటిన్ లీగ్',
    subtitle: 'క్రీ.పూ. 509 – 496 · ఉత్తర సరిహద్దులో ఎట్రుస్కాన్లు, దక్షిణాన లాటిన్ కూటమి',
    baseMap: 'italy',
    kingdoms: [
      {
        id: 'etruscans',
        name: 'ఎట్రుస్కాన్లు (లార్స్ పోర్సెనా)',
        path: 'M 142 104 L 222 108 L 226 150 L 176 154 L 154 134 Z',
        fill: '#EF4444',
        stroke: '#FCA5A5',
        labelX: 184,
        labelY: 128,
        labelColor: '#FEE2E2',
      },
      {
        id: 'rome-republic',
        name: 'రోమ్ గణతంత్రం',
        path: 'M 176 154 L 214 154 L 216 178 L 182 180 Z',
        fill: '#F59E0B',
        stroke: '#FDE68A',
        labelX: 196,
        labelY: 168,
        labelColor: '#FEF3C7',
      },
      {
        id: 'latin-league',
        name: 'లాటిన్ లీగ్ (30 నగరాలు)',
        path: 'M 192 180 L 246 172 L 266 206 L 236 220 L 200 202 Z',
        fill: '#10B981',
        stroke: '#6EE7B7',
        labelX: 232,
        labelY: 202,
        labelColor: '#D1FAE5',
      },
    ],
    battleArrows: [
      { d: 'M 184 138 L 191 154', tone: 'red' },
      { d: 'M 226 192 Q 218 184 212 178', tone: 'green' },
      { d: 'M 198 168 L 209 175', tone: 'gold' },
    ],
    battleFlashpoints: [
      { x: 192, y: 158, label: 'టైబర్ వంతెన (508 BCE)', dx: -10, dy: -4, anchor: 'end' },
      { x: 212, y: 177, label: 'లేక్ రెగిల్లస్ (496 BCE)', dx: 10, dy: -2, anchor: 'start' },
    ],
    pins: [
      { x: 194, y: 168, label: 'రోమ్', isCapital: true, dx: -10, dy: 6, anchor: 'end' },
    ],
  },
};

function BattleStarburst({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle cx="0" cy="0" r="8.5" fill="#EF4444" fillOpacity="0.28" />
      <polygon
        points="0,-6.5 1.8,-2.2 6.2,-2.2 2.8,0.8 4.2,5.4 0,2.6 -4.2,5.4 -2.8,0.8 -6.2,-2.2 -1.8,-2.2"
        fill="#FDE047"
        stroke="#991B1B"
        strokeWidth="1.2"
      />
    </g>
  );
}

export function TerritoryMap({ mapId }: { mapId: TerritoryMapId }) {
  const { t } = useScript();
  const data = TERRITORY_MAP_DATA[mapId];
  const isMultiKingdom = Boolean(data.kingdoms && data.kingdoms.length > 0);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0B162C]">
      <svg
        viewBox="0 0 440 330"
        className="h-full w-full"
        role="img"
        aria-label={t(data.title)}
      >
        <defs>
          <linearGradient id={`ocean-${mapId}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0C1E3A" />
            <stop offset="100%" stopColor="#071124" />
          </linearGradient>
          <linearGradient id={`realm-${mapId}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#D97706" stopOpacity="0.34" />
          </linearGradient>
          <pattern id={`grid-${mapId}`} width="32" height="32" patternUnits="userSpaceOnUse">
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke="#38BDF8"
              strokeOpacity="0.08"
              strokeWidth="0.7"
            />
          </pattern>

          {/* Crisp arrowheads per attacking kingdom hue */}
          {(Object.entries(ARROW_COLORS) as Array<[ArrowTone, string]>).map(([tone, color]) => (
            <marker
              key={tone}
              id={`arrow-${mapId}-${tone}`}
              viewBox="0 0 10 10"
              refX="7.5"
              refY="5"
              markerWidth="5.5"
              markerHeight="5.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={color} stroke="#071124" strokeWidth="0.6" />
            </marker>
          ))}
        </defs>

        {/* Deep Ocean Background + Subtle Cartographic Lat/Lon Grid */}
        <rect width="440" height="330" fill={`url(#ocean-${mapId})`} />
        <rect width="440" height="330" fill={`url(#grid-${mapId})`} />

        {/* Base Geography Layer */}
        {data.baseMap === 'india' && (
          <g>
            {/* Indian Subcontinent Landmass */}
            <path
              d={INDIA_LAND_PATH}
              fill="#1E293B"
              stroke="#475569"
              strokeWidth="1.4"
            />
            {/* Sri Lanka */}
            <path
              d={SRI_LANKA_PATH}
              fill="#1E293B"
              stroke="#475569"
              strokeWidth="1.2"
            />
            {/* Major Indian Rivers */}
            <g fill="none" stroke="#38BDF8" strokeOpacity="0.58" strokeWidth="1.4" strokeLinecap="round">
              {/* Narmada */}
              <path d="M 244 102 Q 186 106 132 114" />
              {/* Godavari */}
              <path d="M 146 138 Q 186 148 234 174" />
              {/* Krishna */}
              <path d="M 142 162 Q 178 176 220 186" />
              {/* Tungabhadra */}
              <path d="M 150 206 Q 170 198 188 184" />
              {/* Kaveri */}
              <path d="M 156 238 Q 180 250 204 260" />
            </g>
            {/* Sea Labels */}
            <text
              x="44"
              y="224"
              fill="#7DD3FC"
              fillOpacity="0.5"
              fontSize="8.5"
              fontWeight="600"
              letterSpacing="0.5"
            >
              {t('అరేబియా కడలి')}
            </text>
            <text
              x="294"
              y="236"
              fill="#7DD3FC"
              fillOpacity="0.5"
              fontSize="8.5"
              fontWeight="600"
              letterSpacing="0.5"
            >
              {t('బంగాళాఖాతం')}
            </text>
            {!isMultiKingdom && (
              <>
                <text x="248" y="102" fill="#7DD3FC" fillOpacity="0.7" fontSize="7.5">
                  {t('నర్మద')}
                </text>
                <text x="238" y="168" fill="#7DD3FC" fillOpacity="0.7" fontSize="7.5">
                  {t('గోదావరి')}
                </text>
              </>
            )}
          </g>
        )}

        {data.baseMap === 'palnadu' && (
          <g>
            {/* Zoomed Regional Palnadu / Krishna-Naguleru Valley Terrain */}
            <rect x="0" y="0" width="440" height="330" fill="#172033" />
            <rect x="0" y="0" width="440" height="330" fill={`url(#grid-${mapId})`} />
            {/* Nallamala / Palnadu Hills shading */}
            <path d="M 0 256 Q 90 238 180 264 T 440 254 L 440 330 L 0 330 Z" fill="#1E293B" />
            {/* Krishna River (Northern Border separating Kakatiyas) */}
            <path
              d="M 0 118 Q 112 92 214 114 T 440 112"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="4.5"
              strokeOpacity="0.72"
              strokeLinecap="round"
            />
            <text x="342" y="106" fill="#7DD3FC" fontSize="8.5" fontWeight="700">
              {t('కృష్ణా యేరు')}
            </text>
            {/* Naguleru Stream (Center border between Macherla & Gurazala) */}
            <path
              d="M 218 118 Q 214 176 218 268"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2.4"
              strokeOpacity="0.7"
              strokeDasharray="4 2"
            />
            <text x="223" y="156" fill="#7DD3FC" fontSize="7.5" fontWeight="600">
              {t('నాగులేరు')}
            </text>
          </g>
        )}

        {data.baseMap === 'hijaz' && (
          <g>
            {/* Western Arabia / Hijaz Peninsula */}
            <path
              d="M 102 0 L 440 0 L 440 330 L 210 330 L 184 268 L 154 202 L 128 142 L 106 82 Z"
              fill="#1E293B"
              stroke="#475569"
              strokeWidth="1.4"
            />
            {/* Syria Caravan Trade Route along the Hijaz coast */}
            <path
              d="M 152 46 Q 166 116 172 154 Q 204 198 248 238"
              fill="none"
              stroke="#FDE68A"
              strokeOpacity="0.35"
              strokeWidth="1.6"
              strokeDasharray="4 4"
            />
            <text x="30" y="184" fill="#7DD3FC" fillOpacity="0.58" fontSize="9" fontWeight="600">
              {t('ఎర్ర సముద్రం')}
            </text>
            <text x="330" y="88" fill="#94A3B8" fillOpacity="0.65" fontSize="8">
              {t('అరేబియా ఎడారి')}
            </text>
          </g>
        )}

        {data.baseMap === 'bay-of-bengal' && (
          <g>
            {/* East & South India */}
            <path
              d="M 0 0 L 240 0 L 236 74 L 210 92 L 190 106 L 166 132 L 146 164 L 136 196 L 128 232 L 112 252 L 96 244 L 84 206 L 72 152 L 58 96 L 0 42 Z"
              fill="#1E293B"
              stroke="#475569"
              strokeWidth="1.3"
            />
            {/* Sri Lanka */}
            <path
              d="M 128 248 C 136 248 143 256 140 266 C 137 274 128 274 124 266 C 122 258 124 250 128 248 Z"
              fill="#F59E0B"
              fillOpacity="0.45"
              stroke="#F59E0B"
              strokeWidth="1.3"
            />
            {/* Myanmar / Thailand / Malay Peninsula */}
            <path
              d="M 240 0 L 440 0 L 440 165 L 368 170 L 340 194 L 328 228 L 312 232 L 304 204 L 292 162 L 266 130 L 252 94 L 240 60 Z"
              fill="#1E293B"
              stroke="#475569"
              strokeWidth="1.3"
            />
            {/* Sumatra (Srivijaya) */}
            <path
              d="M 318 244 C 332 246 364 268 388 294 C 394 304 384 312 370 304 C 344 288 318 266 312 252 Z"
              fill="#1E293B"
              stroke="#475569"
              strokeWidth="1.3"
            />
            {/* Ganga River */}
            <path
              d="M 110 56 Q 162 72 198 100"
              fill="none"
              stroke="#38BDF8"
              strokeOpacity="0.65"
              strokeWidth="1.5"
            />
            <text x="196" y="182" fill="#7DD3FC" fillOpacity="0.55" fontSize="9.5" fontWeight="600">
              {t('బంగాళాఖాతం (చోళ కొలను)')}
            </text>
          </g>
        )}

        {data.baseMap === 'italy' && (
          <g>
            {/* Italian Peninsula + Alps */}
            <path
              d="M 38 36 L 236 24 L 290 68 L 248 94 L 222 114 L 246 154 L 288 206 L 336 242 L 320 258 L 288 238 L 280 282 L 262 292 L 254 256 L 226 208 L 182 174 L 146 132 L 106 106 L 52 98 Z"
              fill="#1E293B"
              stroke="#475569"
              strokeWidth="1.4"
            />
            {/* Sicily */}
            <path
              d="M 218 292 L 256 286 L 244 312 L 214 304 Z"
              fill="#1E293B"
              stroke="#475569"
              strokeWidth="1.2"
            />
            {/* Tiber River */}
            <path d="M 188 124 Q 198 148 188 176" fill="none" stroke="#38BDF8" strokeWidth="1.6" />
            <text x="54" y="232" fill="#7DD3FC" fillOpacity="0.55" fontSize="8.5">
              {t('టైర్హేనియన్ కడలి')}
            </text>
            <text x="292" y="138" fill="#7DD3FC" fillOpacity="0.55" fontSize="8.5">
              {t('అడ్రియాటిక్ కడలి')}
            </text>
          </g>
        )}

        {data.baseMap === 'middle-east' && (
          <g>
            {/* Accurate Old-World Projection (12°W to 84°E, 6°N to 56°N): Europe, Anatolia, Arabia, Persia, Central Asia & India */}
            <path
              d="M 101 0 L 440 0 L 440 276 L 421 243 L 418 259 L 416 276 L 406 286 L 398 270 L 390 246 L 385 226 L 384 212 L 375 215 L 368 207 L 367 203 L 360 194 L 335 192 L 313 183 L 298 181 L 286 167 L 277 166 L 276 171 L 285 185 L 291 192 L 305 198 L 313 188 L 328 207 L 303 237 L 263 260 L 256 261 L 250 240 L 237 212 L 231 196 L 217 177 L 219 168 L 214 177 L 208 166 L 207 159 L 217 157 L 221 144 L 224 128 L 212 130 L 200 128 L 185 128 L 183 119 L 181 109 L 192 104 L 177 106 L 166 111 L 170 121 L 164 130 L 157 119 L 151 108 L 131 85 L 125 79 L 119 86 L 131 99 L 146 109 L 137 111 L 134 121 L 126 106 L 117 99 L 104 86 L 89 92 L 79 97 L 74 103 L 63 119 L 54 129 L 41 132 L 26 127 L 26 102 L 26 92 L 57 92 L 49 69 L 45 63 L 71 55 L 84 44 L 102 33 L 101 0 Z"
              fill="#1E293B"
              stroke="#475569"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            {/* Great Britain */}
            <path
              d="M 42 54 L 71 50 L 65 36 L 54 22 L 39 22 L 45 39 L 43 47 Z"
              fill="#1E293B"
              stroke="#475569"
              strokeWidth="1"
            />
            {/* Africa (Morocco to Egypt, Red Sea West Coast & Horn of Africa) */}
            <path
              d="M 0 330 L 0 198 L 12 177 L 24 152 L 39 134 L 62 134 L 78 128 L 110 126 L 113 145 L 123 150 L 144 161 L 159 150 L 176 157 L 196 159 L 207 159 L 208 167 L 216 188 L 227 210 L 231 229 L 243 248 L 255 262 L 256 268 L 290 266 L 276 304 L 272 330 Z"
              fill="#1E293B"
              stroke="#475569"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            {/* Major Islands: Sicily, Crete, Cyprus, Sri Lanka */}
            <path d="M 133 120 L 131 129 L 119 122 Z" fill="#1E293B" stroke="#475569" strokeWidth="1" />
            <path d="M 169 135 L 180 136 L 176 138 L 169 137 Z" fill="#1E293B" stroke="#475569" strokeWidth="0.9" />
            <path d="M 207 137 L 216 135 L 210 140 Z" fill="#1E293B" stroke="#475569" strokeWidth="0.9" />
            <path d="M 417 277 L 425 290 L 419 298 L 416 288 Z" fill="#1E293B" stroke="#475569" strokeWidth="1" />
            {/* Inland Seas: Black Sea & Caspian Sea */}
            <path
              d="M 192 104 L 187 99 L 191 88 L 201 74 L 212 83 L 225 77 L 232 85 L 248 99 L 243 105 L 225 103 L 219 99 L 205 103 Z"
              fill={`url(#ocean-${mapId})`}
              stroke="#475569"
              strokeWidth="1"
            />
            <path
              d="M 276 74 L 296 72 L 290 85 L 298 102 L 302 124 L 288 128 L 280 119 L 285 108 L 274 94 Z"
              fill={`url(#ocean-${mapId})`}
              stroke="#475569"
              strokeWidth="1"
            />
            {/* Major Historical Rivers: Nile, Tigris, Euphrates, Indus */}
            <g fill="none" stroke="#38BDF8" strokeOpacity="0.6" strokeWidth="1.2" strokeLinecap="round">
              <path d="M 208 276 L 208 243 L 203 210 L 209 188 L 202 165 L 199 158" />
              <path d="M 243 121 L 254 131 L 260 147 L 275 163" />
              <path d="M 236 121 L 236 132 L 252 146 L 260 154 L 275 163" />
              <path d="M 393 135 L 379 152 L 377 164 L 367 179 L 362 198" />
            </g>
            {/* Subtle Continent & Ocean Reference Labels for Instant Orientation */}
            <text x="128" y="68" textAnchor="middle" fill="#94A3B8" fillOpacity="0.72" fontSize="8.2" fontWeight="700">
              {t('యూరప్')}
            </text>
            <text x="205" y="118" textAnchor="middle" fill="#94A3B8" fillOpacity="0.72" fontSize="7" fontWeight="600">
              {t('బైజాంటైన్')}
            </text>
            <text x="108" y="232" textAnchor="middle" fill="#94A3B8" fillOpacity="0.72" fontSize="8.8" fontWeight="700">
              {t('ఆఫ్రికా')}
            </text>
            <text x="410" y="226" textAnchor="middle" fill="#94A3B8" fillOpacity="0.82" fontSize="8.2" fontWeight="700">
              {t('భారతదేశం')}
            </text>
            <text x="150" y="140" textAnchor="middle" fill="#7DD3FC" fillOpacity="0.68" fontSize="7.4" fontWeight="600">
              {t('మధ్యధరా సముద్రం')}
            </text>
            <text x="218" y="94" textAnchor="middle" fill="#7DD3FC" fillOpacity="0.62" fontSize="6.4" fontWeight="600">
              {t('నల్ల సముద్రం')}
            </text>
            <text x="336" y="250" textAnchor="middle" fill="#7DD3FC" fillOpacity="0.62" fontSize="7.8" fontWeight="600">
              {t('అరేబియా సముద్రం')}
            </text>
            <text x="214" y="246" textAnchor="end" fill="#7DD3FC" fillOpacity="0.6" fontSize="6.6" fontWeight="600">
              {t('ఎర్ర సముద్రం')}
            </text>
          </g>
        )}

        {/* Multi-Kingdom Neighboring Territories (Battle Border Maps) */}
        {data.kingdoms?.map((k) => (
          <g key={k.id}>
            <path
              d={k.path}
              fill={k.fill}
              fillOpacity={k.fillOpacity ?? 0.44}
              stroke={k.stroke}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <text
              x={k.labelX}
              y={k.labelY}
              textAnchor="middle"
              fill={k.labelColor ?? '#FFFBEB'}
              fontSize="8.2"
              fontWeight="700"
              style={{ paintOrder: 'stroke', stroke: '#071124', strokeWidth: '3px' }}
            >
              {t(k.name)}
            </text>
          </g>
        ))}

        {/* Single-Kingdom Shaded Territory (Classic Maps) */}
        {data.territoryPath && (
          <path
            d={data.territoryPath}
            fill={`url(#realm-${mapId})`}
            stroke="#F59E0B"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        )}

        {/* Secondary / Vassal / Maritime Influence Zone */}
        {data.secondaryPath && (
          <path
            d={data.secondaryPath}
            fill="#F59E0B"
            fillOpacity="0.24"
            stroke="#FDE68A"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
        )}

        {/* Historical Campaign / Naval Routes (Classic) */}
        {data.expeditionArrows?.map((arrowD, i) => (
          <path
            key={i}
            d={arrowD}
            fill="none"
            stroke="#FEF3C7"
            strokeWidth="1.8"
            strokeDasharray="5 4"
            strokeLinecap="round"
          />
        ))}

        {/* Directional Attack & Counter-Attack Arrows (Battle Maps) */}
        {data.battleArrows?.map((arrow, i) => (
          <g key={i}>
            {/* Subtle dark halo for crisp contrast over borders */}
            <path
              d={arrow.d}
              fill="none"
              stroke="#071124"
              strokeWidth="4"
              strokeLinecap="round"
              strokeOpacity="0.65"
            />
            <path
              d={arrow.d}
              fill="none"
              stroke={ARROW_COLORS[arrow.tone]}
              strokeWidth="2.1"
              strokeDasharray={arrow.dashed ? '4 3' : undefined}
              strokeLinecap="round"
              markerEnd={`url(#arrow-${mapId}-${arrow.tone})`}
            />
          </g>
        ))}

        {/* Capital & City Pins */}
        {data.pins.map((pin) => (
          <g key={pin.label}>
            {pin.isCapital ? (
              <>
                <circle cx={pin.x} cy={pin.y} r="5.5" fill="#F59E0B" fillOpacity="0.28" />
                <circle cx={pin.x} cy={pin.y} r="3.2" fill="#FEF3C7" stroke="#92400E" strokeWidth="1.3" />
              </>
            ) : (
              <circle cx={pin.x} cy={pin.y} r="2.5" fill="#F59E0B" stroke="#0F172A" strokeWidth="1" />
            )}
            <text
              x={pin.x + (pin.dx ?? 7)}
              y={pin.y + (pin.dy ?? 3)}
              textAnchor={pin.anchor ?? 'start'}
              fill={pin.isCapital ? '#FEF3C7' : '#E2E8F0'}
              fontSize={pin.isCapital ? '8.8' : '8'}
              fontWeight={pin.isCapital ? '700' : '600'}
              style={{ paintOrder: 'stroke', stroke: '#071124', strokeWidth: '2.8px' }}
            >
              {t(pin.label)}
            </text>
          </g>
        ))}

        {/* Battle Flashpoint Markers (Starburst + Highlighted Label) */}
        {data.battleFlashpoints?.map((fp) => (
          <g key={fp.label}>
            <BattleStarburst x={fp.x} y={fp.y} />
            <text
              x={fp.x + (fp.dx ?? 9)}
              y={fp.y + (fp.dy ?? 3)}
              textAnchor={fp.anchor ?? 'start'}
              fill="#FDE047"
              fontSize="8.8"
              fontWeight="800"
              style={{ paintOrder: 'stroke', stroke: '#450A0A', strokeWidth: '3.2px' }}
            >
              {t(fp.label)}
            </text>
          </g>
        ))}

        {/* Top-Left Map Title Ribbon */}
        <g transform="translate(10, 10)">
          <rect
            x="0"
            y="0"
            width={isMultiKingdom ? '300' : '278'}
            height="36"
            rx="8"
            fill="#071124"
            fillOpacity="0.88"
            stroke="#F59E0B"
            strokeOpacity="0.5"
            strokeWidth="1"
          />
          <text x="10" y="15" fill="#FEF3C7" fontSize="9.6" fontWeight="700">
            {t(data.title)}
          </text>
          <text x="10" y="28" fill="#FDE68A" fillOpacity="0.88" fontSize="7.3">
            {t(data.subtitle)}
          </text>
        </g>

        {/* Bottom Legend: Multi-Kingdom Color Swatches OR Classic Single-Kingdom Legend */}
        {isMultiKingdom && data.kingdoms ? (
          <g transform="translate(10, 294)">
            <rect
              x="0"
              y="0"
              width="380"
              height="26"
              rx="6"
              fill="#071124"
              fillOpacity="0.9"
              stroke="#334155"
              strokeWidth="1"
            />
            {data.kingdoms.slice(0, 4).map((k, idx) => {
              const count = Math.min(data.kingdoms!.length, 4);
              const colWidth = 372 / count;
              const offsetX = 6 + idx * colWidth;
              return (
                <g key={k.id} transform={`translate(${offsetX}, 0)`}>
                  <rect
                    x="0"
                    y="8"
                    width="9"
                    height="9"
                    rx="2"
                    fill={k.fill}
                    fillOpacity="0.78"
                    stroke={k.stroke}
                    strokeWidth="0.9"
                  />
                  <text x="13" y="15.5" fill="#FFFBEB" fontSize="7.3" fontWeight="600">
                    {t(k.name)}
                  </text>
                </g>
              );
            })}
          </g>
        ) : (
          data.legendLabel && (
            <g transform="translate(10, 294)">
              <rect
                x="0"
                y="0"
                width={data.secondaryLegend ? '352' : '196'}
                height="24"
                rx="6"
                fill="#071124"
                fillOpacity="0.86"
                stroke="#334155"
                strokeWidth="1"
              />
              <rect x="8" y="7" width="12" height="10" rx="2" fill="#F59E0B" fillOpacity="0.6" stroke="#F59E0B" />
              <text x="25" y="15" fill="#FFFBEB" fontSize="8" fontWeight="600">
                {t(data.legendLabel)}
              </text>
              {data.secondaryLegend && (
                <>
                  <rect
                    x="178"
                    y="7"
                    width="12"
                    height="10"
                    rx="2"
                    fill="#F59E0B"
                    fillOpacity="0.24"
                    stroke="#FDE68A"
                    strokeDasharray="2 1"
                  />
                  <text x="195" y="15" fill="#FDE68A" fontSize="7.8" fontWeight="600">
                    {t(data.secondaryLegend)}
                  </text>
                </>
              )}
            </g>
          )
        )}

        {/* Compass Rose (Bottom Right) */}
        <g transform="translate(414, 302)" opacity="0.78">
          <circle cx="0" cy="0" r="13" fill="#071124" fillOpacity="0.85" stroke="#F59E0B" strokeOpacity="0.5" strokeWidth="1" />
          <polygon points="0,-9 2.6,0 0,9 -2.6,0" fill="#F59E0B" />
          <polygon points="0,-9 2.6,0 -2.6,0" fill="#FEF3C7" />
          <text x="0" y="-10.5" textAnchor="middle" fill="#FDE68A" fontSize="6.8" fontWeight="700">
            N
          </text>
        </g>
      </svg>
    </div>
  );
}
