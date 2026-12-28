import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

export interface SpokenInput {
  cardId?: string;
  lessonName?: string;
  cardIndex?: number;
  heading?: string;
  body?: string;
}

export const PUBLIC_AUDIO_DIR = path.resolve(process.cwd(), 'public', 'audio');
export const AUDIO_MANIFEST_PATH = path.join(PUBLIC_AUDIO_DIR, 'manifest.json');
export const AUDIO_HASHES_PATH = path.join(PUBLIC_AUDIO_DIR, 'hashes.json');

export function sanitizeCardId(cardId: string): string {
  return cardId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 100);
}

export function computeSpokenScriptHash(spokenScript: string): string {
  return crypto.createHash('sha256').update(spokenScript.trim(), 'utf8').digest('hex').slice(0, 16);
}

export function polishTeluguForSpeech(text: string): string {
  return (
    text
      // Remove pure-English parenthetical glosses like "(Sandbox Foundation)" or "(1213 CE)"
      .replace(/\(\s*[A-Za-z0-9\s.,'&/+–-]+\s*\)/g, '')
      // Turn Telugu parenthetical explanations into natural spoken clauses
      .replace(/\(([^)]+)\)/g, ', $1, ')
      // Expand common Telugu abbreviations for natural ear-friendly pronunciation
      .replace(/క్రీ\.శ\./g, 'క్రీస్తు శకం ')
      .replace(/క్రీ\.పూ\./g, 'క్రీస్తు పూర్వం ')
      .replace(/కి\.మీ\./g, 'కిలోమీటర్ల ')
      .replace(/(\d+)\s*మీ\./g, '$1 మీటర్ల ')
      .replace(/(\d+)\s*గం\./g, '$1 గంటల ')
      // Expand year/number ranges like "543 – 566" -> "543 నుండి 566 వరకు"
      .replace(/(\d+)\s*[–-]\s*(\d+)/g, '$1 నుండి $2 వరకు')
      // Replace symbols with natural spoken Telugu connectors/pauses
      .replace(/\s*&\s*/g, ' ఇంకా ')
      .replace(/\s*[—·]\s*/g, ', ')
      .replace(/["'“”‘’*#_`~[\]]/g, '')
      .replace(/\n+/g, '. ')
      .replace(/,\s*,+/g, ',')
      .replace(/\.\s*\.+/g, '.')
      .replace(/\s+/g, ' ')
      .trim()
  );
}

export function buildSpokenTeluguScript(input: SpokenInput): string {
  const rawHeading = (input.heading ?? '').trim().slice(0, 400);
  const rawBody = (input.body ?? '').trim().slice(0, 3500);
  const rawLessonName = (input.lessonName ?? '').trim().slice(0, 200);
  const cardIndex = typeof input.cardIndex === 'number' ? input.cardIndex : 0;

  const cleanHeading = polishTeluguForSpeech(rawHeading.replace(/^\d+\.\s*/, ''));
  const cleanBody = polishTeluguForSpeech(rawBody);
  const cleanLesson = polishTeluguForSpeech(rawLessonName);

  const parts: string[] = [];
  if (cardIndex === 0 && cleanLesson && !cleanHeading.includes(cleanLesson.split(' ')[0])) {
    parts.push(`${cleanLesson}.`);
  }
  if (cleanHeading) {
    parts.push(
      cleanHeading.endsWith('.') || cleanHeading.endsWith('!') || cleanHeading.endsWith('?')
        ? cleanHeading
        : `${cleanHeading}.`
    );
  }
  if (cleanBody) {
    parts.push(cleanBody);
  }
  return parts.join(' ').replace(/\s+/g, ' ').trim();
}

export function ensurePublicAudioDir(): void {
  try {
    fs.mkdirSync(PUBLIC_AUDIO_DIR, { recursive: true });
  } catch {
    // Ignore read-only filesystem errors
  }
}

export function readAudioManifest(): Record<string, string> {
  try {
    if (!fs.existsSync(AUDIO_MANIFEST_PATH)) return {};
    const raw = fs.readFileSync(AUDIO_MANIFEST_PATH, 'utf8');
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, string>;
    }
  } catch {
    // Ignore malformed manifest
  }
  return {};
}

export function writeAudioManifest(manifest: Record<string, string>): void {
  try {
    ensurePublicAudioDir();
    const sorted = Object.fromEntries(
      Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b))
    );
    fs.writeFileSync(AUDIO_MANIFEST_PATH, `${JSON.stringify(sorted, null, 2)}\n`, 'utf8');
  } catch {
    // Ignore write failures on read-only hosts
  }
}

export function readAudioHashes(): Record<string, string> {
  try {
    if (!fs.existsSync(AUDIO_HASHES_PATH)) return {};
    const raw = fs.readFileSync(AUDIO_HASHES_PATH, 'utf8');
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, string>;
    }
  } catch {
    // Ignore malformed hashes file
  }
  return {};
}

export function writeAudioHashes(hashes: Record<string, string>): void {
  try {
    ensurePublicAudioDir();
    const sorted = Object.fromEntries(
      Object.entries(hashes).sort(([a], [b]) => a.localeCompare(b))
    );
    fs.writeFileSync(AUDIO_HASHES_PATH, `${JSON.stringify(sorted, null, 2)}\n`, 'utf8');
  } catch {
    // Ignore write failures on read-only hosts
  }
}

export function saveStaticAudioFile(
  cardId: string,
  audioBuffer: Buffer,
  ext: 'mp3' | 'wav' = 'wav',
  spokenScriptHash?: string
): string | null {
  try {
    ensurePublicAudioDir();
    const safeId = sanitizeCardId(cardId);
    if (!safeId) return null;
    const filename = `${safeId}.${ext}`;
    const targetPath = path.join(PUBLIC_AUDIO_DIR, filename);
    fs.writeFileSync(targetPath, audioBuffer);
    const versionSuffix = spokenScriptHash ? `?v=${spokenScriptHash.slice(0, 8)}` : '';
    const publicUrl = `/audio/${filename}${versionSuffix}`;
    const manifest = readAudioManifest();
    manifest[cardId] = publicUrl;
    writeAudioManifest(manifest);
    if (spokenScriptHash) {
      const hashes = readAudioHashes();
      hashes[cardId] = spokenScriptHash;
      writeAudioHashes(hashes);
    }
    return publicUrl;
  } catch {
    return null;
  }
}

export function getExistingStaticAudio(cardId: string): {
  publicUrl: string;
  filePath: string;
  mimeType: string;
} | null {
  if (!cardId) return null;
  const manifest = readAudioManifest();
  const mappedUrl = manifest[cardId];
  const candidates: string[] = [];
  if (mappedUrl && mappedUrl.startsWith('/audio/')) {
    candidates.push(mappedUrl.slice('/audio/'.length).split('?')[0]);
  }
  const safeId = sanitizeCardId(cardId);
  if (safeId) {
    candidates.push(`${safeId}.mp3`, `${safeId}.ogg`, `${safeId}.m4a`, `${safeId}.wav`);
  }

  for (const filename of candidates) {
    const filePath = path.join(PUBLIC_AUDIO_DIR, filename);
    if (fs.existsSync(filePath)) {
      const ext = path.extname(filename).toLowerCase();
      const mimeType =
        ext === '.mp3'
          ? 'audio/mpeg'
          : ext === '.ogg'
            ? 'audio/ogg'
            : ext === '.m4a'
              ? 'audio/mp4'
              : 'audio/wav';
      const hashes = readAudioHashes();
      const h = hashes[cardId];
      const suffix = h ? `?v=${h.slice(0, 8)}` : '';
      return { publicUrl: `/audio/${filename}${suffix}`, filePath, mimeType };
    }
  }
  return null;
}

export function syncManifestFromDisk(): Record<string, string> {
  ensurePublicAudioDir();
  const files = fs.readdirSync(PUBLIC_AUDIO_DIR);
  const hashes = readAudioHashes();
  const priority = ['.mp3', '.ogg', '.m4a', '.wav'];
  const manifest: Record<string, string> = {};

  for (const ext of [...priority].reverse()) {
    for (const file of files) {
      if (path.extname(file).toLowerCase() !== ext) continue;
      const cardId = path.basename(file, ext);
      const h = hashes[cardId];
      const suffix = h ? `?v=${h.slice(0, 8)}` : '';
      manifest[cardId] = `/audio/${file}${suffix}`;
    }
  }

  writeAudioManifest(manifest);
  return manifest;
}
