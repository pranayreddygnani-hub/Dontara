import { UserProgress } from '../types';

const STORAGE_KEY = 'vijayagatha_progress_v1';

export function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayDateString(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

const DEFAULT_PROGRESS: UserProgress = {
  xp: 0,
  coins: 0,
  streak: 1,
  lastActiveDate: getTodayDateString(),
  completedLessonIds: [],
  unlockedCardIds: [],
  unlockedPaidLessonIds: [],
  unlockedPaidCardIds: [],
  quizBestScores: {},
};

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_PROGRESS));
      return DEFAULT_PROGRESS;
    }

    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    const today = getTodayDateString();
    const yesterday = getYesterdayDateString();

    let streak = typeof parsed.streak === 'number' ? parsed.streak : 1;
    const lastActive = parsed.lastActiveDate || today;

    if (lastActive !== today) {
      if (lastActive === yesterday) {
        streak += 1;
      } else {
        streak = 1;
      }
    }

    const hydrated: UserProgress = {
      xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
      coins: typeof parsed.coins === 'number' ? parsed.coins : 0,
      streak,
      lastActiveDate: today,
      completedLessonIds: Array.isArray(parsed.completedLessonIds) ? parsed.completedLessonIds : [],
      unlockedCardIds: Array.isArray(parsed.unlockedCardIds) ? parsed.unlockedCardIds : [],
      unlockedPaidLessonIds: Array.isArray(parsed.unlockedPaidLessonIds)
        ? parsed.unlockedPaidLessonIds
        : [],
      unlockedPaidCardIds: Array.isArray(parsed.unlockedPaidCardIds)
        ? parsed.unlockedPaidCardIds
        : [],
      quizBestScores:
        parsed.quizBestScores && typeof parsed.quizBestScores === 'object'
          ? parsed.quizBestScores
          : {},
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(hydrated));
    return hydrated;
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore quota errors gracefully
  }
}

export function resetProgressStorage(): UserProgress {
  const fresh: UserProgress = {
    ...DEFAULT_PROGRESS,
    lastActiveDate: getTodayDateString(),
  };
  saveProgress(fresh);
  return fresh;
}
