import { PlanEngine } from "@/lib/plans/PlanEngine";
import { planEngineRegistry } from "@/lib/plans/registry";

export default function BootCheck() {
  return <PlanEngine plan={planEngineRegistry["anxious-to-anchored"]} />;
}
