import {
  collection,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';

export type AnalyticsEventType =
  | 'visit'
  | 'install_click'
  | 'install_accepted'
  | 'install_guide_open'
  | 'story_open'
  | 'episode_complete';

export type TrafficSource =
  | 'instagram'
  | 'whatsapp'
  | 'youtube'
  | 'google'
  | 'direct'
  | 'other';

export type DevicePlatform = 'android' | 'ios' | 'desktop' | 'other';
export type LaunchMode = 'standalone' | 'browser' | 'in_app_browser';

export interface AnalyticsEventRecord {
  id: string;
  type: AnalyticsEventType;
  visitorId: string;
  day: string;
  source: TrafficSource;
  platform: DevicePlatform;
  mode: LaunchMode;
  lessonId: string;
  createdAtMs: number;
}

const COLLECTION_PATH = 'analytics_events';
const VISITOR_KEY = 'dontara_visitor_id_v1';
const VISIT_SESSION_KEY = 'dontara_visit_tracked_v1';
const INSTALL_TRACKED_KEY = 'dontara_install_tracked_v1';
const STORY_SESSION_PREFIX = 'dontara_story_tracked_v1_';

const VALID_LESSON_ID_RE = /^[a-zA-Z0-9_-]*$/;
const VALID_VISITOR_ID_RE = /^[a-zA-Z0-9_-]{8,64}$/;
const VALID_DAY_RE = /^20[0-9]{2}-[0-9]{2}-[0-9]{2}$/;

function generateSafeId(prefix: string): string {
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 16)
      : `${Math.random().toString(36).slice(2, 10)}${Math.random().toString(36).slice(2, 10)}`;
  return `${prefix}_${Date.now().toString(36)}_${rand}`.slice(0, 64);
}

export function getOrCreateVisitorId(): string {
  if (typeof window === 'undefined') return 'vis_ssr_default';
  try {
    const existing = window.localStorage.getItem(VISITOR_KEY);
    if (existing && VALID_VISITOR_ID_RE.test(existing)) {
      return existing;
    }
    const created = generateSafeId('vis');
    window.localStorage.setItem(VISITOR_KEY, created);
    return created;
  } catch {
    return generateSafeId('vis');
  }
}

export function getTodayDayString(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  const formatted = `${y}-${m}-${d}`;
  return VALID_DAY_RE.test(formatted) ? formatted : '2026-01-01';
}

function detectTrafficSource(): TrafficSource {
  if (typeof window === 'undefined') return 'direct';
  try {
    const params = new URLSearchParams(window.location.search);
    const utm = (params.get('utm_source') || params.get('ref') || '').toLowerCase();
    const ref = (document.referrer || '').toLowerCase();
    const ua = (navigator.userAgent || '').toLowerCase();
    const combined = `${utm} ${ref} ${ua}`;

    if (utm.includes('insta') || utm === 'ig' || ref.includes('instagram.com') || ua.includes('instagram')) {
      return 'instagram';
    }
    if (utm.includes('whatsapp') || utm === 'wa' || ref.includes('whatsapp') || ua.includes('whatsapp')) {
      return 'whatsapp';
    }
    if (utm.includes('youtube') || utm === 'yt' || ref.includes('youtube.com') || ref.includes('youtu.be')) {
      return 'youtube';
    }
    if (utm.includes('google') || ref.includes('google.')) {
      return 'google';
    }
    if (!ref && !utm) {
      return 'direct';
    }
    if (combined.includes('facebook') || combined.includes('fb')) {
      return 'other';
    }
    return ref.includes(window.location.hostname.toLowerCase()) ? 'direct' : 'other';
  } catch {
    return 'direct';
  }
}

function detectPlatform(): DevicePlatform {
  if (typeof window === 'undefined') return 'other';
  const ua = (navigator.userAgent || '').toLowerCase();
  if (/android/.test(ua)) return 'android';
  if (
    /iphone|ipad|ipod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  ) {
    return 'ios';
  }
  if (/windows|macintosh|linux|cros/.test(ua)) return 'desktop';
  return 'other';
}

function detectLaunchMode(): LaunchMode {
  if (typeof window === 'undefined') return 'browser';
  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: window-controls-overlay)').matches ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
  if (isStandalone) return 'standalone';

  const ua = navigator.userAgent || '';
  if (
    /instagram|fban|fbav|fb_iab|whatsapp|line\/|snapchat|twitter|gsa\/|micromessenger|wv\)/i.test(
      ua
    )
  ) {
    return 'in_app_browser';
  }
  return 'browser';
}

function sanitizeLessonId(raw?: string): string {
  if (!raw) return '';
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 80);
  return VALID_LESSON_ID_RE.test(cleaned) ? cleaned : '';
}

async function writeAnalyticsEvent(
  type: AnalyticsEventType,
  lessonId?: string
): Promise<void> {
  if (typeof window === 'undefined') return;
  const eventId = generateSafeId('evt');
  const visitorId = getOrCreateVisitorId();
  const payload = {
    type,
    visitorId: VALID_VISITOR_ID_RE.test(visitorId) ? visitorId : generateSafeId('vis'),
    day: getTodayDayString(),
    source: detectTrafficSource(),
    platform: detectPlatform(),
    mode: detectLaunchMode(),
    lessonId: sanitizeLessonId(lessonId),
    createdAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, COLLECTION_PATH, eventId), payload);
  } catch (error) {
    try {
      handleFirestoreError(error, OperationType.CREATE, `${COLLECTION_PATH}/${eventId}`);
    } catch {
      // Analytics failures must never break story playback or offline UX
    }
  }
}

export function trackVisit(): void {
  if (typeof window === 'undefined') return;
  try {
    if (window.sessionStorage.getItem(VISIT_SESSION_KEY)) {
      return;
    }
    window.sessionStorage.setItem(VISIT_SESSION_KEY, '1');
  } catch {
    // Proceed even if sessionStorage is unavailable
  }
  void writeAnalyticsEvent('visit');
}

export function trackInstallClick(): void {
  void writeAnalyticsEvent('install_click');
}

export function trackInstallGuideOpen(): void {
  void writeAnalyticsEvent('install_guide_open');
}

export function trackInstallAccepted(): void {
  if (typeof window === 'undefined') return;
  try {
    if (window.localStorage.getItem(INSTALL_TRACKED_KEY)) {
      return;
    }
    window.localStorage.setItem(INSTALL_TRACKED_KEY, '1');
  } catch {
    // Proceed even if localStorage is unavailable
  }
  void writeAnalyticsEvent('install_accepted');
}

export function trackStoryOpen(lessonId: string): void {
  if (typeof window === 'undefined' || !lessonId) return;
  const key = `${STORY_SESSION_PREFIX}${sanitizeLessonId(lessonId)}`;
  try {
    if (window.sessionStorage.getItem(key)) {
      return;
    }
    window.sessionStorage.setItem(key, '1');
  } catch {
    // Ignore storage issues
  }
  void writeAnalyticsEvent('story_open', lessonId);
}

export function trackEpisodeComplete(lessonId: string): void {
  if (typeof window === 'undefined' || !lessonId) return;
  void writeAnalyticsEvent('episode_complete', lessonId);
}

export async function fetchAnalyticsEvents(maxEvents = 2000): Promise<AnalyticsEventRecord[]> {
  try {
    const q = query(
      collection(db, COLLECTION_PATH),
      orderBy('createdAt', 'desc'),
      limit(maxEvents)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      const ts = data.createdAt instanceof Timestamp ? data.createdAt.toMillis() : Date.now();
      return {
        id: d.id,
        type: (data.type as AnalyticsEventType) || 'visit',
        visitorId: typeof data.visitorId === 'string' ? data.visitorId : '',
        day: typeof data.day === 'string' ? data.day : '',
        source: (data.source as TrafficSource) || 'direct',
        platform: (data.platform as DevicePlatform) || 'other',
        mode: (data.mode as LaunchMode) || 'browser',
        lessonId: typeof data.lessonId === 'string' ? data.lessonId : '',
        createdAtMs: ts,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, COLLECTION_PATH);
  }
}
