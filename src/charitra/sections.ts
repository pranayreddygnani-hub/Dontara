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

export const DAKSHINA_BHARATA_CHARITRA: CharitraSection = {
  id: 'dakshina-bharata-charitra',
  folderId: 'charitra',
  folderLabel: 'భారత చరిత్ర',
  title: 'దక్షిణ భారత చరిత్ర',
  description: 'దక్షిణ భారతాన్ని పాలించిన వీర రాజులు, గొప్ప సామ్రాజ్యాల చరిత్ర.',
  thumbnailUrl: '/src/assets/images/kakatiya_ramappa_temple_1797596634476.jpg',
  lessons: [
    CHALUKYA_DYNASTY_LESSON,
    ...RULER_LESSONS.filter((lesson) => lesson.id !== 'pulakeshin-ii'),
    KAKATIYA_DYNASTY_LESSON,
    PALNATI_YUDDHAM_STORY,
    KAKATIYA_CULTURE_LESSON,
    POST_KAKATIYA_NAYAKAS_LESSON,
  ].map((lesson, idx) => ({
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

export const INFLUENTIAL_PERSONALITIES_SECTION: CharitraSection = {
  id: 'influential-personalities-section',
  folderId: 'influential-personalities',
  folderLabel: 'ప్రభావవంతమైన వ్యక్తులు',
  title: 'ప్రభావవంతమైన వ్యక్తులు',
  description:
    'మేరీ క్యూరీ, ఐజాక్ న్యూటన్, ఆల్బర్ట్ ఐన్‌స్టీన్, మార్టిన్ లూథర్, మార్టిన్ లూథర్ కింగ్ జూనియర్, అమోఘవర్షుడు, ఇమ్మడి పులకేశి, రాజేంద్ర చోళుడు.',
  thumbnailUrl: '/src/assets/images/isaac_newton_optics_1797701760446.jpg',
  lessons: INFLUENTIAL_PERSONALITIES_LESSONS,
};

export const SOCIO_POLITICAL_MOVEMENTS_SECTION: CharitraSection = {
  id: 'socio-political-movements-section',
  folderId: 'socio-political-movements',
  folderLabel: 'సామాజిక-రాజకీయ ఉద్యమాలు',
  title: 'సామాజిక-రాజకీయ ఉద్యమాలు & చారిత్రక ఘటనలు',
  description:
    'ప్రపంచ చరిత్ర గతిని మార్చిన మార్క్సిజం, నాజీయిజం, వలసవాదం (Colonialism) — మూలాలు, ప్రభావాలు, చారిత్రక పాఠాలు.',
  thumbnailUrl: '/src/assets/images/socio_political_era_1797701762781.jpg',
  lessons: SOCIO_POLITICAL_MOVEMENTS_LESSONS,
};

export const INDIAN_TEMPLES_ARCHITECTURE_SECTION: CharitraSection = {
  id: 'indian-temples-architecture',
  folderId: 'indian-temples',
  folderLabel: 'ప్రాచీన ఆలయాలు & శిలా అద్భుతాలు',
  title: 'ప్రాచీన ఆలయాలు & శిలా నిర్మాణ అద్భుతాలు',
  description:
    'రామప్ప, తంజావూరు పెరియ కోవిల్, ఎల్లోరా కైలాసనాథ, బేలూరు-హళేబీడు, కోణార్క్, మోవాయ్ విగ్రహాలు, ముడుమాల్ నిలువు రాళ్ళు, స్టోన్‌హెంజ్ & ఈజిప్ట్ పిరమిడ్ల నిర్మాణ రహస్యాలు.',
  thumbnailUrl: '/src/assets/images/indian_temples_cover_1797782932596.jpg',
  lessons: INDIAN_TEMPLES_ARCHITECTURE_LESSONS,
};

export interface FolderMeta {
  coverImageUrl: string;
  subtitle: string;
  coverPositionClass?: string;
}

export const FOLDER_METADATA: Record<string, FolderMeta> = {
  charitra: {
    coverImageUrl: '/src/assets/images/charitra_folder_cover_1797601012659.jpg',
    subtitle: 'దక్షిణ భారత, పల్నాటి యుద్ధం, ఆంధ్రుల సాంఘిక & విజయనగర చరిత్ర',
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
    subtitle: 'మేరీ క్యూరీ, న్యూటన్, ఐన్‌స్టీన్, మార్టిన్ లూథర్, MLK, అమోఘవర్షుడు, పులకేశి II & రాజేంద్ర చోళుడు',
    coverPositionClass: 'object-[50%_25%]',
  },
  'socio-political-movements': {
    coverImageUrl: '/src/assets/images/socio_political_era_1797701762781.jpg',
    subtitle: 'మార్క్సిజం, నాజీయిజం & వలసవాదం — చారిత్రక ఉద్యమాలు, ఘటనలు',
  },
  'indian-temples': {
    coverImageUrl: '/src/assets/images/indian_temples_cover_1797782932596.jpg',
    subtitle: 'రామప్ప, పెరియ కోవిల్, కైలాసనాథ, బేలూరు, కోణార్క్, మోవాయ్, ముడుమాల్, స్టోన్‌హెంజ్ & పిరమిడ్లు',
  },
};

export const CHARITRA_SECTIONS: CharitraSection[] = [
  DAKSHINA_BHARATA_CHARITRA,
  ANDHRULA_SANGHIKA_CHARITRA,
  VIJAYANAGARA_SAMRAJYAM_SECTION,
  TELUGU_BHASHA_CHARITRA,
  MESOPOTAMIAN_MYTHOLOGY_SECTION,
  ISLAMIC_HISTORY_SECTION,
  CHRISTIAN_HISTORY_SECTION,
  ROMAN_GANATANTRA_CHARITRA,
  INFLUENTIAL_PERSONALITIES_SECTION,
  SOCIO_POLITICAL_MOVEMENTS_SECTION,
  INDIAN_TEMPLES_ARCHITECTURE_SECTION,
].map((section) => ({
  ...section,
  lessons: section.lessons.map(attachLessonFrames),
}));

export const ALL_CHARITRA_LESSONS: RulerLesson[] = CHARITRA_SECTIONS.flatMap(
  (section) => section.lessons
);
