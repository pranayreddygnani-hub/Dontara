import { RulerLesson } from '../types';
import { ALL_CHARITRA_LESSONS, CHARITRA_SECTIONS } from './sections';

export interface ConnectedStorySpec {
  targetLessonId: string;
  reason: string;
}

export interface ResolvedConnectedStory {
  lesson: RulerLesson;
  reason: string;
}

/**
 * Curated chronological & thematic "Up Next" bridges shown at the end of a story's Epilogue.
 * Lessons without an explicit entry automatically fall back to the next lesson in their module.
 */
const CURATED_STORY_BRIDGES: Record<string, ConnectedStorySpec[]> = {
  // South Indian chronological arc
  'chalukya-dynasty': [
    {
      targetLessonId: 'kakatiya-dynasty',
      reason: '12వ శతాబ్దం తర్వాత తెలుగు నేలపై ఎదిగిన సామ్రాజ్యం',
    },
    {
      targetLessonId: 'temple-belur-halebidu',
      reason: 'ఇదే కాలంలో కర్ణాటకలో మొలకెత్తిన హొయసలుల శిల్ప అద్భుతం',
    },
  ],
  'kakatiya-dynasty': [
    {
      targetLessonId: 'rudrama-devi',
      reason: 'కాకతీయ సింహాసనాన్ని కత్తి పట్టి కాపాడిన తెలుగు రాణి',
    },
    {
      targetLessonId: 'palnati-yuddham',
      reason: 'ఇదే 12వ శతాబ్దంలో ఆంధ్ర తీరాన్ని కుదిపేసిన మహా రణం',
    },
  ],
  'rudrama-devi': [
    {
      targetLessonId: 'kakatiya-culture-society',
      reason: 'కాకతీయ ప్రజల బ్రతుకు, రామప్ప, మోటుపల్లి వైభవం',
    },
    {
      targetLessonId: 'post-kakatiya-nayakas',
      reason: 'ఓరుగల్లు కూలాక తెలుగు నేలను విడిపించిన నాయకులు',
    },
  ],
  'palnati-yuddham': [
    {
      targetLessonId: 'kakatiya-culture-society',
      reason: 'ఆ తర్వాత ఆంధ్ర-తెలంగాణను ఏకం చేసిన కాకతీయుల పాలన',
    },
  ],
  'kakatiya-culture-society': [
    {
      targetLessonId: 'post-kakatiya-nayakas',
      reason: 'కాకతీయ పతనం తర్వాత తెలుగు నేలలో పుట్టిన కొత్త శక్తులు',
    },
    {
      targetLessonId: 'temple-ramappa',
      reason: 'కాకతీయుల రామప్ప గుడి ఇంజనీరింగ్ రహస్యం',
    },
  ],
  'post-kakatiya-nayakas': [
    {
      targetLessonId: 'harihara-i',
      reason: 'ఇదే సంక్షోభం నుండి పుట్టిన విజయనగర సామ్రాజ్యం',
    },
    {
      targetLessonId: 'sanghika-3-reddy',
      reason: 'రెడ్డి రాజుల కాలంలో తెలుగు ప్రజల సాంఘిక జీవనం',
    },
  ],
  'harihara-i': [
    {
      targetLessonId: 'krishnadevaraya',
      reason: 'విజయనగరాన్ని శిఖరానికి చేర్చిన శ్రీకృష్ణదేవరాయలు',
    },
    {
      targetLessonId: 'vjn-sangama-ep1',
      reason: 'విజయనగర సామ్రాజ్య పూర్తి వంశాల సిరీస్',
    },
  ],
  'krishnadevaraya': [
    {
      targetLessonId: 'sanghika-5-rayala',
      reason: 'రాయల కాలంలో సామాన్య ప్రజల బ్రతుకు, ఆటలు, పండుగలు',
    },
    {
      targetLessonId: 'vjn-tuluva-ep2',
      reason: 'రాయచూర్ యుద్ధం & తుళువ వంశపు పూర్తి కథ',
    },
  ],

  // End-of-series cross-module handoffs
  'vjn-aravidu-ep2': [
    {
      targetLessonId: 'sanghika-6-qutb-shahi',
      reason: 'విజయనగరం తర్వాత గోల్కొండ-తెలుగు నేల సాంఘిక జీవనం',
    },
    {
      targetLessonId: 'sanghika-5-rayala',
      reason: 'రాయల కాలపు తెలుగు ప్రజల జీవనశైలి & కట్టుబాటు',
    },
  ],
  'sanghika-7-company': [
    {
      targetLessonId: 'movement-colonialism',
      reason: 'బ్రిటిష్ వలసవాదం భారతాన్నీ ప్రపంచాన్నీ ఎలా మార్చిందో తెలుసుకోండి',
    },
    {
      targetLessonId: 'telugu-lang-modern',
      reason: 'ఆధునిక యుగంలో మన తెలుగు భాష ఎలా మారిందో వినండి',
    },
  ],
  'latin-league': [
    {
      targetLessonId: 'christian-roman-constantine',
      reason: 'తర్వాత రోమన్ సామ్రాజ్యంలో క్రైస్తవం అధికార మతంగా ఎలా మారింది',
    },
  ],
  'telugu-lang-modern': [
    {
      targetLessonId: 'sanghika-1-chalukya',
      reason: 'భాషతో పాటు వెయ్యేళ్ళ తెలుగు ప్రజల సాంఘిక చరిత్ర వినండి',
    },
  ],
  'myth-gilgamesh': [
    {
      targetLessonId: 'monument-egyptian-pyramids',
      reason: 'అదే ప్రాచీన యుగంలో ఈజిప్ట్‌లో కట్టిన పిరమిడ్ల రహస్యం',
    },
  ],
  'islamic-umayyad-caliphate': [
    {
      targetLessonId: 'chalukya-dynasty',
      reason: 'క్రీ.శ. 738లో ఉమయ్యద్ సైన్యాన్ని దక్కన్ సరిహద్దులో అడ్డుకున్న చాళుక్యుల కథ',
    },
  ],
  'christian-reformation': [
    {
      targetLessonId: 'personality-martin-luther',
      reason: 'మత సంస్కరణోద్యమాన్ని నడిపించిన మార్టిన్ లూథర్ జీవిత గాథ',
    },
  ],

  // Influential Personalities -> connected history & architecture
  'personality-pulakeshin-ii': [
    {
      targetLessonId: 'chalukya-dynasty',
      reason: 'పులకేశి తర్వాత దక్షిణ భారతంలో 600 ఏళ్ళు ఏం జరిగింది',
    },
    {
      targetLessonId: 'personality-amoghavarsha',
      reason: 'బాదామి చాళుక్యుల తర్వాత దక్కన్‌ను ఏలిన రాష్ట్రకూట రాజు',
    },
  ],
  'personality-amoghavarsha': [
    {
      targetLessonId: 'temple-kailasanatha-ellora',
      reason: 'రాష్ట్రకూటులు ఒకే కొండను చెక్కి కట్టిన ఎల్లోరా కైలాసనాథుడు',
    },
    {
      targetLessonId: 'personality-rajendra-chola',
      reason: 'ఇదే యుగంలో సముద్రాలను గెలిచిన తమిళ చక్రవర్తి',
    },
  ],
  'personality-rajendra-chola': [
    {
      targetLessonId: 'temple-thanjavur-periya-kovil',
      reason: 'రాజేంద్ర చోళుడి తండ్రి కట్టించిన తంజావూరు పెరియ కోవిల్ రహస్యం',
    },
    {
      targetLessonId: 'chalukya-dynasty',
      reason: 'చోళులు vs కళ్యాణి చాళుక్యులు — పూర్తి దక్షిణ భారత చిత్రం',
    },
  ],
  'personality-martin-luther': [
    {
      targetLessonId: 'christian-reformation',
      reason: 'లూథర్ మొదలుపెట్టిన మత సంస్కరణోద్యమం పూర్తి చరిత్ర',
    },
    {
      targetLessonId: 'personality-mlk-jr',
      reason: 'లూథర్ పేరునే పెట్టుకున్న పౌర హక్కుల పోరాట యోధుడు',
    },
  ],

  // Temples & Monuments -> linked dynasties / next wonder
  'temple-ramappa': [
    {
      targetLessonId: 'kakatiya-dynasty',
      reason: 'రామప్ప గుడిని కట్టించిన కాకతీయుల పూర్తి చరిత్ర',
    },
    {
      targetLessonId: 'temple-thanjavur-periya-kovil',
      reason: 'మరో దక్షిణ భారత ఇంజనీరింగ్ అద్భుతం — తంజావూరు పెరియ కోవిల్',
    },
  ],
  'temple-thanjavur-periya-kovil': [
    {
      targetLessonId: 'personality-rajendra-chola',
      reason: 'తంజావూరు చోళుల సముద్ర సామ్రాజ్యం — రాజేంద్ర చోళుడు',
    },
    {
      targetLessonId: 'temple-kailasanatha-ellora',
      reason: 'తర్వాతి శిలా అద్భుతం — ఎల్లోరా కైలాసనాథ ఆలయం',
    },
  ],
  'temple-kailasanatha-ellora': [
    {
      targetLessonId: 'personality-amoghavarsha',
      reason: 'ఎల్లోరాను కట్టిన రాష్ట్రకూట వంశపు గొప్ప చక్రవర్తి',
    },
    {
      targetLessonId: 'temple-belur-halebidu',
      reason: 'తర్వాతి శిల్ప అద్భుతం — బేలూరు & హళేబీడు',
    },
  ],
  'temple-belur-halebidu': [
    {
      targetLessonId: 'chalukya-dynasty',
      reason: 'హొయసలులు ఎలా ఎదిగారో — 6వ–12వ శతాబ్దపు దక్షిణ భారత చరిత్ర',
    },
    {
      targetLessonId: 'temple-konark-sun',
      reason: 'తర్వాతి ఆలయ అద్భుతం — కోణార్క్ సూర్య దేవాలయం',
    },
  ],
  'monument-egyptian-pyramids': [
    {
      targetLessonId: 'myth-gilgamesh',
      reason: 'పిరమిడ్ల కాలానికి దగ్గరగా రాసిన ప్రపంచ తొలి మహాకావ్యం',
    },
  ],
};

export function getConnectedNextStories(lessonId: string): ResolvedConnectedStory[] {
  const lessonMap = new Map<string, RulerLesson>(
    ALL_CHARITRA_LESSONS.map((lesson) => [lesson.id, lesson])
  );

  const curated = CURATED_STORY_BRIDGES[lessonId];
  if (curated && curated.length > 0) {
    const resolved: ResolvedConnectedStory[] = [];
    for (const item of curated) {
      const target = lessonMap.get(item.targetLessonId);
      if (target && target.id !== lessonId) {
        resolved.push({ lesson: target, reason: item.reason });
      }
    }
    if (resolved.length > 0) {
      return resolved;
    }
  }

  // Fallback: next chronological lesson in the same module
  const section = CHARITRA_SECTIONS.find((sec) =>
    sec.lessons.some((lesson) => lesson.id === lessonId)
  );
  if (!section) return [];

  const idx = section.lessons.findIndex((lesson) => lesson.id === lessonId);
  if (idx === -1 || idx + 1 >= section.lessons.length) return [];

  const nextLesson = section.lessons[idx + 1];
  return [
    {
      lesson: nextLesson,
      reason: `${section.title} · తర్వాతి అధ్యాయం`,
    },
  ];
}
