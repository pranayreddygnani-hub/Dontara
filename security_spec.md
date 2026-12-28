# Dontara Analytics Security Specification

## 1. Data Invariants
1. **Default Deny**: All unmatched paths in Firestore are strictly denied (`allow read, write: if false`).
2. **Write-Only Telemetry for Public Visitors**: Anonymous visitors can ONLY `create` strictly validated documents in `/analytics_events/{eventId}`. They can NEVER `get`, `list`, `update`, or `delete` any document.
3. **Immutable Events**: Once created, an `AnalyticsEvent` can NEVER be updated (`allow update: if false`).
4. **Strict Schema & No Ghost Fields**: Every `AnalyticsEvent` must contain strictly the 8 allowed keys (`type`, `visitorId`, `day`, `source`, `platform`, `mode`, `lessonId`, `createdAt`) with bounded string lengths, regex patterns, and enum values matching `firebase-blueprint.json`.
5. **Server Timestamp Integrity**: `createdAt` must strictly equal `request.time`.
6. **Verified Owner-Only Reads**: Only a verified Firebase Auth admin (`pranayreddygnani@gmail.com` with `email_verified == true` or an entry in `/admins/{uid}`) may `get`, `list`, or `delete` analytics events.
7. **Zero PII**: No emails, IP addresses, user agents, or personal names are stored in `/analytics_events`.

## 2. The "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Unauthenticated Read (`get`)**: Public visitor attempts to read `/analytics_events/evt_123`.
2. **Unauthenticated Scrape (`list`)**: Public visitor attempts to list `/analytics_events`.
3. **Non-Admin Authenticated Read**: Signed-in user with `random@example.com` attempts to list `/analytics_events`.
4. **Unverified Admin Email Spoof**: Token with `email: "pranayreddygnani@gmail.com"` and `email_verified: false` attempts to list `/analytics_events`.
5. **Shadow / Ghost Field Injection**: Public `create` payload includes an extra field `isAdmin: true` or `ip: "1.2.3.4"`.
6. **Invalid Event Type**: Public `create` with `type: "arbitrary_hack"`.
7. **Oversized `visitorId` Poisoning**: Public `create` with `visitorId` of 200 characters (exceeds `maxLength: 64`).
8. **Malformed `day` String**: Public `create` with `day: "not-a-date"` (fails `^20[0-9]{2}-[0-9]{2}-[0-9]{2}$`).
9. **Client-Forged Timestamp**: Public `create` where `createdAt` is a client timestamp (`new Date(2020, 0, 1)`) instead of `serverTimestamp()` (`request.time`).
10. **ID Poisoning**: Public `create` with document ID containing spaces, slashes, or >128 chars.
11. **Event Tampering (`update`)**: Any user (even admin) attempts to `update` an existing `analytics_events` doc.
12. **Privilege Escalation (`/admins/{uid}`)**: Non-admin authenticated user attempts to create `/admins/{theirUid}` with `{ role: "admin" }`.
