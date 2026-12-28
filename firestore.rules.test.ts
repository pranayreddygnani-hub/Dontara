/**
 * Payload-First Security TDD specification for Dontara Firestore Analytics Rules.
 * Verifies the 12 adversarial "Dirty Dozen" payloads against the exact validation
 * constraints mirrored in firestore.rules and firebase-blueprint.json.
 */

export interface MockAuth {
  uid: string;
  token: {
    email?: string;
    email_verified?: boolean;
  };
}

const VALID_TYPES = new Set([
  'visit',
  'install_click',
  'install_accepted',
  'install_guide_open',
  'story_open',
  'episode_complete',
]);

const VALID_SOURCES = new Set([
  'instagram',
  'whatsapp',
  'youtube',
  'google',
  'direct',
  'other',
]);

const VALID_PLATFORMS = new Set(['android', 'ios', 'desktop', 'other']);
const VALID_MODES = new Set(['standalone', 'browser', 'in_app_browser']);
const ALLOWED_KEYS = [
  'type',
  'visitorId',
  'day',
  'source',
  'platform',
  'mode',
  'lessonId',
  'createdAt',
];

const SERVER_TIME_SENTINEL = '__SERVER_TIME__';

function isValidId(id: string): boolean {
  return typeof id === 'string' && id.length > 0 && id.length <= 128 && /^[a-zA-Z0-9_-]+$/.test(id);
}

function isBootstrappedAdmin(auth: MockAuth | null): boolean {
  return Boolean(
    auth &&
      auth.token.email === 'pranayreddygnani@gmail.com' &&
      auth.token.email_verified === true
  );
}

function isValidAnalyticsEvent(data: Record<string, unknown>): boolean {
  const keys = Object.keys(data);
  if (keys.length !== ALLOWED_KEYS.length) return false;
  if (!ALLOWED_KEYS.every((k) => keys.includes(k))) return false;
  if (typeof data.type !== 'string' || !VALID_TYPES.has(data.type)) return false;
  if (
    typeof data.visitorId !== 'string' ||
    data.visitorId.length < 8 ||
    data.visitorId.length > 64 ||
    !/^[a-zA-Z0-9_-]{8,64}$/.test(data.visitorId)
  ) {
    return false;
  }
  if (
    typeof data.day !== 'string' ||
    data.day.length !== 10 ||
    !/^20[0-9]{2}-[0-9]{2}-[0-9]{2}$/.test(data.day)
  ) {
    return false;
  }
  if (typeof data.source !== 'string' || !VALID_SOURCES.has(data.source)) return false;
  if (typeof data.platform !== 'string' || !VALID_PLATFORMS.has(data.platform)) return false;
  if (typeof data.mode !== 'string' || !VALID_MODES.has(data.mode)) return false;
  if (
    typeof data.lessonId !== 'string' ||
    data.lessonId.length > 80 ||
    !/^[a-zA-Z0-9_-]*$/.test(data.lessonId)
  ) {
    return false;
  }
  if (data.createdAt !== SERVER_TIME_SENTINEL) return false;
  return true;
}

export function runDirtyDozenSecurityAudit(): { passed: number; failed: string[] } {
  const validPayload: Record<string, unknown> = {
    type: 'visit',
    visitorId: 'vis_abc12345',
    day: '2026-12-26',
    source: 'instagram',
    platform: 'android',
    mode: 'browser',
    lessonId: '',
    createdAt: SERVER_TIME_SENTINEL,
  };

  const cases: Array<{ name: string; allowed: boolean; expected: boolean }> = [
    { name: '1. Unauthenticated get denied', allowed: isBootstrappedAdmin(null), expected: false },
    { name: '2. Unauthenticated list denied', allowed: isBootstrappedAdmin(null), expected: false },
    {
      name: '3. Non-admin authenticated read denied',
      allowed: isBootstrappedAdmin({ uid: 'u1', token: { email: 'random@example.com', email_verified: true } }),
      expected: false,
    },
    {
      name: '4. Unverified admin email spoof denied',
      allowed: isBootstrappedAdmin({ uid: 'u2', token: { email: 'pranayreddygnani@gmail.com', email_verified: false } }),
      expected: false,
    },
    {
      name: '5. Ghost field injection denied',
      allowed: isValidAnalyticsEvent({ ...validPayload, isAdmin: true }),
      expected: false,
    },
    {
      name: '6. Invalid event type denied',
      allowed: isValidAnalyticsEvent({ ...validPayload, type: 'arbitrary_hack' }),
      expected: false,
    },
    {
      name: '7. Oversized visitorId denied',
      allowed: isValidAnalyticsEvent({ ...validPayload, visitorId: 'a'.repeat(200) }),
      expected: false,
    },
    {
      name: '8. Malformed day string denied',
      allowed: isValidAnalyticsEvent({ ...validPayload, day: 'not-a-date' }),
      expected: false,
    },
    {
      name: '9. Client-forged timestamp denied',
      allowed: isValidAnalyticsEvent({ ...validPayload, createdAt: '2020-01-01T00:00:00Z' }),
      expected: false,
    },
    {
      name: '10. Oversized/invalid eventId denied',
      allowed: isValidId('bad id/with spaces/' + 'x'.repeat(130)),
      expected: false,
    },
    {
      name: '11. Verified admin list allowed',
      allowed: isBootstrappedAdmin({ uid: 'owner', token: { email: 'pranayreddygnani@gmail.com', email_verified: true } }),
      expected: true,
    },
    {
      name: '12. Valid public analytics create allowed',
      allowed: isValidId('evt_1798276800_abc12') && isValidAnalyticsEvent(validPayload),
      expected: true,
    },
  ];

  const failed: string[] = [];
  for (const c of cases) {
    if (c.allowed !== c.expected) {
      failed.push(c.name);
    }
  }
  return { passed: cases.length - failed.length, failed };
}
