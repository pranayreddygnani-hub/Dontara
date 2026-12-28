export type AppScript = 'telugu' | 'tenglish';

const CONSONANTS: Record<string, string> = {
  '\u0C15': 'k',   // క
  '\u0C16': 'kh',  // ఖ
  '\u0C17': 'g',   // గ
  '\u0C18': 'gh',  // ఘ
  '\u0C19': 'ng',  // ఙ
  '\u0C1A': 'ch',  // చ
  '\u0C1B': 'chh', // ఛ
  '\u0C1C': 'j',   // జ
  '\u0C1D': 'jh',  // ఝ
  '\u0C1E': 'ny',  // ఞ
  '\u0C1F': 't',   // ట
  '\u0C20': 'th',  // ఠ
  '\u0C21': 'd',   // డ
  '\u0C22': 'dh',  // ఢ
  '\u0C23': 'n',   // ణ
  '\u0C24': 't',   // త
  '\u0C25': 'th',  // థ
  '\u0C26': 'd',   // ద
  '\u0C27': 'dh',  // ధ
  '\u0C28': 'n',   // న
  '\u0C2A': 'p',   // ప
  '\u0C2B': 'ph',  // ఫ
  '\u0C2C': 'b',   // బ
  '\u0C2D': 'bh',  // భ
  '\u0C2E': 'm',   // మ
  '\u0C2F': 'y',   // య
  '\u0C30': 'r',   // ర
  '\u0C31': 'r',   // ఱ
  '\u0C32': 'l',   // ల
  '\u0C33': 'l',   // ళ
  '\u0C34': 'zh',  // ఴ
  '\u0C35': 'v',   // వ
  '\u0C36': 'sh',  // శ
  '\u0C37': 'sh',  // ష
  '\u0C38': 's',   // స
  '\u0C39': 'h',   // హ
  '\u0C58': 'ts',  // ౘ
  '\u0C59': 'dz',  // ౙ
};

const INDEPENDENT_VOWELS: Record<string, string> = {
  '\u0C05': 'a',   // అ
  '\u0C06': 'aa',  // ఆ
  '\u0C07': 'i',   // ఇ
  '\u0C08': 'ee',  // ఈ
  '\u0C09': 'u',   // ఉ
  '\u0C0A': 'oo',  // ఊ
  '\u0C0B': 'ru',  // ఋ
  '\u0C0C': 'lu',  // ఌ
  '\u0C0E': 'e',   // ఎ
  '\u0C0F': 'e',   // ఏ
  '\u0C10': 'ai',  // ఐ
  '\u0C12': 'o',   // ఒ
  '\u0C13': 'o',   // ఓ
  '\u0C14': 'au',  // ఔ
  '\u0C60': 'roo', // ౠ
  '\u0C61': 'loo', // ౡ
};

const VOWEL_SIGNS: Record<string, string> = {
  '\u0C3E': 'a',   // ా
  '\u0C3F': 'i',   // ి
  '\u0C40': 'ee',  // ీ
  '\u0C41': 'u',   // ు
  '\u0C42': 'oo',  // ూ
  '\u0C43': 'ru',  // ృ
  '\u0C44': 'roo', // ౄ
  '\u0C46': 'e',   // ె
  '\u0C47': 'e',   // ే
  '\u0C48': 'ai',  // ై
  '\u0C4A': 'o',   // ొ
  '\u0C4B': 'o',   // ో
  '\u0C4C': 'au',  // ౌ
};

const VIRAMA = '\u0C4D';       // ్
const ANUSVARA = '\u0C02';     // ం
const VISARGA = '\u0C03';      // ః
const CHANDRABINDU = '\u0C01'; // ఁ

const LABIAL_CONSONANTS = new Set(['\u0C2A', '\u0C2B', '\u0C2C', '\u0C2D', '\u0C2E']); // ప ఫ బ భ మ

const TELUGU_DIGITS: Record<string, string> = {
  '\u0C66': '0',
  '\u0C67': '1',
  '\u0C68': '2',
  '\u0C69': '3',
  '\u0C6A': '4',
  '\u0C6B': '5',
  '\u0C6C': '6',
  '\u0C6D': '7',
  '\u0C6E': '8',
  '\u0C6F': '9',
};

// Exact phrase / word replacements applied before transliteration so familiar loanwords & proper names read naturally.
const PHRASE_REPLACEMENTS: Array<[string, string]> = [
  ['క్రీ.శ.', 'CE'],
  ['క్రీ.పూ.', 'BCE'],
  ['క్రీ. శ.', 'CE'],
  ['క్రీ. పూ.', 'BCE'],
  ['వాయిస్ రీడర్', 'voice reader'],
  ['హోమ్‌కు', 'Home ku'],
  ['క్విజ్‌కు', 'Quiz ku'],
  ['క్విజ్', 'Quiz'],
  ['ఎపిసోడ్‌కు', 'episode ku'],
  ['ఎపిసోడ్లు', 'episodes'],
  ['ఎపిసోడ్', 'episode'],
  ['మాడ్యూల్', 'module'],
  ['బ్రౌజర్‌లో', 'browser lo'],
  ['స్మార్ట్‌ఫోన్లు', 'smartphones'],
  ['స్మార్ట్‌ఫోన్', 'smartphone'],
  ['ఫోన్‌లో', 'phone lo'],
  ['ఫోను', 'phone'],
  ['ఫోన్', 'phone'],
  ['కంప్యూటర్', 'computer'],
  ['యూనికోడ్', 'Unicode'],
  ['డెబిట్', 'Debit'],
  ['క్రెడిట్', 'Credit'],
  ['కార్డులు', 'cards'],
  ['కార్డును', 'card nu'],
  ['కార్డుపై', 'card pai'],
  ['కార్డు', 'card'],
  ['కార్డ్', 'card'],
  ['లింక్‌పై', 'link pai'],
  ['లింక్', 'link'],
  ['అన్‌లాక్', 'unlock'],
  ['రీసెట్', 'reset'],
  ['స్ట్రీక్', 'streak'],
  ['పేవాల్', 'paywall'],
  ['హోలోగ్రాఫిక్', 'holographic'],
  ['ఇస్లామిక్', 'Islamic'],
  ['ఇస్లాం', 'Islam'],
  ['ముహమ్మద్', 'Muhammad'],
  ['మక్కా', 'Mecca'],
  ['మదీనా', 'Medina'],
  ['డమాస్కస్', 'Damascus'],
  ['జెరూసలేం', 'Jerusalem'],
  ['ఉమయ్యద్', 'Umayyad'],
  ['రాషిదూన్', 'Rashidun'],
  ['అబ్బాసిడ్', 'Abbasid'],
  ['ఖలీఫాత్', 'Caliphate'],
  ['ఖలీఫాలు', 'Khalifalu'],
  ['ఖలీఫా', 'Khalifa'],
  ['గిల్గమేష్', 'Gilgamesh'],
  ['ఎన్కిడు', 'Enkidu'],
  ['ఉరుక్', 'Uruk'],
  ['ఉత్నాపిష్టిమ్', 'Utnapishtim'],
  ['హుంబాబా', 'Humbaba'],
  ['ఇష్తార్', 'Ishtar'],
  ['యూఫ్రటీస్', 'Euphrates'],
  ['మెసొపొటేమియా', 'Mesopotamia'],
  ['సుమేరియన్', 'Sumerian'],
  ['అక్కాడియన్', 'Akkadian'],
  ['రోమన్', 'Roman'],
  ['రోమ్‌ను', 'Rome nu'],
  ['రోములస్', 'Romulus'],
  ['రోమ్', 'Rome'],
  ['టైబర్', 'Tiber'],
  ['లాటిన్', 'Latin'],
  ['లీగ్', 'League'],
  ['క్యూనిఫాం', 'cuneiform'],
  ['సెనేట్', 'Senate'],
  ['సెనేటర్లు', 'Senators'],
  ['కాన్సుల్స్', 'Consuls'],
  ['బ్రూటస్', 'Brutus'],
  ['స్పెయిన్', 'Spain'],
  ['సింధు', 'Sindhu'],
  ['విజయనగర', 'Vijayanagara'],
  ['విజయనగరం', 'Vijayanagaram'],
  ['కాకతీయ', 'Kakatiya'],
  ['ఓరుగల్లు', 'Orugallu'],
  ['బెజవాడ', 'Bejawada'],
  ['తెలుగు', 'Telugu'],
  ['తెంగ్లిష్', 'Tenglish'],
  ['కన్నడ', 'Kannada'],
  ['తమిళ', 'Tamil'],
  ['భారతదేశాన్ని', 'Bharata desanni'],
  ['భారతం', 'Bharatam'],
  ['భారత', 'Bharata'],
  ['దొంతరలో', 'Dontara lo'],
  ['దొంతర', 'Dontara'],
  ['అలనాడులో', 'Alanaadu lo'],
  ['అలనాడు', 'Alanaadu'],
  ['విజయగాథ', 'Vijayagatha'],
  ['కుతుబ్‌షాహీ', 'Qutb Shahi'],
  ['గోల్కొండ', 'Golconda'],
  ['హైదరాబాద్', 'Hyderabad'],
  ['విజయవాడ', 'Vijayawada'],
  ['మద్రాసు', 'Madras'],
  ['క్రీ.', 'CE'],
  ['బ్యాంకు', 'bank'],
  ['బస్సు', 'bus'],
  ['రైలు', 'rail'],
  ['డాక్టరు', 'doctor'],
  ['స్కూలు', 'school'],
  ['ఆఫీసుకి', 'office ki'],
  ['ఆంగ్ల', 'English'],
  ['అరబిక్', 'Arabic'],
  ['పర్షియన్', 'Persian'],
  ['ఉర్దూ', 'Urdu'],
  ['బైజాంటైన్', 'Byzantine'],
  ['ఓటీటీ', 'OTT'],
  ['సినిమాలు', 'cinemalu'],
  ['ఫాంట్లు', 'fonts'],
  ['టైప్‌రైటర్', 'typewriter'],
  ['ప్యాక్', 'pack'],
  ['మౌస్', 'mouse'],
  ['ఆడియో', 'audio'],
  ['ఆఫ్‌లైన్', 'offline'],
  ['ఆటో-ప్లే', 'auto-play'],
  ['వాట్సాప్‌లో', 'WhatsApp lo'],
  ['వాట్సాప్', 'WhatsApp'],
  ['ఇన్‌స్టాగ్రామ్', 'Instagram'],
  ['ఇన్‌స్టాల్', 'install'],
  ['యాప్‌లా', 'app la'],
  ['యాప్', 'App'],
  ['హోమ్ స్క్రీన్‌కు', 'Home screen ku'],
  ['హోమ్ స్క్రీన్‌పై', 'Home screen pai'],
  ['హోమ్ స్క్రీన్', 'Home screen'],
  ['ఐఫోన్‌లో', 'iPhone lo'],
  ['ఐఫోన్', 'iPhone'],
  ['సఫారీ', 'Safari'],
  ['క్రోమ్', 'Chrome'],
  ['బ్రౌజర్', 'browser'],
  ['మెనూ', 'menu'],
  ['బటన్', 'button'],
  ['స్క్రోల్', 'scroll'],
  ['సెకన్లలో', 'seconds lo'],
  ['కాపీ', 'copy'],
  ['డిజిటల్', 'digital'],
  ['మేడమ్ మేరీ క్యూరీ', 'Madam Marie Curie'],
  ['మేడం మేరీ క్యూరీ', 'Madam Marie Curie'],
  ['మేడమ్', 'Madam'],
  ['మేడం', 'Madam'],
  ['మేరీ', 'Marie'],
  ['పెటిట్స్ క్యూరీస్', 'Petites Curies'],
  ['పెటిట్స్', 'Petites'],
  ['క్యూరీస్', 'Curies'],
  ['క్యూరీకి', 'Curie ki'],
  ['క్యూరీని', 'Curie ni'],
  ['క్యూరీయే', 'Curie ye'],
  ['క్యూరీ', 'Curie'],
  ['పియర్', 'Pierre'],
  ['పొలోనియం', 'Polonium'],
  ['రేడియం', 'Radium'],
  ['ఎక్స్-రే', 'X-ray'],
  ['నోబెల్', 'Nobel'],
  ['వార్సా', 'Warsaw'],
  ['పారిస్', 'Paris'],
  ['పోలాండ్', 'Poland'],
  ['ఫ్రాన్స్', 'France'],
  ['సోర్బోన్', 'Sorbonne'],
  ['సర్ ఐజాక్ న్యూటన్', 'Sir Isaac Newton'],
  ['ఐజాక్', 'Isaac'],
  ['న్యూటన్', 'Newton'],
  ['వూల్స్‌థోర్ప్', 'Woolsthorpe'],
  ['కేంబ్రిడ్జ్', 'Cambridge'],
  ['ప్రిన్సిపియా', 'Principia'],
  ['ప్రిజం', 'prism'],
  ['రాయల్ సొసైటీ', 'Royal Society'],
  ['ఇంజనీరింగ్', 'engineering'],
  ['ఇంజనీర్', 'engineer'],
  ['ఆల్బర్ట్ ఐన్‌స్టీన్', 'Albert Einstein'],
  ['ఆల్బర్ట్', 'Albert'],
  ['ఐన్‌స్టీన్', 'Einstein'],
  ['ఉల్మ్', 'Ulm'],
  ['బెర్న్', 'Bern'],
  ['పేటెంట్', 'patent'],
  ['ప్రిన్స్‌టన్', 'Princeton'],
  ['ఫోటోఎలెక్ట్రిక్', 'photoelectric'],
  ['స్విట్జర్లాండ్', 'Switzerland'],
  ['మార్టిన్ లూథర్ కింగ్ జూనియర్', 'Martin Luther King Jr.'],
  ['మార్టిన్ లూథర్', 'Martin Luther'],
  ['మార్టిన్', 'Martin'],
  ['లూథర్', 'Luther'],
  ['జూనియర్', 'Jr.'],
  ['ఐస్లెబెన్', 'Eisleben'],
  ['విట్టెన్‌బర్గ్', 'Wittenberg'],
  ['వార్మ్స్', 'Worms'],
  ['జర్మనీ', 'Germany'],
  ['జర్మన్', 'German'],
  ['అమెరికా', 'America'],
  ['అట్లాంటా', 'Atlanta'],
  ['మాంట్‌గోమరీ', 'Montgomery'],
  ['సెల్మా', 'Selma'],
  ['వాషింగ్టన్', 'Washington'],
  ['మార్చ్', 'March'],
  ['ఓటు', 'vote'],
  ['మహాత్మా గాంధీ', 'Mahatma Gandhi'],
  ['మార్క్సిజం', 'Marxism'],
  ['కార్ల్ మార్క్స్', 'Karl Marx'],
  ['మార్క్స్', 'Marx'],
  ['ఫ్రెడరిక్ ఏంగెల్స్', 'Friedrich Engels'],
  ['ఏంగెల్స్', 'Engels'],
  ['రష్యా', 'Russia'],
  ['సోవియట్', 'Soviet'],
  ['నాజీయిజం', 'Nazism'],
  ['నాజీ', 'Nazi'],
  ['హిట్లర్', 'Hitler'],
  ['హోలోకాస్ట్', 'Holocaust'],
  ['న్యూరెంబర్గ్', 'Nuremberg'],
  ['యూరప్', 'Europe'],
  ['కంపెనీలు', 'companies'],
  ['కంపెనీ', 'company'],
  ['ఆఫ్రికా', 'Africa'],
  ['బ్రిటిష్', 'British'],
  ['బ్రిటన్', 'Britain'],
  ['ఇంగ్లాండ్', 'England'],
  ['యేసు క్రీస్తు', 'Jesus Christ'],
  ['క్రీస్తు', 'Christ'],
  ['సెయింట్ థామస్', 'Saint Thomas'],
  ['సెయింట్ పాల్', 'Saint Paul'],
  ['సెయింట్ పీటర్', 'Saint Peter'],
  ['సెయింట్', 'Saint'],
  ['కాన్‌స్టాంటినోపుల్', 'Constantinople'],
  ['కాన్‌స్టాంటైన్', 'Constantine'],
  ['మిలాన్', 'Milan'],
  ['నిసియా', 'Nicaea'],
  ['థియోడోసియస్', 'Theodosius'],
  ['బైబిల్', 'Bible'],
  ['ఆర్థోడాక్స్', 'Orthodox'],
  ['కాథలిక్', 'Catholic'],
  ['ప్రొటెస్టంట్', 'Protestant'],
  ['హగియా సోఫియా', 'Hagia Sophia'],
  ['కేథడ్రల్', 'Cathedral'],
  ['గుటెన్‌బర్గ్', 'Gutenberg'],
  ['ట్రెంట్', 'Trent'],
  ['పెంతెకొస్తు', 'Pentecost'],
  ['స్టోన్‌హెంజ్', 'Stonehenge'],
  ['సాలిస్‌బరీ', 'Salisbury'],
  ['బ్లూస్టోన్స్', 'bluestones'],
  ['సార్సెన్', 'sarsen'],
  ['ఈజిప్ట్', 'Egypt'],
  ['గీజా', 'Giza'],
  ['పిరమిడ్లు', 'Pyramids'],
  ['పిరమిడ్', 'Pyramid'],
  ['నైలు', 'Nile'],
  ['స్లెడ్జ్', 'sledge'],
  ['మోవాయ్', 'Moai'],
  ['ఈస్టర్', 'Easter'],
  ['రాపా నుయ్', 'Rapa Nui'],
  ['పాలినేషియన్', 'Polynesian'],
  ['పసిఫిక్', 'Pacific'],
  ['గ్రానైట్', 'granite'],
  ['క్యాలెండర్', 'calendar'],
  ['లేత్', 'lathe'],
  ['బ్లాక్ పగోడా', 'Black Pagoda'],
  ['కి.మీ.', 'km'],
  ['సి. పి. బ్రౌన్', 'C. P. Brown'],
  ['వాస్కో డ గామా', 'Vasco da Gama'],
  ['పోర్చుగీసు', 'Portuguese'],
  ['డచ్', 'Dutch'],
  ['డొమింగో పేస్', 'Domingo Paes'],
  ['నూనిజ్', 'Nuniz'],
  ['చైనా', 'China'],
  ['అరేబియా', 'Arabia'],
  ['అరబ్', 'Arab'],
  ['హ్యూయెన్ త్సాంగ్', 'Hiuen Tsang'],
];

const TELUGU_CHAR_RE = /[\u0C00-\u0C7F]/;

function transliterateTeluguRaw(input: string): string {
  let text = input;
  for (const [src, target] of PHRASE_REPLACEMENTS) {
    if (text.includes(src)) {
      text = text.split(src).join(target);
    }
  }

  let out = '';
  let i = 0;
  const len = text.length;

  while (i < len) {
    const ch = text[i];

    // Strip invisible joiners inside Telugu words, but insert a space when a
    // replaced English proper noun is joined to a Telugu case suffix via ZWNJ
    if (ch === '\u200C' || ch === '\u200D') {
      const next = text[i + 1];
      if (
        out.length > 0 &&
        /[A-Za-z0-9.]$/.test(out) &&
        next &&
        TELUGU_CHAR_RE.test(next)
      ) {
        out += ' ';
      }
      i += 1;
      continue;
    }

    if (TELUGU_DIGITS[ch]) {
      out += TELUGU_DIGITS[ch];
      i += 1;
      continue;
    }

    // Special consonant cluster: జ్ఞ (జ + ్ + ఞ) -> gn
    if (
      ch === '\u0C1C' &&
      i + 2 < len &&
      text[i + 1] === VIRAMA &&
      text[i + 2] === '\u0C1E'
    ) {
      const after = text[i + 3];
      if (after === VIRAMA) {
        out += 'gn';
        i += 4;
      } else if (after && VOWEL_SIGNS[after] !== undefined) {
        out += 'gn' + VOWEL_SIGNS[after];
        i += 4;
      } else {
        out += 'gna';
        i += 3;
      }
      continue;
    }

    if (CONSONANTS[ch]) {
      const base = CONSONANTS[ch];
      const next = text[i + 1];
      if (next === VIRAMA) {
        out += base;
        i += 2;
      } else if (next && VOWEL_SIGNS[next] !== undefined) {
        out += base + VOWEL_SIGNS[next];
        i += 2;
      } else {
        out += base + 'a';
        i += 1;
      }
      continue;
    }

    if (INDEPENDENT_VOWELS[ch]) {
      out += INDEPENDENT_VOWELS[ch];
      i += 1;
      continue;
    }

    if (ch === ANUSVARA) {
      const next = text[i + 1];
      if (next && LABIAL_CONSONANTS.has(next)) {
        out += 'm';
      } else if (!next || !TELUGU_CHAR_RE.test(next)) {
        out += 'm';
      } else {
        out += 'n';
      }
      i += 1;
      continue;
    }

    if (ch === VISARGA) {
      out += 'h';
      i += 1;
      continue;
    }

    if (ch === CHANDRABINDU) {
      out += 'n';
      i += 1;
      continue;
    }

    if (VOWEL_SIGNS[ch] !== undefined) {
      out += VOWEL_SIGNS[ch];
      i += 1;
      continue;
    }

    if (ch === VIRAMA) {
      i += 1;
      continue;
    }

    out += ch;
    i += 1;
  }

  return out;
}

function polishCasing(raw: string): string {
  // Collapse redundant parentheticals like "Marxism (Marxism)" created when Telugu already had an English gloss
  const deduped = raw.replace(
    /\b([A-Za-z][A-Za-z0-9.'-]+(?:\s+[A-Za-z0-9.'-]+){0,3})\s*\(\s*\1\s*\)/gi,
    '$1'
  );
  // Capitalize first letter of the string, after sentence breaks, or after separators/opening quotes.
  return deduped.replace(
    /(^|[.!?]\s+|\n[•\-*]\s*|\n+|·\s*|–\s*|—\s*|&\s*|\(\s*|(?<=^|[\s(])")([a-z])/g,
    (_, prefix: string, letter: string) => prefix + letter.toUpperCase()
  );
}

const cache = new Map<string, string>();
const MAX_CACHE_SIZE = 2000;

export function toTenglish(text: string): string {
  if (!text || !TELUGU_CHAR_RE.test(text)) {
    return text;
  }

  const cached = cache.get(text);
  if (cached !== undefined) {
    return cached;
  }

  const result = polishCasing(transliterateTeluguRaw(text));
  if (cache.size >= MAX_CACHE_SIZE) {
    cache.clear();
  }
  cache.set(text, result);
  return result;
}

export function formatForScript(text: string, script: AppScript): string {
  return script === 'tenglish' ? toTenglish(text) : text;
}
