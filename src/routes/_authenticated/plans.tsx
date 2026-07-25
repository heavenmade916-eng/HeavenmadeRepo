import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Crown, Sparkles } from "lucide-react";
import { faithPlansFull } from "@/lib/content";
import { usePlanProgress, usePremium } from "@/lib/store";

export const Route = createFileRoute("/_authenticated/plans")({
  ssr: false,
  component: PlansPage,
});

function PlansPage() {
  const navigate = useNavigate();
  const { progress } = usePlanProgress();
  const { isPremium } = usePremium();

  return (
    <div className="mx-auto max-w-md px-5 pt-10 pb-32">
      <button onClick={() => navigate({ to: "/" })} className="flex items-center gap-2 text-sm text-muted-foreground">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <div className="fade-up mt-6">
        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Premium Faith Plans</p>
        <h1 className="mt-1 text-3xl">Walk a journey</h1>
        <p className="mt-2 text-sm text-muted-foreground">Pick a season. Receive daily verse, devotion, prayer, and one small challenge.</p>
      </div>

      {!isPremium && (
        <Link
          to="/premium"
          className="fade-up mt-5 flex items-center justify-between rounded-2xl border border-primary/40 bg-gradient-to-r from-primary/15 via-primary/5 to-transparent p-4"
        >
          <div className="flex items-center gap-3">
            <Crown className="h-5 w-5 text-primary" />
            <div>
              <p className="text-sm font-semibold">Unlock all plans</p>
              <p className="text-xs text-muted-foreground">Free 4-day trial · Cancel anytime</p>
            </div>
          </div>
          <Sparkles className="h-4 w-4 text-primary" />
        </Link>
      )}

      <div className="fade-up mt-6 space-y-3" style={{ animationDelay: "60ms" }}>
        {faithPlansFull.map((p) => {
          const prog = progress[p.id];
          const done = prog?.completedDays.length ?? 0;
          const pct = Math.round((done / p.days) * 100);
          return (
            <Link
              key={p.id}
              to="/plans/$planId"
              params={{ planId: p.id }}
              className={`group relative block overflow-hidden rounded-3xl border border-border bg-gradient-to-br ${p.color} p-5 transition active:scale-[0.99]`}
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-divine-gradient opacity-20 blur-2xl" />
              <div className="relative">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-background/40 text-2xl">
                      {p.emoji}
                    </div>
                    <div>
                      <p className="font-serif text-lg leading-tight">{p.title}</p>
                      <p className="text-[11px] text-muted-foreground">{p.description}</p>
                    </div>
                  </div>
                  {p.premium && (
                    <div className="rounded-full bg-divine-gradient px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-primary-foreground">
                      Plus
                    </div>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                    {prog ? `Day ${Math.min(prog.day, p.days)} of ${p.days}` : `${p.days} days`}
                  </p>
                  <p className="text-[11px] text-primary">{prog ? `${pct}% complete` : "Start journey →"}</p>
                </div>
                <div className="mt-2 h-1 overflow-hidden rounded-full bg-background/40">
                  <div className="h-full bg-divine-gradient transition-all" style={{ width: `${pct}%` }} />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
