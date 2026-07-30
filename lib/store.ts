// Local-only state hooks for HeavenMade's UI shell.
// Persists streak, stats, prayer journal, and feature usage limits.
// Premium status is Supabase-backed (see usePremium below) — it's the one
// piece of state that must be real, not local, so plans/coach/audio all gate
// off the same source of truth.
import { useEffect, useState, useCallback } from "react";
import { Linking, Platform } from "react-native";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as Crypto from "expo-crypto";
import type { PurchasesPackage } from "react-native-purchases";
import { supabase } from "@/lib/supabase/client";
import { useCurrentUserId } from "@/lib/supabase-user";
import { readKV, writeKV, subscribeKV, clearAllKV } from "@/lib/kv";
import { useCustomerInfo, isPurchasesAvailable, hasActiveEntitlement } from "@/lib/purchases";
import Purchases from "react-native-purchases";

function useStored<T>(key: string, fallback: T): [T, (v: T | ((prev: T) => T)) => void] {
  const [value, setValue] = useState<T>(() => readKV(key, fallback));
  useEffect(() => {
    return subscribeKV((changedKey) => {
      if (changedKey === key) setValue(readKV(key, fallback));
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  const set = useCallback(
    (v: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const next = typeof v === "function" ? (v as (p: T) => T)(prev) : v;
        writeKV(key, next);
        return next;
      });
    },
    [key],
  );
  return [value, set];
}

// ====== Premium (Supabase-backed) ======
async function fetchProfile(userId: string) {
  const { data, error } = await supabase
    .from("profiles")
    .select("is_premium, premium_trial_ends_at")
    .eq("id", userId)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export function usePremium() {
  const queryClient = useQueryClient();

  const { data: userId } = useCurrentUserId();

  const { data: profile } = useQuery({
    queryKey: ["profile", userId],
    queryFn: () => fetchProfile(userId!),
    enabled: !!userId,
  });

  // RevenueCat is the source of truth once a real purchase/restore happens.
  // The Supabase trial flag stays as a fallback for the pre-store-purchase
  // trial window and as a mirror so other server-side consumers of
  // `profiles.is_premium` (until a RevenueCat webhook is wired up) stay
  // roughly in sync.
  const { isPremium: revenueCatPremium, customerInfo } = useCustomerInfo();

  const supabasePremium =
    !!profile?.is_premium ||
    (profile?.premium_trial_ends_at ? new Date(profile.premium_trial_ends_at).getTime() > Date.now() : false);

  const isPremium = revenueCatPremium || supabasePremium;

  const updateProfile = useMutation({
    mutationFn: async (patch: { is_premium?: boolean; premium_trial_ends_at?: string | null }) => {
      if (!userId) throw new Error("Not signed in");
      // Upsert, not update: accounts created before the profiles-table
      // migration (or if the signup trigger ever misfires) have no row yet,
      // so a plain update would silently affect zero rows.
      const { error } = await supabase.from("profiles").upsert({ id: userId, ...patch }, { onConflict: "id" });
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["profile", userId] }),
  });

  // Purchasing an eligible product IS what starts its configured free
  // trial — there's no separate "start trial" call in RevenueCat/StoreKit.
  const purchase = async (pkg: PurchasesPackage) => {
    const { customerInfo: info } = await Purchases.purchasePackage(pkg);
    if (hasActiveEntitlement(info)) updateProfile.mutate({ is_premium: true });
  };

  const restore = async () => {
    const info = await Purchases.restorePurchases();
    if (hasActiveEntitlement(info)) updateProfile.mutate({ is_premium: true });
  };

  // Apple/Google don't allow an app to cancel a subscription on the user's
  // behalf — the only compliant action is deep-linking to the platform's own
  // subscription management screen.
  const manageSubscription = () => {
    const url =
      Platform.OS === "ios"
        ? "itms-apps://apps.apple.com/account/subscriptions"
        : "https://play.google.com/store/account/subscriptions";
    Linking.openURL(url).catch(() => {});
  };

  return {
    isPremium,
    purchase,
    restore,
    manageSubscription,
    purchasesAvailable: isPurchasesAvailable(),
    customerInfo,
    trialEndsAt: profile?.premium_trial_ends_at ?? undefined,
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
      { id: Crypto.randomUUID(), text, createdAt: new Date().toISOString(), answered: false },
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
      return [{ id: Crypto.randomUUID(), ...v, savedAt: new Date().toISOString() }, ...list];
    });
  };
  const remove = (id: string) => setVerses((l) => l.filter((x) => x.id !== id));
  const isSaved = (ref: string, text: string) =>
    verses.some((x) => x.reference === ref && x.text === text);
  return { verses, save, remove, isSaved };
}

// ====== Full local wipe (used by Delete Account) ======
export function clearAllLocalData() {
  clearAllKV();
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
