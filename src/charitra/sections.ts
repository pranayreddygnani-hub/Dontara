import { RULER_LESSONS } from '../data/rulers';
import { CHALUKYA_DYNASTY_LESSON } from './chalukyaDynasty';
import { KAKATIYA_DYNASTY_LESSON } from './kakatiyaDynasty';
import { KAKATIYA_CULTURE_LESSON } from './kakatiyaCulture';
import { POST_KAKATIYA_NAYAKAS_LESSON } from './postKakatiyaNayakas';
import { ANDHRULA_SANGHIKA_LESSONS } from './andhrulaSanghikaCharitra';
import {
  ARAVIDU_DYNASTY_LESSONS,
  SALUVA_DYNASTY_LESSONS,
  SANGAMA_DYNASTY_LESSONS,
  TULUVA_DYNASTY_LESSONS,
} from './vijayanagaraEmpire';
import { ROMAN_REPUBLIC_LESSONS } from './romanRepublic';
import { TELUGU_LANGUAGE_LESSONS } from './teluguLanguageHistory';
import { MYTHOLOGY_LESSONS } from './mythology';
import { ISLAMIC_HISTORY_LESSONS } from './islamicHistory';
import { CHRISTIAN_HISTORY_LESSONS } from './christianHistory';
import { PALNATI_YUDDHAM_STORY } from './palnatiYuddham';
import { INFLUENTIAL_PERSONALITIES_LESSONS } from './influentialPersonalities';
import { SOCIO_POLITICAL_MOVEMENTS_LESSONS } from './socioPoliticalMovements';
import { INDIAN_TEMPLES_ARCHITECTURE_LESSONS } from './indianTemplesArchitecture';
import { TELANGANA_HEROES_LESSONS } from './telanganaHeroes';
import { KESAVANANDA_BHARATI_LESSON } from './kesavanandaBharati';
import { attachLessonFrames } from './withLessonFrames';
import { RulerLesson } from '../types';

export interface CharitraSection {
  id: string;
  folderId: string;
  folderLabel: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  lessons: RulerLesson[];
}

const RULER_BY_ID = new Map(RULER_LESSONS.map((lesson) => [lesson.id, lesson]));
const PERSONALITY_BY_ID = new Map(
  INFLUENTIAL_PERSONALITIES_LESSONS.map((lesson) => [lesson.id, lesson])
);
const TEMPLE_BY_ID = new Map(
  INDIAN_TEMPLES_ARCHITECTURE_LESSONS.map((lesson) => [lesson.id, lesson])
);
const MOVEMENT_BY_ID = new Map(
  SOCIO_POLITICAL_MOVEMENTS_LESSONS.map((lesson) => [lesson.id, lesson])
);

function pickOrderedLessons(
  source: RulerLesson[],
  byId: Map<string, RulerLesson>,
  orderedIds: string[]
): RulerLesson[] {
  const picked = orderedIds
    .map((id) => byId.get(id))
    .filter((lesson): lesson is RulerLesson => Boolean(lesson));
  const pickedSet = new Set(picked.map((l) => l.id));
  const leftovers = source.filter((l) => !pickedSet.has(l.id));
  return [...picked, ...leftovers].map((lesson, idx) => ({
    ...lesson,
    order: idx + 1,
  }));
}

export const DAKSHINA_BHARATA_CHARITRA: CharitraSection = {
  id: 'dakshina-bharata-charitra',
  folderId: 'charitra',
  folderLabel: 'భారత చరిత్ర',
  title: 'దక్షిణ భారత చరిత్ర',
  description: 'దక్షిణ భారతాన్ని పాలించిన వీర రాజులు, గొప్ప సామ్రాజ్యాల కాలానుక్రమ చరిత్ర.',
  thumbnailUrl: '/src/assets/images/kakatiya_ramappa_temple_1797596634476.jpg',
  lessons: [
    CHALUKYA_DYNASTY_LESSON,
    KAKATIYA_DYNASTY_LESSON,
    PALNATI_YUDDHAM_STORY,
    RULER_BY_ID.get('rudrama-devi'),
    KAKATIYA_CULTURE_LESSON,
    POST_KAKATIYA_NAYAKAS_LESSON,
    RULER_BY_ID.get('harihara-i'),
    RULER_BY_ID.get('krishnadevaraya'),
  ]
    .filter((lesson): lesson is RulerLesson => Boolean(lesson))
    .map((lesson, idx) => ({
      ...lesson,
      order: idx + 1,
    })),
};

export const ANDHRULA_SANGHIKA_CHARITRA: CharitraSection = {
  id: 'andhrula-sanghika-charitra',
  folderId: 'charitra',
  folderLabel: 'భారత చరిత్ర',
  title: 'ఆంధ్రుల సాంఘిక చరిత్ర',
  description:
    'వెయ్యేళ్ళుగా తెలుగు ప్రజల బ్రతుకు, తిండి, బట్టలు, పండుగలు, ఊర్ల పాలన, కట్టుబాట్ల కథ.',
  thumbnailUrl: '/src/assets/images/eastern_chalukya_nannaya_1797523969677.jpg',
  lessons: ANDHRULA_SANGHIKA_LESSONS,
};

export const ROMAN_GANATANTRA_CHARITRA: CharitraSection = {
  id: 'roman-ganatantra-charitra',
  folderId: 'roman-history',
  folderLabel: 'రోమన్ గణతంత్ర చరిత్ర',
  title: 'రోమన్ గణతంత్ర చరిత్ర',
  description:
    'రోమ్ నగర స్థాపన, ఏడుగురు రాజులు, బ్రూటస్ గణతంత్ర విప్లవం, లాటిన్ లీగ్ చరిత్ర.',
  thumbnailUrl: '/src/assets/images/roman_senate_assembly_1797596632489.jpg',
  lessons: ROMAN_REPUBLIC_LESSONS,
};

const VIJAYANAGARA_SAMRAJYAM_LESSONS: RulerLesson[] = [
  ...SANGAMA_DYNASTY_LESSONS,
  ...SALUVA_DYNASTY_LESSONS,
  ...TULUVA_DYNASTY_LESSONS,
  ...ARAVIDU_DYNASTY_LESSONS,
].map((lesson, idx) => ({
  ...lesson,
  order: idx + 1,
}));

export const VIJAYANAGARA_SAMRAJYAM_SECTION: CharitraSection = {
  id: 'vijayanagara-samrajyam',
  folderId: 'charitra',
  folderLabel: 'భారత చరిత్ర',
  title: 'విజయనగర సామ్రాజ్యం',
  description: 'సంగమ, సాళువ, తుళువ, అరవీడు రాజవంశాల సంపూర్ణ చరిత్ర (1336 – 1646).',
  thumbnailUrl: '/src/assets/images/krishnadevaraya_royal_portrait_1797445143701.jpg',
  lessons: VIJAYANAGARA_SAMRAJYAM_LESSONS,
};

export const TELANGANA_PRAJA_VEERULU_SECTION: CharitraSection = {
  id: 'telangana-praja-veerulu',
  folderId: 'charitra',
  folderLabel: 'భారత చరిత్ర',
  title: 'తెలంగాణ ప్రజా వీరులు',
  description:
    'మొఘల్, నిజాం, దొరల దౌర్జన్యాన్ని ఎదిరించిన సర్దార్ సర్వాయి పాపన్న & పండుగ సాయన్న వీరగాథలు.',
  thumbnailUrl: '/src/assets/images/sarvai_papadu_portrait_1798644856413.jpg',
  lessons: TELANGANA_HEROES_LESSONS,
};

export const TELUGU_BHASHA_CHARITRA: CharitraSection = {
  id: 'telugu-bhasha-charitra',
  folderId: 'telugu-bhasha',
  folderLabel: 'తెలుగు నుడి',
  title: 'తెలుగు భాషా మార్పు',
  description:
    'మూల ద్రావిడం, తొలి తెలుగు నుండి శిలాశాసనాలు, ప్రాచీన, మధ్యయుగ, ఆధునిక తెలుగు వరకు.',
  thumbnailUrl: '/src/assets/images/telugu_nannaya_palmleaf_1797602213061.jpg',
  lessons: TELUGU_LANGUAGE_LESSONS,
};

export const MESOPOTAMIAN_MYTHOLOGY_SECTION: CharitraSection = {
  id: 'mesopotamian-mythology',
  folderId: 'mythology',
  folderLabel: 'పురాణాలు',
  title: 'మెసొపొటేమియా పురాణాలు',
  description:
    'మానవ చరిత్రలో మొట్టమొదటి మహాకావ్యం "గిల్గమేష్ ఇతిహాసం" (Epic of Gilgamesh), ప్రాచీన సుమేరియన్-అక్కాడియన్ మట్టి పలకల గాథలు.',
  thumbnailUrl: '/src/assets/images/mythology_gilgamesh_uruk_1797605227151.jpg',
  lessons: MYTHOLOGY_LESSONS,
};

export const ISLAMIC_HISTORY_SECTION: CharitraSection = {
  id: 'ancient-islamic-history',
  folderId: 'islamic-history',
  folderLabel: 'ఇస్లామిక్ చరిత్ర',
  title: 'ప్రాచీన ఇస్లామిక్ చరిత్ర',
  description:
    'ప్రవక్త ముహమ్మద్ జీవిత చరిత్ర, మదీనా రాజ్యాంగం, బద్ర్–ఉహుద్–ఖందక్ యుద్ధాలు, రాషిదూన్, ఉమయ్యద్ ఖిలాఫత్ చరిత్ర (క్రీ.శ. 570 – 750).',
  thumbnailUrl: '/src/assets/images/islamic_umayyad_damascus_1797606725638.jpg',
  lessons: ISLAMIC_HISTORY_LESSONS,
};

export const CHRISTIAN_HISTORY_SECTION: CharitraSection = {
  id: 'christian-history-section',
  folderId: 'christian-history',
  folderLabel: 'క్రైస్తవ చరిత్ర',
  title: 'క్రైస్తవ చరిత్ర',
  description:
    'యేసు క్రీస్తు జీవితం, అపొస్తలులు & భారత్‌లో సెయింట్ థామస్, కాన్‌స్టాంటైన్–నిసియా సభ, 1054 మహా చీలిక, మత సంస్కరణోద్యమం.',
  thumbnailUrl: '/src/assets/images/christian_constantinople_hagia_1797687239931.jpg',
  lessons: CHRISTIAN_HISTORY_LESSONS,
};

const GLOBAL_PERSONALITY_IDS = [
  'personality-martin-luther',
  'personality-isaac-newton',
  'personality-marie-curie',
  'personality-albert-einstein',
  'personality-mlk-jr',
];

const INDIAN_EMPEROR_IDS = [
  'personality-pulakeshin-ii',
  'personality-amoghavarsha',
  'personality-rajendra-chola',
];

export const INFLUENTIAL_PERSONALITIES_SECTION: CharitraSection = {
  id: 'influential-personalities-section',
  folderId: 'influential-personalities',
  folderLabel: 'ప్రభావవంతమైన వ్యక్తులు',
  title: 'విజ్ఞానం & సంస్కర్తలు',
  description:
    'మార్టిన్ లూథర్, ఐజాక్ న్యూటన్, మేరీ క్యూరీ, ఆల్బర్ట్ ఐన్‌స్టీన్, మార్టిన్ లూథర్ కింగ్ జూనియర్ — ప్రపంచ గతిని మార్చిన మేధావులు.',
  thumbnailUrl: '/src/assets/images/isaac_newton_optics_1797701760446.jpg',
  lessons: GLOBAL_PERSONALITY_IDS.map((id) => PERSONALITY_BY_ID.get(id))
    .filter((lesson): lesson is RulerLesson => Boolean(lesson))
    .map((lesson, idx) => ({ ...lesson, order: idx + 1 })),
};

export const INDIAN_EMPERORS_PERSONALITIES_SECTION: CharitraSection = {
  id: 'indian-emperors-personalities-section',
  folderId: 'influential-personalities',
  folderLabel: 'ప్రభావవంతమైన వ్యక్తులు',
  title: 'భారతీయ చక్రవర్తులు',
  description:
    'ఇమ్మడి పులకేశి, అమోఘవర్షుడు, రాజేంద్ర చోళుడు — దక్షిణ భారత చరిత్రలో చిరస్థాయిగా నిలిచిన మహారాజులు.',
  thumbnailUrl: '/src/assets/images/rajendra_chola_navy_1797701762438.jpg',
  lessons: INDIAN_EMPEROR_IDS.map((id) => PERSONALITY_BY_ID.get(id))
    .filter((lesson): lesson is RulerLesson => Boolean(lesson))
    .map((lesson, idx) => ({ ...lesson, order: idx + 1 })),
};

export const SOCIO_POLITICAL_MOVEMENTS_SECTION: CharitraSection = {
  id: 'socio-political-movements-section',
  folderId: 'socio-political-movements',
  folderLabel: 'సామాజిక-రాజకీయ ఉద్యమాలు',
  title: 'సామాజిక-రాజకీయ ఉద్యమాలు & చారిత్రక ఘటనలు',
  description:
    'ప్రపంచ చరిత్ర గతిని మార్చిన వలసవాదం (Colonialism), మార్క్సిజం, నాజీయిజం — మూలాలు, ప్రభావాలు, చారిత్రక పాఠాలు.',
  thumbnailUrl: '/src/assets/images/socio_political_era_1797701762781.jpg',
  lessons: pickOrderedLessons(SOCIO_POLITICAL_MOVEMENTS_LESSONS, MOVEMENT_BY_ID, [
    'movement-colonialism',
    'movement-marxism',
    'movement-nazism',
  ]),
};

export const INDIAN_CONSTITUTION_SECTION: CharitraSection = {
  id: 'indian-constitution-landmarks',
  folderId: 'indian-constitution',
  folderLabel: 'భారత రాజ్యాంగం & తీర్పులు',
  title: 'చారిత్రక రాజ్యాంగ తీర్పులు',
  description:
    'భారత ప్రజాస్వామ్యాన్నీ రాజ్యాంగ ఆత్మనూ కాపాడిన చారిత్రక సుప్రీంకోర్టు తీర్పులు, మౌలిక నిర్మాణ సిద్ధాంతం.',
  thumbnailUrl: '/src/assets/images/kesavananda_supreme_court_1798649399583.jpg',
  lessons: [KESAVANANDA_BHARATI_LESSON],
};

const INDIAN_TEMPLE_IDS = [
  'temple-ramappa',
  'temple-thanjavur-periya-kovil',
  'temple-kailasanatha-ellora',
  'temple-belur-halebidu',
  'temple-konark-sun',
];

const MEGALITH_MONUMENT_IDS = [
  'monument-mudumal-menhir',
  'monument-egyptian-pyramids',
  'monument-stonehenge',
  'monument-moai-statues',
];

export const INDIAN_TEMPLES_ARCHITECTURE_SECTION: CharitraSection = {
  id: 'indian-temples-architecture',
  folderId: 'indian-temples',
  folderLabel: 'ప్రాచీన ఆలయాలు & శిలా అద్భుతాలు',
  title: 'భారతీయ ఆలయాలు',
  description:
    'రామప్ప, తంజావూరు పెరియ కోవిల్, ఎల్లోరా కైలాసనాథ, బేలూరు-హళేబీడు, కోణార్క్ సూర్య దేవాలయ నిర్మాణ రహస్యాలు.',
  thumbnailUrl: '/src/assets/images/indian_temples_cover_1797782932596.jpg',
  lessons: INDIAN_TEMPLE_IDS.map((id) => TEMPLE_BY_ID.get(id))
    .filter((lesson): lesson is RulerLesson => Boolean(lesson))
    .map((lesson, idx) => ({ ...lesson, order: idx + 1 })),
};

export const WORLD_MEGALITHS_SECTION: CharitraSection = {
  id: 'world-megaliths-architecture',
  folderId: 'indian-temples',
  folderLabel: 'ప్రాచీన ఆలయాలు & శిలా అద్భుతాలు',
  title: 'శిలా అద్భుతాలు',
  description:
    'తెలంగాణ ముడుమాల్ నిలువు రాళ్ళు, ఈజిప్ట్ గీజా పిరమిడ్లు, స్టోన్‌హెంజ్ & ఈస్టర్ ఐలాండ్ మోవాయ్ విగ్రహాల రహస్యాలు.',
  thumbnailUrl:
    TEMPLE_BY_ID.get('monument-egyptian-pyramids')?.portraitUrl ??
    '/src/assets/images/indian_temples_cover_1797782932596.jpg',
  lessons: MEGALITH_MONUMENT_IDS.map((id) => TEMPLE_BY_ID.get(id))
    .filter((lesson): lesson is RulerLesson => Boolean(lesson))
    .map((lesson, idx) => ({ ...lesson, order: idx + 1 })),
};

export interface FolderMeta {
  coverImageUrl: string;
  subtitle: string;
  coverPositionClass?: string;
}

export const FOLDER_METADATA: Record<string, FolderMeta> = {
  charitra: {
    coverImageUrl: '/src/assets/images/charitra_folder_cover_1797601012659.jpg',
    subtitle: 'దక్షిణ భారత, సాంఘిక చరిత్ర, విజయనగరం & తెలంగాణ ప్రజా వీరులు',
  },
  'roman-history': {
    coverImageUrl: '/src/assets/images/roman_senate_assembly_1797596632489.jpg',
    subtitle: 'రోమ్ నగర స్థాపన, ఏడుగురు రాజులు, బ్రూటస్ గణతంత్ర విప్లవం & లాటిన్ లీగ్',
  },
  'telugu-bhasha': {
    coverImageUrl: '/src/assets/images/telugu_woman_folder_cover_1797605974348.jpg',
    subtitle: 'తొలి తెలుగు, శాసనాలు, మధ్యయుగ & ఆధునిక తెలుగు',
    coverPositionClass: 'object-[50%_25%]',
  },
  mythology: {
    coverImageUrl: '/src/assets/images/mythology_gilgamesh_uruk_1797605227151.jpg',
    subtitle: 'గిల్గమేష్ ఇతిహాసం (Epic of Gilgamesh) · ప్రాచీన పురాణ గాథలు',
  },
  'islamic-history': {
    coverImageUrl: '/src/assets/images/islamic_umayyad_damascus_1797606725638.jpg',
    subtitle: 'ప్రవక్త ముహమ్మద్ జీవితం, మదీనా యుద్ధాలు, రాషిదూన్ & ఉమయ్యద్ ఖిలాఫత్',
  },
  'christian-history': {
    coverImageUrl: '/src/assets/images/christian_constantinople_hagia_1797687239931.jpg',
    subtitle: 'యేసు క్రీస్తు, అపొస్తలులు, నిసియా సభ, మహా చీలిక & మత సంస్కరణోద్యమం',
  },
  'influential-personalities': {
    coverImageUrl: '/src/assets/images/isaac_newton_optics_1797701760446.jpg',
    subtitle: 'విజ్ఞానం & సంస్కర్తలు (న్యూటన్, క్యూరీ, ఐన్‌స్టీన్, MLK) · భారతీయ చక్రవర్తులు',
    coverPositionClass: 'object-[50%_25%]',
  },
  'socio-political-movements': {
    coverImageUrl: '/src/assets/images/socio_political_era_1797701762781.jpg',
    subtitle: 'వలసవాదం, మార్క్సిజం & నాజీయిజం — చారిత్రక ఉద్యమాలు, ఘటనలు',
  },
  'indian-constitution': {
    coverImageUrl: '/src/assets/images/kesavananda_supreme_court_1798649399583.jpg',
    subtitle: 'కేశవానంద భారతి కేసు (1973) · మౌలిక నిర్మాణం & చారిత్రక తీర్పులు',
  },
  'indian-temples': {
    coverImageUrl: '/src/assets/images/indian_temples_cover_1797782932596.jpg',
    subtitle: 'భారతీయ ఆలయాలు (రామప్ప, పెరియ కోవిల్, ఎల్లోరా) · శిలా అద్భుతాలు (ముడుమాల్, పిరమిడ్లు)',
  },
};

export const CHARITRA_SECTIONS: CharitraSection[] = [
  DAKSHINA_BHARATA_CHARITRA,
  ANDHRULA_SANGHIKA_CHARITRA,
  VIJAYANAGARA_SAMRAJYAM_SECTION,
  TELANGANA_PRAJA_VEERULU_SECTION,
  TELUGU_BHASHA_CHARITRA,
  INDIAN_TEMPLES_ARCHITECTURE_SECTION,
  WORLD_MEGALITHS_SECTION,
  INFLUENTIAL_PERSONALITIES_SECTION,
  INDIAN_EMPERORS_PERSONALITIES_SECTION,
  ISLAMIC_HISTORY_SECTION,
  CHRISTIAN_HISTORY_SECTION,
  ROMAN_GANATANTRA_CHARITRA,
  SOCIO_POLITICAL_MOVEMENTS_SECTION,
  INDIAN_CONSTITUTION_SECTION,
  MESOPOTAMIAN_MYTHOLOGY_SECTION,
].map((section) => ({
  ...section,
  lessons: section.lessons.map(attachLessonFrames),
}));

export const ALL_CHARITRA_LESSONS: RulerLesson[] = CHARITRA_SECTIONS.flatMap(
  (section) => section.lessons
);
