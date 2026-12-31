import { useCallback, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  ArrowLeft,
  BarChart3,
  BookOpen,
  Check,
  Copy,
  Download,
  Film,
  Image as ImageIcon,
  Lock,
  LogOut,
  RefreshCw,
  Smartphone,
  Users,
} from 'lucide-react';
import { auth, googleProvider } from '../firebase';
import {
  AnalyticsEventRecord,
  DevicePlatform,
  fetchAnalyticsEvents,
  getTodayDayString,
  LaunchMode,
  TrafficSource,
} from '../utils/analytics';
import { ALL_CHARITRA_LESSONS } from '../charitra/sections';

const OWNER_EMAIL = 'pranayreddygnani@gmail.com';
const PROMO_REEL_URL = '/promo/dontara-instagram-reel.mp4';
const PROMO_X_COVER_URL = '/promo/dontara-x-cover.jpg';
const INSTAGRAM_REEL_CAPTION = `మన తెలుగు చరిత్ర, భాష, పురాణాలు — పుస్తకాలు చదవకుండానే 5 నిమిషాల్లో కథల్లా వినండి! 🎧✨

శాతవాహనులు, కాకతీయులు, విజయనగరం నుంచి తెలుగు నుడి పుట్టుక & ప్రపంచ విజ్ఞానం వరకు — 67 తెలుగు ఆడియో ఎపిసోడ్లు.

✅ తెలుగు & Tenglish లో చదువుకోవచ్చు
✅ ఫోన్ లాక్ చేసినా ఆడియో వినొచ్చు
✅ 100% ఉచితం · 1-Tap లో యాప్ ఇన్‌స్టాల్ చేసుకోండి

👉 బయోలోని dontara.in లింక్ క్లిక్ చేసి ఇప్పుడే వినండి!

#Dontara #దొంతర #TeluguHistory #TeluguPodcast #TeluguStories #TeluguAudio #Kakatiya #Vijayanagara #TeluguNudi #AndhraPradesh #Telangana`;

type TimeRange = 'today' | '7d' | 'all';

interface AnalyticsDashboardProps {
  onBackHome: () => void;
}

const SOURCE_LABELS: Record<TrafficSource, string> = {
  instagram: 'Instagram',
  whatsapp: 'WhatsApp',
  youtube: 'YouTube',
  google: 'Google',
  direct: 'Direct / App',
  other: 'Other',
};

const PLATFORM_LABELS: Record<DevicePlatform, string> = {
  android: 'Android',
  ios: 'iPhone / iPad',
  desktop: 'Desktop',
  other: 'Other',
};

const MODE_LABELS: Record<LaunchMode, string> = {
  standalone: 'Installed App',
  browser: 'Web Browser',
  in_app_browser: 'In-App (IG/WA)',
};

function getLast7Days(): string[] {
  const days: string[] = [];
  const now = new Date();
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    days.push(getTodayDayString(d));
  }
  return days;
}

export function AnalyticsDashboard({ onBackHome }: AnalyticsDashboardProps) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [events, setEvents] = useState<AnalyticsEventRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [range, setRange] = useState<TimeRange>('all');
  const [copiedBioLink, setCopiedBioLink] = useState(false);
  const [promoReelAvailable, setPromoReelAvailable] = useState(false);
  const [downloadingReel, setDownloadingReel] = useState(false);
  const [copiedReelCaption, setCopiedReelCaption] = useState(false);
  const [xCoverAvailable, setXCoverAvailable] = useState(false);
  const [downloadingXCover, setDownloadingXCover] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(PROMO_REEL_URL, { method: 'HEAD' })
      .then((res) => {
        if (active && res.ok) {
          setPromoReelAvailable(true);
        }
      })
      .catch(() => {
        // Promo reel only exists in local AI Studio workspace
      });
    fetch(PROMO_X_COVER_URL, { method: 'HEAD' })
      .then((res) => {
        if (active && res.ok) {
          setXCoverAvailable(true);
        }
      })
      .catch(() => {
        // X cover only exists in local AI Studio workspace
      });
    return () => {
      active = false;
    };
  }, []);

  const handleDownloadXCover = async () => {
    if (downloadingXCover) return;
    setDownloadingXCover(true);
    try {
      const response = await fetch(PROMO_X_COVER_URL);
      if (!response.ok) throw new Error('Download failed');
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = 'dontara-x-cover.jpg';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 4000);
    } catch {
      const fallback = document.createElement('a');
      fallback.href = `${PROMO_X_COVER_URL}?download=1`;
      fallback.download = 'dontara-x-cover.jpg';
      document.body.appendChild(fallback);
      fallback.click();
      fallback.remove();
    } finally {
      setDownloadingXCover(false);
    }
  };

  const handleDownloadReel = async () => {
    if (downloadingReel) return;
    setDownloadingReel(true);
    try {
      const response = await fetch(PROMO_REEL_URL);
      if (!response.ok) throw new Error('Download failed');
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = 'dontara-instagram-reel.mp4';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 4000);
    } catch {
      const fallback = document.createElement('a');
      fallback.href = `${PROMO_REEL_URL}?download=1`;
      fallback.download = 'dontara-instagram-reel.mp4';
      document.body.appendChild(fallback);
      fallback.click();
      fallback.remove();
    } finally {
      setDownloadingReel(false);
    }
  };

  const handleCopyReelCaption = async () => {
    try {
      await navigator.clipboard.writeText(INSTAGRAM_REEL_CAPTION);
      setCopiedReelCaption(true);
      window.setTimeout(() => setCopiedReelCaption(false), 2200);
    } catch {
      setCopiedReelCaption(false);
    }
  };

  const lessonTitleById = useMemo(() => {
    const map = new Map<string, string>();
    for (const lesson of ALL_CHARITRA_LESSONS) {
      map.set(lesson.id, lesson.name);
    }
    return map;
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const isOwner = Boolean(
    user && user.email?.toLowerCase() === OWNER_EMAIL && user.emailVerified
  );

  const loadAnalytics = useCallback(async () => {
    if (!isOwner) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      const rows = await fetchAnalyticsEvents(2000);
      setEvents(rows);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to load analytics data.'
      );
    } finally {
      setLoading(false);
    }
  }, [isOwner]);

  useEffect(() => {
    if (authReady && isOwner) {
      void loadAnalytics();
    }
  }, [authReady, isOwner, loadAnalytics]);

  const handleSignIn = async () => {
    setErrorMsg(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Sign-in cancelled or failed.'
      );
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setEvents([]);
  };

  const handleCopyInstagramLink = async () => {
    try {
      const url = `${window.location.origin}/?utm_source=instagram`;
      await navigator.clipboard.writeText(url);
      setCopiedBioLink(true);
      window.setTimeout(() => setCopiedBioLink(false), 2200);
    } catch {
      setCopiedBioLink(false);
    }
  };

  const todayStr = useMemo(() => getTodayDayString(), []);
  const last7Days = useMemo(() => getLast7Days(), []);
  const last7Set = useMemo(() => new Set(last7Days), [last7Days]);

  const filteredEvents = useMemo(() => {
    if (range === 'today') {
      return events.filter((e) => e.day === todayStr);
    }
    if (range === '7d') {
      return events.filter((e) => last7Set.has(e.day));
    }
    return events;
  }, [events, range, todayStr, last7Set]);

  const metrics = useMemo(() => {
    const visits = filteredEvents.filter((e) => e.type === 'visit');
    const uniqueVisitors = new Set(visits.map((e) => e.visitorId).filter(Boolean));
    const installAccepted = filteredEvents.filter((e) => e.type === 'install_accepted');
    const installClicks = filteredEvents.filter((e) => e.type === 'install_click');
    const installGuideOpens = filteredEvents.filter((e) => e.type === 'install_guide_open');
    const standaloneVisits = new Set(
      visits.filter((e) => e.mode === 'standalone').map((e) => e.visitorId)
    );
    // Combine explicit install_accepted events and unique installed-app visitors (whichever is higher)
    const uniqueInstalledDevices = new Set([
      ...installAccepted.map((e) => e.visitorId),
      ...standaloneVisits,
    ]);
    const installLog = filteredEvents
      .filter(
        (e) =>
          e.type === 'install_accepted' ||
          e.type === 'install_click' ||
          e.type === 'install_guide_open' ||
          (e.type === 'visit' && e.mode === 'standalone')
      )
      .slice(0, 50);
    const storyOpens = filteredEvents.filter((e) => e.type === 'story_open');
    const completions = filteredEvents.filter((e) => e.type === 'episode_complete');

    const bySource: Record<TrafficSource, number> = {
      instagram: 0,
      whatsapp: 0,
      youtube: 0,
      google: 0,
      direct: 0,
      other: 0,
    };
    const byPlatform: Record<DevicePlatform, number> = {
      android: 0,
      ios: 0,
      desktop: 0,
      other: 0,
    };
    const byMode: Record<LaunchMode, number> = {
      standalone: 0,
      browser: 0,
      in_app_browser: 0,
    };

    for (const v of visits) {
      bySource[v.source] = (bySource[v.source] || 0) + 1;
      byPlatform[v.platform] = (byPlatform[v.platform] || 0) + 1;
      byMode[v.mode] = (byMode[v.mode] || 0) + 1;
    }

    const storyCounts = new Map<string, { opens: number; completions: number }>();
    for (const s of storyOpens) {
      if (!s.lessonId) continue;
      const cur = storyCounts.get(s.lessonId) ?? { opens: 0, completions: 0 };
      cur.opens += 1;
      storyCounts.set(s.lessonId, cur);
    }
    for (const c of completions) {
      if (!c.lessonId) continue;
      const cur = storyCounts.get(c.lessonId) ?? { opens: 0, completions: 0 };
      cur.completions += 1;
      storyCounts.set(c.lessonId, cur);
    }

    const topStories = Array.from(storyCounts.entries())
      .map(([lessonId, counts]) => ({
        lessonId,
        title: lessonTitleById.get(lessonId) ?? lessonId,
        ...counts,
      }))
      .sort((a, b) => b.opens - a.opens || b.completions - a.completions)
      .slice(0, 6);

    const dailyTrend = last7Days.map((day) => {
      const dayEvents = events.filter((e) => e.day === day);
      const dayVisits = dayEvents.filter((e) => e.type === 'visit').length;
      const dayInstalls = dayEvents.filter((e) => e.type === 'install_accepted').length;
      return {
        day,
        shortLabel: day.slice(5),
        visits: dayVisits,
        installs: dayInstalls,
      };
    });

    const maxDailyVisits = Math.max(1, ...dailyTrend.map((d) => d.visits));

    return {
      totalVisits: visits.length,
      uniqueVisitors: uniqueVisitors.size,
      totalInstalls: uniqueInstalledDevices.size,
      installAcceptedCount: installAccepted.length,
      installClicks: installClicks.length,
      installGuideOpens: installGuideOpens.length,
      standaloneVisits: byMode.standalone,
      installLog,
      storyOpens: storyOpens.length,
      completions: completions.length,
      bySource,
      byPlatform,
      byMode,
      topStories,
      dailyTrend,
      maxDailyVisits,
    };
  }, [filteredEvents, events, last7Days, lessonTitleById]);

  return (
    <main className="flex flex-1 flex-col bg-[#0F172A] px-4 pb-10 pt-4 text-[#FFFBEB]">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBackHome}
          className="flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#F59E0B]/35 bg-[#1E1B4B] px-3 py-1.5 text-xs font-semibold text-[#FDE68A] hover:bg-[#1E1B4B]/80"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to App</span>
        </button>

        {isOwner && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={loadAnalytics}
              disabled={loading}
              className="flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#F59E0B]/35 bg-[#1E1B4B] px-3 py-1.5 text-xs font-semibold text-[#FFFBEB] hover:bg-[#1E1B4B]/80 disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 text-[#F59E0B] ${loading ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              aria-label="Sign out"
              className="flex h-[38px] w-[38px] items-center justify-center rounded-xl border border-[#FFFBEB]/15 bg-[#1E1B4B] text-[#FFFBEB]/75 hover:text-[#FFFBEB]"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F59E0B]/15 text-[#F59E0B]">
          <BarChart3 className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h1 className="text-base font-bold text-[#FFFBEB]">Dontara Analytics</h1>
          <p className="text-xs text-[#FDE68A]/75">Private owner dashboard</p>
        </div>
      </div>

      {xCoverAvailable && (
        <section className="mt-4 rounded-2xl border border-[#F59E0B]/40 bg-[#1E1B4B] p-4 shadow-lg">
          <div className="flex items-center gap-2">
            <ImageIcon className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
            <h2 className="text-sm font-bold text-[#FFFBEB]">X Cover Banner (1500×500)</h2>
          </div>
          <p className="mt-1 text-xs text-[#FDE68A]/80">
            Exact 3:1 X header · Bottom-left clear for your circular profile avatar
          </p>

          <div className="mt-3 overflow-hidden rounded-xl border border-[#F59E0B]/45 bg-[#090720] shadow-xl">
            <img
              src={PROMO_X_COVER_URL}
              alt="దొంతర X Cover Banner"
              className="aspect-[3/1] w-full object-cover"
            />
          </div>

          <button
            type="button"
            onClick={handleDownloadXCover}
            disabled={downloadingXCover}
            className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-4 py-2.5 text-xs font-bold text-[#1E1B4B] shadow-md hover:bg-[#F59E0B]/90 disabled:opacity-60"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{downloadingXCover ? 'Preparing JPG…' : 'Download Cover (.jpg)'}</span>
          </button>
        </section>
      )}

      {promoReelAvailable && (
        <section className="mt-4 rounded-2xl border border-[#F59E0B]/40 bg-[#1E1B4B] p-4 shadow-lg">
          <div className="flex items-center gap-2">
            <Film className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
            <h2 className="text-sm font-bold text-[#FFFBEB]">Instagram Promo Reel (9:16)</h2>
          </div>
          <p className="mt-1 text-xs text-[#FDE68A]/80">
            1080×1920 · 29s · Telugu voiceover + captions · Ready for @dontara19
          </p>

          <div className="mx-auto mt-3 w-full max-w-[260px] overflow-hidden rounded-2xl border border-[#F59E0B]/45 bg-black shadow-xl">
            <video
              src={PROMO_REEL_URL}
              controls
              playsInline
              preload="metadata"
              className="aspect-[9/16] w-full object-cover"
            />
          </div>

          <div className="mt-3 grid grid-cols-1 gap-2">
            <button
              type="button"
              onClick={handleDownloadReel}
              disabled={downloadingReel}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-4 py-2.5 text-xs font-bold text-[#1E1B4B] shadow-md hover:bg-[#F59E0B]/90 disabled:opacity-60"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{downloadingReel ? 'Preparing MP4…' : 'Download Reel (.mp4)'}</span>
            </button>
            <button
              type="button"
              onClick={handleCopyReelCaption}
              className="flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-[#F59E0B]/40 bg-[#0F172A]/70 px-4 py-2 text-xs font-semibold text-[#FDE68A] hover:border-[#F59E0B]"
            >
              {copiedReelCaption ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span>Instagram Caption Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Instagram Caption & Hashtags</span>
                </>
              )}
            </button>
          </div>
        </section>
      )}

      {!authReady ? (
        <div className="mt-8 rounded-2xl border border-[#F59E0B]/20 bg-[#1E1B4B]/60 p-6 text-center text-xs text-[#FFFBEB]/75">
          Checking access…
        </div>
      ) : !user ? (
        <div className="mt-6 rounded-2xl border border-[#F59E0B]/30 bg-[#1E1B4B] p-6 text-center shadow-xl">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F59E0B]/15 text-[#F59E0B]">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-3 text-sm font-bold text-[#FFFBEB]">Owner Sign-In Required</h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#FFFBEB]/75">
            Sign in with your Google owner account to view live visits, app installs, and story
            engagement.
          </p>
          <button
            type="button"
            onClick={handleSignIn}
            className="mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-4 py-2.5 text-xs font-bold text-[#1E1B4B] shadow-md hover:bg-[#F59E0B]/90"
          >
            Sign in with Google
          </button>
          {errorMsg && (
            <p className="mt-3 text-xs text-rose-300 break-words">{errorMsg}</p>
          )}
        </div>
      ) : !isOwner ? (
        <div className="mt-6 rounded-2xl border border-rose-400/35 bg-[#1E1B4B] p-6 text-center">
          <h2 className="text-sm font-bold text-rose-200">Access Restricted</h2>
          <p className="mt-1.5 text-xs text-[#FFFBEB]/75">
            Signed in as <span className="font-semibold text-[#FFFBEB]">{user.email}</span>. Only
            the Dontara owner account can view analytics.
          </p>
          <button
            type="button"
            onClick={handleSignOut}
            className="mt-4 inline-flex min-h-[40px] items-center justify-center rounded-xl border border-[#F59E0B]/45 px-4 py-2 text-xs font-semibold text-[#FDE68A]"
          >
            Switch Account
          </button>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          {/* Range Switcher */}
          <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-[#F59E0B]/20 bg-[#1E1B4B]/80 p-1">
            {(
              [
                ['today', 'Today'],
                ['7d', 'Last 7 Days'],
                ['all', 'All Time'],
              ] as Array<[TimeRange, string]>
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setRange(key)}
                className={`min-h-[34px] rounded-lg text-xs font-semibold transition-colors ${
                  range === key
                    ? 'bg-[#F59E0B] text-[#1E1B4B]'
                    : 'text-[#FFFBEB]/75 hover:text-[#FFFBEB]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {errorMsg && (
            <div className="rounded-xl border border-rose-400/40 bg-rose-950/50 p-3 text-xs text-rose-200 break-words">
              {errorMsg}
            </div>
          )}

          {/* Core KPI Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-[#F59E0B]/25 bg-[#1E1B4B] p-3.5">
              <div className="flex items-center justify-between text-xs text-[#FDE68A]/80">
                <span>Visits</span>
                <Users className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
              </div>
              <p className="mt-2 text-2xl font-bold tabular-nums text-[#FFFBEB]">
                {metrics.totalVisits}
              </p>
              <p className="mt-0.5 text-xs text-[#FFFBEB]/65 tabular-nums">
                {metrics.uniqueVisitors} unique visitors
              </p>
            </div>

            <div className="rounded-2xl border border-[#F59E0B]/25 bg-[#1E1B4B] p-3.5">
              <div className="flex items-center justify-between text-xs text-[#FDE68A]/80">
                <span>App Installs</span>
                <Download className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              </div>
              <p className="mt-2 text-2xl font-bold tabular-nums text-[#FFFBEB]">
                {metrics.totalInstalls}
              </p>
              <p className="mt-0.5 text-xs text-[#FFFBEB]/65 tabular-nums">
                {metrics.installClicks} install button taps
              </p>
            </div>

            <div className="rounded-2xl border border-[#F59E0B]/25 bg-[#1E1B4B] p-3.5">
              <div className="flex items-center justify-between text-xs text-[#FDE68A]/80">
                <span>Stories Opened</span>
                <BookOpen className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
              </div>
              <p className="mt-2 text-2xl font-bold tabular-nums text-[#FFFBEB]">
                {metrics.storyOpens}
              </p>
              <p className="mt-0.5 text-xs text-[#FFFBEB]/65 tabular-nums">
                {metrics.completions} quizzes completed
              </p>
            </div>

            <div className="rounded-2xl border border-[#F59E0B]/25 bg-[#1E1B4B] p-3.5">
              <div className="flex items-center justify-between text-xs text-[#FDE68A]/80">
                <span>App Launches</span>
                <Smartphone className="h-4 w-4 text-sky-400" aria-hidden="true" />
              </div>
              <p className="mt-2 text-2xl font-bold tabular-nums text-[#FFFBEB]">
                {metrics.standaloneVisits}
              </p>
              <p className="mt-0.5 text-xs text-[#FFFBEB]/65 tabular-nums">
                {metrics.totalVisits > 0
                  ? `${Math.round((metrics.standaloneVisits / metrics.totalVisits) * 100)}% from installed app`
                  : 'from home screen'}
              </p>
            </div>
          </div>

          {/* 7-Day Visits Trend */}
          <section className="rounded-2xl border border-[#F59E0B]/20 bg-[#1E1B4B]/80 p-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#FDE68A]">
              Last 7 Days · Visits &amp; Installs
            </h2>
            <div className="mt-4 grid grid-cols-7 items-end gap-2 h-28">
              {metrics.dailyTrend.map((d) => {
                const heightPct = Math.max(8, Math.round((d.visits / metrics.maxDailyVisits) * 100));
                return (
                  <div key={d.day} className="flex h-full flex-col items-center justify-end gap-1">
                    <span className="text-[11px] font-semibold tabular-nums text-[#FFFBEB]/85">
                      {d.visits}
                    </span>
                    <div
                      className="w-full rounded-t-md bg-gradient-to-t from-[#F59E0B] to-[#FDE68A] transition-all"
                      style={{ height: `${heightPct}%` }}
                      title={`${d.day}: ${d.visits} visits, ${d.installs} installs`}
                    />
                    <span className="text-[10px] tabular-nums text-[#FFFBEB]/60">
                      {d.shortLabel}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Traffic Sources + Instagram Tracking Link Helper */}
          <section className="rounded-2xl border border-[#F59E0B]/20 bg-[#1E1B4B]/80 p-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#FDE68A]">
                Traffic Sources
              </h2>
              <button
                type="button"
                onClick={handleCopyInstagramLink}
                className="flex items-center gap-1 rounded-lg border border-[#F59E0B]/40 bg-[#121033] px-2.5 py-1 text-[11px] font-semibold text-[#FDE68A] hover:bg-[#121033]/80"
              >
                {copiedBioLink ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                    <span>Copied IG Link</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>Copy IG Bio Link</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-3 space-y-2">
              {(Object.entries(metrics.bySource) as Array<[TrafficSource, number]>)
                .sort((a, b) => b[1] - a[1])
                .filter(([, count]) => count > 0)
                .map(([src, count]) => {
                  const pct =
                    metrics.totalVisits > 0
                      ? Math.round((count / metrics.totalVisits) * 100)
                      : 0;
                  return (
                    <div key={src} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-[#FFFBEB]/90">{SOURCE_LABELS[src]}</span>
                        <span className="font-semibold tabular-nums text-[#FDE68A]">
                          {count} ({pct}%)
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#0F172A]">
                        <div
                          className="h-full rounded-full bg-[#F59E0B]"
                          style={{ width: `${Math.max(4, pct)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              {metrics.totalVisits === 0 && (
                <p className="text-xs text-[#FFFBEB]/60">No visits recorded in this period yet.</p>
              )}
            </div>
          </section>

          {/* Device & Launch Mode */}
          <div className="grid grid-cols-2 gap-3">
            <section className="rounded-2xl border border-[#F59E0B]/20 bg-[#1E1B4B]/80 p-3.5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#FDE68A]">
                Devices
              </h2>
              <ul className="mt-2.5 space-y-1.5 text-xs">
                {(Object.entries(metrics.byPlatform) as Array<[DevicePlatform, number]>).map(
                  ([plat, count]) => (
                    <li key={plat} className="flex justify-between text-[#FFFBEB]/85">
                      <span>{PLATFORM_LABELS[plat]}</span>
                      <span className="font-semibold tabular-nums text-[#FFFBEB]">{count}</span>
                    </li>
                  )
                )}
              </ul>
            </section>

            <section className="rounded-2xl border border-[#F59E0B]/20 bg-[#1E1B4B]/80 p-3.5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#FDE68A]">
                Opened Via
              </h2>
              <ul className="mt-2.5 space-y-1.5 text-xs">
                {(Object.entries(metrics.byMode) as Array<[LaunchMode, number]>).map(
                  ([mode, count]) => (
                    <li key={mode} className="flex justify-between text-[#FFFBEB]/85">
                      <span>{MODE_LABELS[mode]}</span>
                      <span className="font-semibold tabular-nums text-[#FFFBEB]">{count}</span>
                    </li>
                  )
                )}
              </ul>
            </section>
          </div>

          {/* Install Events Breakdown & Log */}
          <section className="rounded-2xl border border-[#F59E0B]/20 bg-[#1E1B4B]/80 p-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#FDE68A]">
              Install Events Detail
            </h2>
            <div className="mt-2.5 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-[#0F172A]/75 px-2 py-2">
                <p className="text-sm font-bold tabular-nums text-emerald-300">
                  {metrics.installAcceptedCount}
                </p>
                <p className="text-[10px] text-[#FFFBEB]/65">Direct Installs</p>
              </div>
              <div className="rounded-xl bg-[#0F172A]/75 px-2 py-2">
                <p className="text-sm font-bold tabular-nums text-[#FDE68A]">
                  {metrics.installClicks}
                </p>
                <p className="text-[10px] text-[#FFFBEB]/65">Install Taps</p>
              </div>
              <div className="rounded-xl bg-[#0F172A]/75 px-2 py-2">
                <p className="text-sm font-bold tabular-nums text-sky-300">
                  {metrics.installGuideOpens}
                </p>
                <p className="text-[10px] text-[#FFFBEB]/65">Guide Opens</p>
              </div>
            </div>

            {metrics.installLog.length === 0 ? (
              <p className="mt-3 text-xs text-[#FFFBEB]/60">
                No install events recorded in this period yet.
              </p>
            ) : (
              <ul className="mt-3 max-h-64 space-y-2 overflow-y-auto pr-1">
                {metrics.installLog.map((ev) => {
                  const badge =
                    ev.type === 'install_accepted'
                      ? { label: 'Installed', cls: 'bg-emerald-500/20 text-emerald-300' }
                      : ev.type === 'visit'
                        ? { label: 'App Launch', cls: 'bg-sky-500/20 text-sky-300' }
                        : ev.type === 'install_click'
                          ? { label: 'Install Tap', cls: 'bg-[#F59E0B]/20 text-[#FDE68A]' }
                          : { label: 'Guide Open', cls: 'bg-purple-500/20 text-purple-200' };
                  const timeLabel = new Date(ev.createdAtMs).toLocaleString(undefined, {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  });
                  return (
                    <li
                      key={ev.id}
                      className="flex items-center justify-between gap-2 rounded-xl bg-[#0F172A]/70 px-3 py-2 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ${badge.cls}`}
                          >
                            {badge.label}
                          </span>
                          <span className="truncate text-[#FFFBEB]/90">
                            {PLATFORM_LABELS[ev.platform]} · {SOURCE_LABELS[ev.source]}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[10px] text-[#FFFBEB]/55 tabular-nums">
                          {timeLabel} · Device #{ev.visitorId.slice(-6)}
                        </p>
                      </div>
                      <span className="shrink-0 text-[10px] text-[#FFFBEB]/60">
                        {MODE_LABELS[ev.mode]}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          {/* Top Stories */}
          <section className="rounded-2xl border border-[#F59E0B]/20 bg-[#1E1B4B]/80 p-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#FDE68A]">
              Top Stories
            </h2>
            {metrics.topStories.length === 0 ? (
              <p className="mt-2 text-xs text-[#FFFBEB]/60">No story plays recorded yet.</p>
            ) : (
              <ul className="mt-3 space-y-2">
                {metrics.topStories.map((story) => (
                  <li
                    key={story.lessonId}
                    className="flex items-center justify-between gap-2 rounded-xl bg-[#0F172A]/70 px-3 py-2 text-xs"
                  >
                    <span className="truncate font-medium text-[#FFFBEB]">{story.title}</span>
                    <span className="shrink-0 tabular-nums text-[#FDE68A]">
                      {story.opens} plays · {story.completions} done
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
