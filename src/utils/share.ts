import { RulerLesson } from '../types';

export function buildStoryDeepLink(lessonId: string, cardIndex = 0): string {
  if (typeof window === 'undefined') {
    return `#story/${encodeURIComponent(lessonId)}/${cardIndex}`;
  }
  const baseUrl = `${window.location.origin}${window.location.pathname}`;
  return `${baseUrl}#story/${encodeURIComponent(lessonId)}/${cardIndex}`;
}

export function buildStoryShareText(
  lesson: RulerLesson,
  cardIndex: number,
  translate: (text: string) => string,
  cardHeading?: string
): string {
  const url = buildStoryDeepLink(lesson.id, cardIndex);
  const title = translate(lesson.name);
  const hook = translate(cardHeading ? `${cardHeading} — ${lesson.hook}` : lesson.hook);
  const cta = translate('దొంతరలో తెలుగు ఆడియో కథ & యుద్ధ పటాలు వినండి:');
  return `🎧 ${title}\n${hook}\n\n${cta}\n${url}`;
}

export function buildQuizShareText(
  lesson: RulerLesson,
  score: number,
  total: number,
  translate: (text: string) => string
): string {
  const url = buildStoryDeepLink(lesson.id, 0);
  const headline = translate(
    `దొంతరలో "${lesson.name}" క్విజ్‌లో ${score}/${total} స్కోరు సాధించాను!`
  );
  const cta = translate('మీరూ ఈ తెలుగు చరిత్ర కథ విని క్విజ్ ఆడండి:');
  return `🏆 ${headline}\n\n${cta}\n${url}`;
}

export function getWhatsAppShareUrl(message: string): string {
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

export async function copyShareText(message: string): Promise<boolean> {
  if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText) {
    return false;
  }
  try {
    await navigator.clipboard.writeText(message);
    return true;
  } catch {
    return false;
  }
}
