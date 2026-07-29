// Plans migrated onto the new Supabase-backed engine. Every other plan id
// falls back to the old local-only system until its content is written.
import { anxiousToAnchored } from "./data/anxious-to-anchored";
import { closerToGod } from "./data/closer-to-god";
import { healingFromHeartbreak } from "./data/healing-from-heartbreak";
import { growingInPrayer } from "./data/growing-in-prayer";
import { overcomingFear } from "./data/overcoming-fear";
import { breakingBadHabits } from "./data/breaking-bad-habits";
import { trustingInUncertainty } from "./data/trusting-in-uncertainty";
import { purpose } from "./data/purpose";
import { godlyLeader } from "./data/godly-leader";
import type { FaithPlanDef } from "./types";

export const planEngineRegistry: Record<string, FaithPlanDef> = {
  [anxiousToAnchored.id]: anxiousToAnchored,
  [closerToGod.id]: closerToGod,
  [healingFromHeartbreak.id]: healingFromHeartbreak,
  [growingInPrayer.id]: growingInPrayer,
  [overcomingFear.id]: overcomingFear,
  [breakingBadHabits.id]: breakingBadHabits,
  [trustingInUncertainty.id]: trustingInUncertainty,
  [purpose.id]: purpose,
  [godlyLeader.id]: godlyLeader,
};
