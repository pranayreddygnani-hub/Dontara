import { RulerLesson, StoryCard } from '../types';
import {
  getOfflineAudioEntry,
  loadManifestSnapshot,
  saveAudioBlobOffline,
  saveManifestSnapshot,
} from './offlineAudioCache';

export interface CardNarration {
  spokenScript: string;
  audioUrl: string;
  isObjectUrl?: boolean;
  fromOfflineCache?: boolean;
}

const MAX_CLIENT_CACHE = 80;
const clientCache = new Map<string, CardNarration>();
const inFlight = new Map<string, Promise<CardNarration>>();

let staticManifest: Record<string, string> | null = null;
let manifestPromise: Promise<Record<string, string>> | null = null;

function getCacheKey(lesson: RulerLesson, card: StoryCard, cardIndex: number): string {
  return `${lesson.id}::${card.id}::${cardIndex}::${card.heading.length}:${card.body.length}`;
}

export async function loadStaticManifest(): Promise<Record<string, string>> {
  if (staticManifest) return staticManifest;
  if (!manifestPromise) {
    manifestPromise = fetch('/audio/manifest.json', { cache: 'no-cache' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data === 'object' && !Array.isArray(data)) {
          staticManifest = data as Record<string, string>;
          saveManifestSnapshot(staticManifest);
          return staticManifest;
        }
        staticManifest = loadManifestSnapshot();
        return staticManifest;
      })
      .catch(() => {
        staticManifest = loadManifestSnapshot();
        return staticManifest;
      });
  }
  return manifestPromise;
}

function base64ToBlob(base64: string, mimeType: string): Blob {
  const binaryString = window.atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return new Blob([bytes], { type: mimeType || 'audio/wav' });
}

function storeInCache(key: string, entry: CardNarration) {
  if (clientCache.has(key)) {
    const existing = clientCache.get(key);
    if (existing?.isObjectUrl && existing.audioUrl !== entry.audioUrl) {
      URL.revokeObjectURL(existing.audioUrl);
    }
    clientCache.delete(key);
  }
  clientCache.set(key, entry);
  if (clientCache.size > MAX_CLIENT_CACHE) {
    const oldestKey = clientCache.keys().next().value;
    if (oldestKey) {
      const oldest = clientCache.get(oldestKey);
      if (oldest?.isObjectUrl) {
        URL.revokeObjectURL(oldest.audioUrl);
      }
      clientCache.delete(oldestKey);
    }
  }
}

export function getStaticManifestUrl(cardId: string): string | undefined {
  if (staticManifest && staticManifest[cardId]) {
    return staticManifest[cardId];
  }
  const snapshot = loadManifestSnapshot();
  return snapshot[cardId];
}

export function getCachedCardNarration(
  lesson: RulerLesson,
  card: StoryCard,
  cardIndex: number
): CardNarration | undefined {
  const key = getCacheKey(lesson, card, cardIndex);
  return clientCache.get(key);
}

async function fetchAndCacheStaticAudio(
  cardId: string,
  staticUrl: string
): Promise<CardNarration> {
  const res = await fetch(staticUrl);
  if (!res.ok) {
    throw new Error(`Audio file fetch failed (${res.status})`);
  }
  const blob = await res.blob();
  if (blob.size === 0) {
    throw new Error('Empty audio file');
  }
  // Persist to Cache API with its versioned URL so subsequent playback works 100% offline
  void saveAudioBlobOffline(cardId, blob, blob.type || 'audio/mpeg', staticUrl);
  const objectUrl = URL.createObjectURL(blob);
  return {
    spokenScript: '',
    audioUrl: objectUrl,
    isObjectUrl: true,
    fromOfflineCache: false,
  };
}

export async function fetchCardNarration(
  lesson: RulerLesson,
  card: StoryCard,
  cardIndex: number
): Promise<CardNarration> {
  const key = getCacheKey(lesson, card, cardIndex);
  const cached = getCachedCardNarration(lesson, card, cardIndex);
  if (cached) {
    return cached;
  }

  const existing = inFlight.get(key);
  if (existing) {
    return existing;
  }

  const promise = (async () => {
    const isOnline = typeof navigator === 'undefined' ? true : navigator.onLine;
    const manifest = await loadStaticManifest();
    const staticUrl = manifest[card.id];

    // 1. Check persistent browser Cache API first (instant, works 100% offline!)
    //    If online and a newer versioned URL (?v=...) is available, refresh automatically.
    const offlineEntry = await getOfflineAudioEntry(card.id);
    const hasNewerVersionOnline =
      isOnline &&
      Boolean(staticUrl && staticUrl.includes('?v=')) &&
      offlineEntry?.sourceUrl !== staticUrl;

    if (offlineEntry && !hasNewerVersionOnline) {
      const objectUrl = URL.createObjectURL(offlineEntry.blob);
      const offlineResult: CardNarration = {
        spokenScript: '',
        audioUrl: objectUrl,
        isObjectUrl: true,
        fromOfflineCache: true,
      };
      storeInCache(key, offlineResult);
      return offlineResult;
    }

    // 2. Fetch static pre-generated audio from manifest (zero API calls, auto-caches offline!)
    if (staticUrl) {
      try {
        const staticResult = await fetchAndCacheStaticAudio(card.id, staticUrl);
        storeInCache(key, staticResult);
        return staticResult;
      } catch (err) {
        // If fetch failed transiently, still fall back to cached offline audio if we have one
        if (offlineEntry) {
          const objectUrl = URL.createObjectURL(offlineEntry.blob);
          const fallbackResult: CardNarration = {
            spokenScript: '',
            audioUrl: objectUrl,
            isObjectUrl: true,
            fromOfflineCache: true,
          };
          storeInCache(key, fallbackResult);
          return fallbackResult;
        }
        if (!isOnline) {
          throw new Error(
            'మీరు ఆఫ్‌లైన్‌లో ఉన్నారు. ఈ పాఠం ఆడియో ఇంకా సేవ్ కాలేదు — నెట్ ఉన్నప్పుడు "ఆఫ్‌లైన్" నొక్కి సేవ్ చేసుకోండి.'
          );
        }
        console.warn(`Static audio fetch fallback for ${card.id}:`, err);
      }
    }

    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      throw new Error(
        'మీరు ఆఫ్‌లైన్‌లో ఉన్నారు. ఈ పాఠం ఆడియో ఇంకా సేవ్ కాలేదు — నెట్ ఉన్నప్పుడు "ఆఫ్‌లైన్" నొక్కి సేవ్ చేసుకోండి.'
      );
    }

    // 3. Otherwise request generation once (server saves it permanently to public/audio/)
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 30_000);
    let response: Response;
    try {
      response = await fetch('/api/narrate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          cardId: card.id,
          lessonName: lesson.name,
          dynasty: lesson.dynasty,
          era: lesson.era,
          cardIndex,
          totalCards: lesson.cards.length,
          heading: card.heading,
          body: card.body,
          caption: card.caption,
          hasMap: Boolean(card.mapId),
        }),
      });
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        throw new Error('ఆడియో లోడ్ అవ్వడానికి ఎక్కువ సమయం పడుతోంది. దయచేసి మళ్ళీ ప్రయత్నించండి.');
      }
      throw err;
    } finally {
      window.clearTimeout(timeoutId);
    }

    const data = (await response.json().catch(() => ({}))) as {
      spokenScript?: string;
      audioUrl?: string;
      audioBase64?: string;
      mimeType?: string;
      error?: string;
    };

    if (!response.ok || (!data.audioUrl && !data.audioBase64)) {
      throw new Error(data.error || 'ఆడియో వివరణ సిద్ధం చేయడంలో సమస్య వచ్చింది.');
    }

    let result: CardNarration;
    if (data.audioUrl) {
      if (staticManifest) {
        staticManifest[card.id] = data.audioUrl;
        saveManifestSnapshot(staticManifest);
      }
      try {
        result = await fetchAndCacheStaticAudio(card.id, data.audioUrl);
        result.spokenScript = data.spokenScript || '';
      } catch {
        result = {
          spokenScript: data.spokenScript || '',
          audioUrl: data.audioUrl,
          isObjectUrl: false,
        };
      }
    } else {
      const blob = base64ToBlob(data.audioBase64!, data.mimeType || 'audio/wav');
      void saveAudioBlobOffline(card.id, blob, data.mimeType || 'audio/wav');
      const audioUrl = URL.createObjectURL(blob);
      result = {
        spokenScript: data.spokenScript || '',
        audioUrl,
        isObjectUrl: true,
      };
    }

    storeInCache(key, result);
    return result;
  })().finally(() => {
    inFlight.delete(key);
  });

  inFlight.set(key, promise);
  return promise;
}

export function prefetchCardNarration(
  lesson: RulerLesson,
  card: StoryCard,
  cardIndex: number
): void {
  const key = getCacheKey(lesson, card, cardIndex);
  if (clientCache.has(key) || inFlight.has(key)) return;
  fetchCardNarration(lesson, card, cardIndex).catch(() => {
    // Background prefetch failures are ignored until user explicitly plays the card
  });
}

export async function cacheLessonAudioOffline(
  lesson: RulerLesson,
  onProgress?: (completed: number, total: number) => void
): Promise<{ savedCount: number; totalCount: number }> {
  const totalCount = lesson.cards.length;
  let savedCount = 0;

  // Download 3 cards at a time so saving a whole lesson feels super snappy
  const concurrency = 3;
  let nextIdx = 0;

  const worker = async () => {
    while (nextIdx < totalCount) {
      const idx = nextIdx;
      nextIdx += 1;
      const card = lesson.cards[idx];
      try {
        await fetchCardNarration(lesson, card, idx);
        savedCount += 1;
      } catch {
        // Continue saving other cards even if one fails
      }
      onProgress?.(savedCount, totalCount);
    }
  };

  await Promise.all(
    Array.from({ length: Math.min(concurrency, totalCount) }, () => worker())
  );

  return { savedCount, totalCount };
}
