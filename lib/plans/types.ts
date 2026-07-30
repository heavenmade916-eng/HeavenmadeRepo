// Faith Plan engine types. See docs/FAITH_PLANS_BRIEF.md.

export type PlanDay = {
  day: number;
  title: string;
  verseRef: string;
  verseText: string;
  devotion: string;
  prayer: string;
  challenge: string;
  responsePrompt: string;
  isWeekMarker?: boolean;
};

export type FaithPlanDef = {
  id: string;
  title: string;
  tagline: string;
  duration: number;
  color: string;
  emoji: string;
  checkInQuestion: string;
  artifactName: string;
  artifactDescription: string;
  whatYoullBuild: string;
  completionTitle: string;
  completionCopy: string;
  milestoneDays: number[];
  /** Shows a persistent crisis-resource card on every day screen. See
   * docs/FAITH_PLANS_BRIEF.md section 9 — required for any plan that
   * regularly touches grief, despair, or hopelessness. */
  sensitiveContent?: boolean;
  days: PlanDay[];
};

export type PlanProgressRow = {
  id: string;
  user_id: string;
  plan_id: string;
  current_day: number;
  streak_count: number;
  last_completed_date: string | null;
  started_at: string;
  completed_at: string | null;
  check_in_start: number | null;
  check_in_end: number | null;
};

export type PlanDayResponseRow = {
  id: string;
  user_id: string;
  plan_id: string;
  day: number;
  response_text: string | null;
  completed_at: string | null;
  created_at: string;
};
