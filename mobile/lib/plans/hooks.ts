// Supabase-backed plan progress + day responses.
// Gating rule (docs/FAITH_PLANS_BRIEF.md section 4): one day unlocks per
// calendar day. One missed day can be caught up; beyond that the streak
// breaks, but the plan itself never locks a user out permanently.
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase/client";
import { useCurrentUserId } from "@/lib/supabase-user";
import { useJournal } from "@/lib/store";
import type { PlanDayResponseRow, PlanProgressRow } from "./types";

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function daysBetween(a: string, b: string) {
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.round((new Date(b + "T00:00:00").getTime() - new Date(a + "T00:00:00").getTime()) / msPerDay);
}

// Can the user complete `current_day` today, per the gating rule above?
export function canCompleteToday(progress: PlanProgressRow | null | undefined): boolean {
  if (!progress) return true; // no row yet — starting day 1
  if (!progress.last_completed_date) return true; // started, but day 1 not done yet
  return daysBetween(progress.last_completed_date, todayStr()) >= 1;
}

async function fetchProgress(userId: string, planId: string): Promise<PlanProgressRow | null> {
  const { data, error } = await supabase
    .from("plan_progress")
    .select("*")
    .eq("user_id", userId)
    .eq("plan_id", planId)
    .maybeSingle();
  if (error) throw error;
  return data;
}

async function fetchResponses(userId: string, planId: string): Promise<PlanDayResponseRow[]> {
  const { data, error } = await supabase
    .from("plan_day_responses")
    .select("*")
    .eq("user_id", userId)
    .eq("plan_id", planId)
    .order("day", { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export function usePlanProgress(planId: string) {
  const { data: userId } = useCurrentUserId();
  return useQuery({
    queryKey: ["plan-progress", planId, userId],
    queryFn: () => fetchProgress(userId!, planId),
    enabled: !!userId,
  });
}

export function usePlanResponses(planId: string) {
  const { data: userId } = useCurrentUserId();
  return useQuery({
    queryKey: ["plan-responses", planId, userId],
    queryFn: () => fetchResponses(userId!, planId),
    enabled: !!userId,
  });
}

function usePlanQueriesInvalidator(planId: string) {
  const queryClient = useQueryClient();
  const { data: userId } = useCurrentUserId();
  return () => {
    queryClient.invalidateQueries({ queryKey: ["plan-progress", planId, userId] });
    queryClient.invalidateQueries({ queryKey: ["plan-responses", planId, userId] });
  };
}

export function useStartPlan(planId: string) {
  const { data: userId } = useCurrentUserId();
  const invalidate = usePlanQueriesInvalidator(planId);
  return useMutation({
    mutationFn: async () => {
      if (!userId) throw new Error("Not signed in");
      const { error } = await supabase.from("plan_progress").insert({
        user_id: userId,
        plan_id: planId,
        current_day: 1,
      });
      if (error) throw error;
    },
    onSuccess: invalidate,
  });
}

export function useSaveCheckIn(planId: string) {
  const { data: userId } = useCurrentUserId();
  const invalidate = usePlanQueriesInvalidator(planId);
  return useMutation({
    mutationFn: async (patch: { check_in_start?: number; check_in_end?: number }) => {
      if (!userId) throw new Error("Not signed in");
      const { error } = await supabase
        .from("plan_progress")
        .update(patch)
        .eq("user_id", userId)
        .eq("plan_id", planId);
      if (error) throw error;
    },
    onSuccess: invalidate,
  });
}

// Saves the day's written answer without advancing progress — lets the user
// type and have it persisted before they hit "Mark day complete".
export function useSaveDayResponse(planId: string) {
  const { data: userId } = useCurrentUserId();
  const invalidate = usePlanQueriesInvalidator(planId);
  return useMutation({
    mutationFn: async ({ day, text }: { day: number; text: string }) => {
      if (!userId) throw new Error("Not signed in");
      const { error } = await supabase
        .from("plan_day_responses")
        .upsert(
          { user_id: userId, plan_id: planId, day, response_text: text },
          { onConflict: "user_id,plan_id,day" },
        );
      if (error) throw error;
    },
    onSuccess: invalidate,
  });
}

export function useCompleteDay(planId: string, duration: number) {
  const { data: userId } = useCurrentUserId();
  const invalidate = usePlanQueriesInvalidator(planId);
  const { add: addJournalEntry } = useJournal();
  return useMutation({
    mutationFn: async ({
      day,
      responseText,
      progress,
    }: {
      day: number;
      responseText: string;
      progress: PlanProgressRow | null | undefined;
    }) => {
      if (!userId) throw new Error("Not signed in");
      const today = todayStr();

      const { error: responseError } = await supabase
        .from("plan_day_responses")
        .upsert(
          { user_id: userId, plan_id: planId, day, response_text: responseText, completed_at: new Date().toISOString() },
          { onConflict: "user_id,plan_id,day" },
        );
      if (responseError) throw responseError;

      const gap = progress?.last_completed_date ? daysBetween(progress.last_completed_date, today) : 1;
      const nextStreak = gap === 1 ? (progress?.streak_count ?? 0) + 1 : 1;
      const nextDay = day + 1;
      const isFinished = nextDay > duration;

      const { error: progressError } = await supabase
        .from("plan_progress")
        .update({
          current_day: isFinished ? day : nextDay,
          streak_count: nextStreak,
          last_completed_date: today,
          completed_at: isFinished ? new Date().toISOString() : null,
        })
        .eq("user_id", userId)
        .eq("plan_id", planId);
      if (progressError) throw progressError;

      if (responseText.trim()) {
        addJournalEntry(responseText.trim());
      }
    },
    onSuccess: invalidate,
  });
}
