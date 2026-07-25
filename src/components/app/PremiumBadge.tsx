import { Crown, Lock } from "lucide-react";

export function PremiumChip({ small }: { small?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full bg-divine-gradient ${small ? "px-1.5 py-0.5 text-[9px]" : "px-2 py-0.5 text-[10px]"} font-semibold uppercase tracking-wider text-primary-foreground`}>
      <Crown className={small ? "h-2.5 w-2.5" : "h-3 w-3"} /> Plus
    </span>
  );
}

export function LockChip() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-primary/40 bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
      <Lock className="h-2.5 w-2.5" /> Locked
    </span>
  );
}
