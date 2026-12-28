import { RulerLesson } from '../types';

const OFFLINE_AUDIO_CACHE_NAME = 'alanadu-offline-audio-v1';
const MANIFEST_SNAPSHOT_KEY = 'alanadu_audio_manifest_v1';

function cacheUrlForCard(cardId: string): string {
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://local.alanadu';
  return `${origin}/__offline_audio__/${encodeURIComponent(cardId)}`;
}

export function isOfflineCacheSupported(): boolean {
  return typeof window !== 'undefined' && 'caches' in window;
}

export function saveManifestSnapshot(manifest: Record<string, string>): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(MANIFEST_SNAPSHOT_KEY, JSON.stringify(manifest));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadManifestSnapshot(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(MANIFEST_SNAPSHOT_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, string>;
    }
  } catch {
    // Ignore malformed snapshot
  }
  return {};
}

export async function saveAudioBlobOffline(
  cardId: string,
  blob: Blob,
  mimeType?: string,
  sourceUrl?: string
): Promise<boolean> {
  if (!isOfflineCacheSupported() || !cardId) return false;
  try {
    const cache = await window.caches.open(OFFLINE_AUDIO_CACHE_NAME);
    const contentType = mimeType || blob.type || 'audio/mpeg';
    const headers: Record<string, string> = {
      'Content-Type': contentType,
      'X-Alanadu-Cached-At': String(Date.now()),
    };
    if (sourceUrl) {
      headers['X-Alanadu-Source-Url'] = sourceUrl;
    }
    const response = new Response(blob, { status: 200, headers });
    await cache.put(cacheUrlForCard(cardId), response);
    return true;
  } catch {
    return false;
  }
}

export async function getOfflineAudioEntry(
  cardId: string
): Promise<{ blob: Blob; sourceUrl: string | null } | null> {
  if (!isOfflineCacheSupported() || !cardId) return null;
  try {
    const cache = await window.caches.open(OFFLINE_AUDIO_CACHE_NAME);
    const match = await cache.match(cacheUrlForCard(cardId));
    if (!match) return null;
    const blob = await match.blob();
    if (blob.size === 0) return null;
    return {
      blob,
      sourceUrl: match.headers.get('X-Alanadu-Source-Url'),
    };
  } catch {
    return null;
  }
}

export async function getOfflineAudioBlob(cardId: string): Promise<Blob | null> {
  const entry = await getOfflineAudioEntry(cardId);
  return entry ? entry.blob : null;
}

export async function hasOfflineAudio(cardId: string): Promise<boolean> {
  if (!isOfflineCacheSupported() || !cardId) return false;
  try {
    const cache = await window.caches.open(OFFLINE_AUDIO_CACHE_NAME);
    const match = await cache.match(cacheUrlForCard(cardId));
    return Boolean(match);
  } catch {
    return false;
  }
}

export interface LessonOfflineStatus {
  cachedCount: number;
  totalCount: number;
  isComplete: boolean;
}

export async function getLessonOfflineStatus(
  lesson: RulerLesson
): Promise<LessonOfflineStatus> {
  const totalCount = lesson.cards.length;
  if (!isOfflineCacheSupported() || totalCount === 0) {
    return { cachedCount: 0, totalCount, isComplete: false };
  }
  try {
    const cache = await window.caches.open(OFFLINE_AUDIO_CACHE_NAME);
    const matches = await Promise.all(
      lesson.cards.map((card) => cache.match(cacheUrlForCard(card.id)))
    );
    const cachedCount = matches.filter(Boolean).length;
    return {
      cachedCount,
      totalCount,
      isComplete: cachedCount === totalCount,
    };
  } catch {
    return { cachedCount: 0, totalCount, isComplete: false };
  }
}

export async function removeLessonOfflineAudio(lesson: RulerLesson): Promise<void> {
  if (!isOfflineCacheSupported()) return;
  try {
    const cache = await window.caches.open(OFFLINE_AUDIO_CACHE_NAME);
    await Promise.all(
      lesson.cards.map((card) => cache.delete(cacheUrlForCard(card.id)))
    );
  } catch {
    // Ignore cache delete errors
  }
}
