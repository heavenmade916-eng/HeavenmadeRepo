import { createFileRoute, useNavigate, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Check, Sparkles, BookOpen, Heart, Target, Crown } from "lucide-react";
import { faithPlansFull, type FaithPlan } from "@/lib/content";
import { usePlanProgress, usePremium, useStats } from "@/lib/store";
import { PaywallSheet } from "@/components/app/PaywallSheet";

export const Route = createFileRoute("/_authenticated/plans/$planId")({
  ssr: false,
  component: PlanDetail,
  loader: ({ params }) => {
    const plan = faithPlansFull.find((p) => p.id === params.planId);
    if (!plan) throw notFound();
    return { plan };
  },
});

function PlanDetail() {
  const { plan } = Route.useLoaderData() as { plan: FaithPlan };
  const navigate = useNavigate();
  const { isPremium } = usePremium();
  const { progress, start, completeDay } = usePlanProgress();
  const { bump } = useStats();
  const [paywall, setPaywall] = useState(false);
  const prog = progress[plan.id];
  const currentDay = prog?.day ?? 1;
  const [activeDay, setActiveDay] = useState(currentDay);
  const day = plan.daily.find((d) => d.day === activeDay) ?? plan.daily[0];
  const isDone = prog?.completedDays.includes(activeDay) ?? false;

  if (plan.premium && !isPremium) {
    return (
      <div className="mx-auto max-w-md px-5 pt-10 pb-32">
        <button onClick={() => navigate({ to: "/plans" })} className="flex items-center gap-2 text-sm text-muted-foreground">
          <ArrowLeft className="h-4 w-4" /> Back
        </button>
        <div className={`fade-up relative mt-6 overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br ${plan.color} p-7`}>
          <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-divine-gradient opacity-25 blur-3xl" />
          <div className="relative">
            <div className="text-4xl">{plan.emoji}</div>
            <h1 className="mt-3 font-serif text-3xl leading-tight">{plan.title}</h1>
            <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>
            <p className="mt-1 text-xs text-primary">{plan.days} days · Premium</p>
          </div>
        </div>
        <button
          onClick={() => setPaywall(true)}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-divine-gradient py-4 font-semibold text-primary-foreground divine-glow"
        >
          <Crown className="h-4 w-4" /> Unlock this plan
        </button>
        <PaywallSheet open={paywall} onClose={() => setPaywall(false)} title={`Unlock ${plan.title}`} highlight="All plans included with HeavenMade+" />
      </div>
    );
  }

  function start_() {
    start(plan.id);
  }

  function complete() {
    completeDay(plan.id, activeDay);
    bump("devotionalsRead");
    bump("prayersCompleted");
    if (activeDay < plan.days) setActiveDay(activeDay + 1);
  }

  return (
    <div className="mx-auto max-w-md px-5 pt-10 pb-32">
      <button onClick={() => navigate({ to: "/plans" })} className="flex items-center gap-2 text-sm text-muted-foreground">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <div className={`fade-up relative mt-6 overflow-hidden rounded-3xl border border-border bg-gradient-to-br ${plan.color} p-6`}>
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-divine-gradient opacity-25 blur-3xl" />
        <div className="relative">
          <div className="flex items-center gap-3">
            <div className="text-3xl">{plan.emoji}</div>
            <div>
              <h1 className="font-serif text-2xl leading-tight">{plan.title}</h1>
              <p className="text-[11px] text-muted-foreground">{plan.description}</p>
            </div>
          </div>
        </div>
      </div>

      {!prog && (
        <button onClick={start_} className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-divine-gradient py-3 text-sm font-semibold text-primary-foreground divine-glow">
          <Sparkles className="h-4 w-4" /> Start day 1
        </button>
      )}

      {/* Day picker */}
      <div className="fade-up mt-5 -mx-5 overflow-x-auto px-5">
        <div className="flex gap-2 pb-2">
          {plan.daily.map((d) => {
            const completed = prog?.completedDays.includes(d.day) ?? false;
            const active = d.day === activeDay;
            return (
              <button
                key={d.day}
                onClick={() => setActiveDay(d.day)}
                className={`flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-2xl border text-xs font-semibold transition ${
                  active
                    ? "border-primary bg-divine-gradient text-primary-foreground divine-glow"
                    : completed
                    ? "border-primary/40 bg-primary/10 text-primary"
                    : "border-border bg-background/40 text-muted-foreground"
                }`}
              >
                <span className="text-[9px] uppercase tracking-wider opacity-70">Day</span>
                <span>{d.day}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="fade-up mt-3 text-center">
        <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Today's theme</p>
        <h2 className="mt-1 font-serif text-2xl">{day.theme}</h2>
      </div>

      <Section icon={BookOpen} title="Scripture" delay={60}>
        <p className="font-serif text-lg leading-snug">"{day.verse}"</p>
        <p className="mt-2 text-sm text-primary">{day.reference}</p>
      </Section>

      <Section icon={Sparkles} title="Devotion" delay={120}>
        <p className="text-sm leading-relaxed">{day.devotion}</p>
      </Section>

      <Section icon={Heart} title="Prayer" delay={180}>
        <p className="font-serif text-base leading-relaxed">{day.prayer}</p>
      </Section>

      <Section icon={Target} title="Challenge" delay={240}>
        <p className="text-sm leading-relaxed">{day.challenge}</p>
      </Section>

      <button
        onClick={complete}
        disabled={isDone}
        className={`mt-6 flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-sm font-semibold transition ${
          isDone
            ? "border border-primary/40 bg-primary/10 text-primary"
            : "bg-divine-gradient text-primary-foreground divine-glow active:scale-[0.99]"
        }`}
      >
        <Check className="h-4 w-4" /> {isDone ? "Day complete" : "Mark day complete"}
      </button>
    </div>
  );
}

function Section({ icon: Icon, title, children, delay }: { icon: typeof Heart; title: string; children: React.ReactNode; delay: number }) {
  return (
    <div className="fade-up glass-card mt-4 p-5" style={{ animationDelay: `${delay}ms` }}>
      <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary">
        <Icon className="h-3 w-3" /> {title}
      </div>
      <div className="mt-3">{children}</div>
    </div>
  );
}
