// Local-only state hooks for HeavenMade UI shell.
// Persists premium status, streak, stats, prayer journal, and feature usage limits.
import { useEffect, useState, useCallback } from "react";

const isBrowser = typeof window !== "undefined";

function read<T>(key: string, fallback: T): T {
  if (!isBrowser) return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  if (!isBrowser) return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent("hm:store", { detail: { key } }));
  } catch {}
}

function useStored<T>(key: string, fallback: T): [T, (v: T | ((prev: T) => T)) => void] {
  const [value, setValue] = useState<T>(() => read(key, fallback));
  useEffect(() => {
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent).detail as { key?: string } | undefined;
      if (detail?.key === key) setValue(read(key, fallback));
    };
    window.addEventListener("hm:store", onChange);
    return () => window.removeEventListener("hm:store", onChange);
  }, [key, fallback]);
  const set = useCallback(
    (v: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const next = typeof v === "function" ? (v as (p: T) => T)(prev) : v;
        write(key, next);
        return next;
      });
    },
    [key],
  );
  return [value, set];
}

// ====== Premium ======
const PREMIUM_KEY = "hm:premium";
export function usePremium() {
  const [data, setData] = useStored<{ active: boolean; trialEndsAt?: string }>(PREMIUM_KEY, { active: false });
  const isPremium =
    data.active || (data.trialEndsAt ? new Date(data.trialEndsAt).getTime() > Date.now() : false);
  return {
    isPremium,
    startTrial: () => {
      const end = new Date(Date.now() + 4 * 24 * 60 * 60 * 1000);
      setData({ active: false, trialEndsAt: end.toISOString() });
    },
    subscribe: () => setData({ active: true }),
    cancel: () => setData({ active: false }),
    trialEndsAt: data.trialEndsAt,
  };
}

// ====== Stats ======
type Stats = {
  prayersCompleted: number;
  devotionalsRead: number;
  chaptersRead: number;
  daysWithGod: number;
  versesSaved: number;
};
const STATS_KEY = "hm:stats";
export function useStats() {
  const [stats, setStats] = useStored<Stats>(STATS_KEY, {
    prayersCompleted: 12,
    devotionalsRead: 8,
    chaptersRead: 14,
    daysWithGod: 23,
    versesSaved: 6,
  });
  const bump = (k: keyof Stats, n = 1) => setStats((s) => ({ ...s, [k]: s[k] + n }));
  return { stats, bump };
}

// ====== Streak ======
const STREAK_KEY = "hm:streak";
export function useStreak() {
  const [data, setData] = useStored<{ count: number; lastDay?: string; best: number }>(STREAK_KEY, {
    count: 7,
    best: 12,
  });
  const today = new Date().toISOString().slice(0, 10);
  const checkIn = () => {
    setData((d) => {
      if (d.lastDay === today) return d;
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      const next = d.lastDay === yesterday ? d.count + 1 : 1;
      return { count: next, lastDay: today, best: Math.max(d.best, next) };
    });
  };
  return { streak: data.count, best: data.best, checkIn, alreadyToday: data.lastDay === today };
}

// ====== Daily mood reloads ======
const MOOD_KEY = "hm:mood";
type MoodUsage = { day: string; counts: Record<string, number> };
export function useMoodReload(mood: string) {
  const today = new Date().toISOString().slice(0, 10);
  const [data, setData] = useStored<MoodUsage>(MOOD_KEY, { day: today, counts: {} });
  const { isPremium } = usePremium();
  const usage = data.day === today ? data.counts[mood] ?? 0 : 0;
  const FREE = 1;
  const PREMIUM = 11; // 1 + 10 reloads
  const limit = isPremium ? PREMIUM : FREE;
  const canReload = usage < limit - 1; // can still reload more times
  const isLockedNext = !isPremium && usage >= FREE - 0; // after first view, reload is locked
  const reload = () => {
    setData((d) => {
      const counts = d.day === today ? { ...d.counts } : {};
      counts[mood] = (counts[mood] ?? 0) + 1;
      return { day: today, counts };
    });
  };
  return { usage, limit, canReload, isLockedNext, reload, isPremium };
}

// ====== Daily coach msg limit ======
const COACH_KEY = "hm:coach-usage";
export function useCoachLimit() {
  const today = new Date().toISOString().slice(0, 10);
  const [data, setData] = useStored<{ day: string; count: number }>(COACH_KEY, { day: today, count: 0 });
  const { isPremium } = usePremium();
  const FREE = 5;
  const count = data.day === today ? data.count : 0;
  const remaining = isPremium ? Infinity : Math.max(0, FREE - count);
  const consume = () => {
    setData((d) => {
      if (d.day !== today) return { day: today, count: 1 };
      return { day: today, count: d.count + 1 };
    });
  };
  return { remaining, limit: FREE, isPremium, consume, count };
}

// ====== Prayer journal ======
export type JournalEntry = {
  id: string;
  text: string;
  createdAt: string;
  answered: boolean;
  answeredAt?: string;
};
const JOURNAL_KEY = "hm:journal";
export function useJournal() {
  const [entries, setEntries] = useStored<JournalEntry[]>(JOURNAL_KEY, []);
  const add = (text: string) =>
    setEntries((e) => [
      { id: crypto.randomUUID(), text, createdAt: new Date().toISOString(), answered: false },
      ...e,
    ]);
  const toggleAnswered = (id: string) =>
    setEntries((e) =>
      e.map((x) =>
        x.id === id
          ? { ...x, answered: !x.answered, answeredAt: !x.answered ? new Date().toISOString() : undefined }
          : x,
      ),
    );
  const remove = (id: string) => setEntries((e) => e.filter((x) => x.id !== id));
  const total = entries.length;
  const answered = entries.filter((e) => e.answered).length;
  return { entries, add, toggleAnswered, remove, total, answered };
}

// ====== Saved verses ======
export type SavedVerse = { id: string; text: string; reference: string; savedAt: string };
const SAVED_KEY = "hm:saved-verses";
export function useSavedVerses() {
  const [verses, setVerses] = useStored<SavedVerse[]>(SAVED_KEY, []);
  const save = (v: { text: string; reference: string }) => {
    setVerses((list) => {
      if (list.some((x) => x.reference === v.reference && x.text === v.text)) return list;
      return [{ id: crypto.randomUUID(), ...v, savedAt: new Date().toISOString() }, ...list];
    });
  };
  const remove = (id: string) => setVerses((l) => l.filter((x) => x.id !== id));
  const isSaved = (ref: string, text: string) =>
    verses.some((x) => x.reference === ref && x.text === text);
  return { verses, save, remove, isSaved };
}

// ====== Faith plan progress ======
const PLAN_KEY = "hm:plans";
type PlanProgress = Record<string, { day: number; startedAt: string; completedDays: number[] }>;
export function usePlanProgress() {
  const [data, setData] = useStored<PlanProgress>(PLAN_KEY, {});
  const start = (planId: string) =>
    setData((d) => (d[planId] ? d : { ...d, [planId]: { day: 1, startedAt: new Date().toISOString(), completedDays: [] } }));
  const completeDay = (planId: string, day: number) =>
    setData((d) => {
      const cur = d[planId] ?? { day: 1, startedAt: new Date().toISOString(), completedDays: [] };
      if (cur.completedDays.includes(day)) return d;
      return {
        ...d,
        [planId]: { ...cur, completedDays: [...cur.completedDays, day], day: Math.max(cur.day, day + 1) },
      };
    });
  return { progress: data, start, completeDay };
}
