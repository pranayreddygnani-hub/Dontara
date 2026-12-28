export type IllustrationSceneId =
  | 'vengi-scroll'
  | 'aihole-tablet'
  | 'hampi-chariot'
  | 'tungabhadra-fort'
  | 'vijayanagara-coins'
  | 'kakatiya-sword'
  | 'motupalli-ship'
  | 'kondaveedu-pillar'
  | 'amuktamalyada-palm'
  | 'vittala-pillars'
  | 'tiber-twins'
  | 'roman-senate-early'
  | 'palatine-walls'
  | 'numa-temple'
  | 'cloaca-servian'
  | 'tarquin-tyranny'
  | 'brutus-oath'
  | 'consuls-fasces'
  | 'horatius-bridge'
  | 'lake-regillus'
  | 'foedus-cassianum'
  | 'latin-alliance'
  | 'patricians-senate'
  | 'rashtrakuta-vassal'
  | 'kalyani-chalukya-rise'
  | 'hanumakonda-sovereignty'
  | 'palnati-coastal-andhra'
  | 'delhi-sultanate-fall'
  | 'kakatiya-ramappa-arch'
  | 'kakatiya-literature-palms'
  | 'kakatiya-golaki-charity'
  | 'orugallu-liberation'
  | 'reddy-kingdom-kondaveedu'
  | 'telugu-trinity-legacy'
  | 'chalukya-agama-society'
  | 'kakatiya-women-tactics'
  | 'reddy-food-trade'
  | 'vijayanagara-nayankara'
  | 'rayala-games-idioms'
  | 'qutb-peerlu-ramadasu'
  | 'company-anicut-cotton'
  | 'sangama-madurai-victory'
  | 'sangama-devaraya-dam'
  | 'saluva-gajapati-clash'
  | 'tuluva-raichur-1520'
  | 'tuluva-nagala-trade'
  | 'aravidu-penukonda-revival'
  | 'toppuru-vellore-escape'
  | 'toppuru-coalition-clash'
  | 'ramappa-sandbox-blueprint'
  | 'thanjavur-ramp-blueprint'
  | 'ellora-topdown-blueprint'
  | 'hoysala-lathe-star-blueprint'
  | 'konark-sundial-clamp-blueprint'
  | 'moai-walking-blueprint'
  | 'mudumal-astronomy-blueprint'
  | 'stonehenge-mortise-blueprint'
  | 'pyramid-wet-sand-blueprint'
  | 'ramappa-madanika-basalt'
  | 'thanjavur-nandi-inscriptions'
  | 'ellora-drainage-shikhara'
  | 'hoysala-elephant-frieze'
  | 'konark-iron-beams-construction'
  | 'pyramid-star-alignment-leveling'
  | 'christian-great-schism-1054'
  | 'christian-gothic-universities'
  | 'curie-warsaw-sorbonne'
  | 'curie-two-nobels'
  | 'curie-petites-xray'
  | 'newton-apple-moon-gravity'
  | 'newton-principia-orbits'
  | 'newton-royal-rockets'
  | 'einstein-compass-patent'
  | 'einstein-1905-photons'
  | 'einstein-princeton-peace'
  | 'luther-storm-wittenberg'
  | 'luther-wartburg-bible'
  | 'luther-public-schools'
  | 'mlk-gandhi-ahimsa'
  | 'mlk-montgomery-boycott'
  | 'mlk-selma-voting'
  | 'amo-manyakheta-capital'
  | 'amo-four-empires-sulaiman'
  | 'amo-deccan-harmony'
  | 'rajendra-imperial-crest'
  | 'rajendra-ganga-expedition'
  | 'rajendra-temple-kudavolai';

export type TerritoryMapId =
  | 'badami-chalukya-early'
  | 'badami-chalukya-peak'
  | 'eastern-chalukya-vengi'
  | 'western-chalukya-kalyani'
  | 'kakatiya-empire'
  | 'vijayanagara-empire'
  | 'rashtrakuta-empire'
  | 'rajendra-chola-empire'
  | 'roman-republic'
  | 'islamic-caliphate'
  | 'battle-vijayanagara-bahmani-gajapati'
  | 'battle-raichur-1520'
  | 'battle-talikota-1565'
  | 'battle-toppuru-1616'
  | 'battle-madurai-vijayanagara'
  | 'battle-pulakeshin-narmada-pallava'
  | 'battle-rashtrakuta-chola-kalyani'
  | 'battle-kakatiya-yadavas-delhi'
  | 'battle-musunuri-telugu-liberation'
  | 'battle-palnati-1182'
  | 'battle-arabia-badr-uhud-khandaq'
  | 'battle-rome-lake-regillus';

export interface StoryInlineLink {
  label: string;
  targetStoryId: string;
}

export interface StoryCard {
  id: string;
  kind?: 'prologue' | 'epilogue';
  heading: string;
  body: string;
  imageUrl?: string;
  svgSceneId?: IllustrationSceneId;
  mapId?: TerritoryMapId;
  defaultShowMap?: boolean;
  caption: string;
  coinCost?: number;
  inlineLink?: StoryInlineLink;
  inlineLinks?: StoryInlineLink[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface RulerStats {
  strategy: number; // వ్యూహం
  valor: number;    // శౌర్యం
  diplomacy: number; // దౌత్యం
}

export interface RulerLesson {
  id: string;
  order: number;
  name: string;
  englishName: string;
  dynasty: string;
  era: string;
  hook: string;
  portraitUrl: string;
  titleBadge: string;
  reignPeriod: string;
  capitalCity: string;
  cardQuote: string;
  stats: RulerStats;
  alwaysUnlocked?: boolean;
  coinCost?: number;
  cards: StoryCard[];
  quiz: QuizQuestion[];
}

export interface UserProgress {
  xp: number;
  coins: number;
  streak: number;
  lastActiveDate: string;
  completedLessonIds: string[];
  unlockedCardIds: string[];
  unlockedPaidLessonIds: string[];
  unlockedPaidCardIds: string[];
  quizBestScores: Record<string, number>;
}
