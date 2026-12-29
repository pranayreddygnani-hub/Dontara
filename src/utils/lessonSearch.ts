import { CharitraSection } from '../charitra/sections';
import { RulerLesson } from '../types';
import { formatForScript } from './tenglish';

export interface IndexedLesson {
  lesson: RulerLesson;
  section: CharitraSection;
  titleRaw: string;
  titleFolded: string;
  metaRaw: string;
  metaFolded: string;
  bodyRaw: string;
  bodyFolded: string;
}

export interface LessonSearchResult {
  lesson: RulerLesson;
  section: CharitraSection;
  score: number;
}

function normalizeRaw(input: string): string {
  return input
    .toLowerCase()
    .replace(/['’`\-_·.,!?;:()[\]/\\]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Phonetic folding for Latin / Tenglish search so common spelling variations
 * (e.g. kakatiya / kaakateeya, vijayanagara / vijayanagaram, ramappa / ramapa)
 * match reliably regardless of how a listener spells Telugu words in English.
 */
function foldLatinPhonetic(input: string): string {
  const base = normalizeRaw(input);
  if (!/[a-z]/.test(base)) return base;

  return base
    .replace(/aa+/g, 'a')
    .replace(/ee+/g, 'i')
    .replace(/ii+/g, 'i')
    .replace(/oo+/g, 'u')
    .replace(/uu+/g, 'u')
    .replace(/ou/g, 'au')
    .replace(/w/g, 'v')
    .replace(/ph/g, 'f')
    .replace(/sh/g, 's')
    .replace(/chh/g, 'ch')
    .replace(/th/g, 't')
    .replace(/dh/g, 'd')
    .replace(/bh/g, 'b')
    .replace(/kh/g, 'k')
    .replace(/gh/g, 'g')
    .replace(/jh/g, 'j')
    .replace(/([a-z])\1+/g, '$1');
}

function toBilingualSearchBlob(parts: Array<string | undefined>): { raw: string; folded: string } {
  const cleanParts = parts.filter((p): p is string => Boolean(p && p.trim()));
  const combined = cleanParts.join(' ');
  const tenglish = formatForScript(combined, 'tenglish');
  const raw = normalizeRaw(`${combined} ${tenglish}`);
  const folded = foldLatinPhonetic(`${combined} ${tenglish}`);
  return { raw, folded };
}

export function buildLessonSearchIndex(sections: CharitraSection[]): IndexedLesson[] {
  const index: IndexedLesson[] = [];

  for (const section of sections) {
    for (const lesson of section.lessons) {
      const titleBlob = toBilingualSearchBlob([
        lesson.name,
        lesson.englishName,
        lesson.id.replace(/-/g, ' '),
      ]);

      const metaBlob = toBilingualSearchBlob([
        lesson.dynasty,
        lesson.era,
        lesson.titleBadge,
        lesson.capitalCity,
        section.title,
        section.folderLabel,
      ]);

      const cardHeadings = lesson.cards.map((c) => c.heading).join(' ');
      const bodyBlob = toBilingualSearchBlob([lesson.hook, lesson.cardQuote, cardHeadings]);

      index.push({
        lesson,
        section,
        titleRaw: titleBlob.raw,
        titleFolded: titleBlob.folded,
        metaRaw: metaBlob.raw,
        metaFolded: metaBlob.folded,
        bodyRaw: bodyBlob.raw,
        bodyFolded: bodyBlob.folded,
      });
    }
  }

  return index;
}

export function searchLessons(
  index: IndexedLesson[],
  rawQuery: string
): LessonSearchResult[] {
  const queryRaw = normalizeRaw(rawQuery);
  if (!queryRaw) return [];

  const queryTenglish = normalizeRaw(formatForScript(rawQuery, 'tenglish'));
  const queryFolded = foldLatinPhonetic(queryTenglish || queryRaw);

  const rawTokens = queryRaw.split(' ').filter(Boolean);
  const foldedTokens = queryFolded.split(' ').filter(Boolean);
  const tokens = rawTokens.map((tok, i) => ({
    raw: tok,
    folded: foldedTokens[i] ?? foldLatinPhonetic(tok),
  }));

  const results: LessonSearchResult[] = [];

  for (const entry of index) {
    let totalScore = 0;
    let allTokensMatch = true;

    for (const token of tokens) {
      let tokenScore = 0;

      if (entry.titleRaw.includes(token.raw)) {
        tokenScore = Math.max(tokenScore, 90);
        if (entry.titleRaw.startsWith(token.raw) || entry.titleRaw.includes(` ${token.raw}`)) {
          tokenScore += 25;
        }
      } else if (token.folded.length >= 2 && entry.titleFolded.includes(token.folded)) {
        tokenScore = Math.max(tokenScore, 75);
        if (
          entry.titleFolded.startsWith(token.folded) ||
          entry.titleFolded.includes(` ${token.folded}`)
        ) {
          tokenScore += 20;
        }
      }

      if (entry.metaRaw.includes(token.raw)) {
        tokenScore = Math.max(tokenScore, 45);
      } else if (token.folded.length >= 2 && entry.metaFolded.includes(token.folded)) {
        tokenScore = Math.max(tokenScore, 35);
      }

      if (entry.bodyRaw.includes(token.raw)) {
        tokenScore = Math.max(tokenScore, 20);
      } else if (token.folded.length >= 2 && entry.bodyFolded.includes(token.folded)) {
        tokenScore = Math.max(tokenScore, 14);
      }

      if (tokenScore === 0) {
        allTokensMatch = false;
        break;
      }

      totalScore += tokenScore;
    }

    if (allTokensMatch) {
      // Bonus for full phrase match in title
      if (entry.titleRaw.includes(queryRaw) || (queryFolded.length >= 3 && entry.titleFolded.includes(queryFolded))) {
        totalScore += 40;
      }
      results.push({
        lesson: entry.lesson,
        section: entry.section,
        score: totalScore,
      });
    }
  }

  results.sort((a, b) => b.score - a.score || a.lesson.order - b.lesson.order);
  return results;
}
