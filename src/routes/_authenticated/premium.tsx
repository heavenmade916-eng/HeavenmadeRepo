import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Crown, Sparkles, Check, ArrowLeft, Infinity as InfIcon, Wand2, NotebookPen, Image as ImageIcon, Moon, Heart, BookOpen, X } from "lucide-react";
import { useState } from "react";
import { usePremium } from "@/lib/store";

export const Route = createFileRoute("/_authenticated/premium")({
  ssr: false,
  component: PremiumPage,
});

const features = [
  { icon: InfIcon, title: "Unlimited AI Coach", desc: "Endless faith-based conversations with memory." },
  { icon: Heart, title: "10 Mood Reloads / day", desc: "Fresh verses, prayers & reflections any time." },
  { icon: BookOpen, title: "All Faith Plans", desc: "30-day journeys for anxiety, purpose, healing, more." },
  { icon: Wand2, title: "Voice Prayers", desc: "Tap 'Pray for Me' and hear it spoken over you." },
  { icon: NotebookPen, title: "Prayer Journal", desc: "Track requests, mark answered, see God move." },
  { icon: ImageIcon, title: "Verse Wallpapers", desc: "Lock-screen & story-ready shareables." },
  { icon: Moon, title: "Sleep with God+", desc: "Night devotionals, guided reflections & audio." },
];

type PlanChoice = "monthly" | "yearly";

function PremiumPage() {
  const navigate = useNavigate();
  const { isPremium, startTrial, subscribe, cancel, trialEndsAt } = usePremium();
  const [plan, setPlan] = useState<PlanChoice>("yearly");

  return (
    <div className="mx-auto max-w-md px-5 pt-10 pb-32">
      <button onClick={() => navigate({ to: "/profile" })} className="flex items-center gap-2 text-sm text-muted-foreground">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <div className="fade-up relative mt-6 overflow-hidden rounded-3xl border border-primary/30 p-7">
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-divine-gradient opacity-25 blur-3xl" />
        <div className="absolute -left-10 bottom-0 h-40 w-40 rounded-full bg-primary/30 blur-3xl" />
        <div className="relative">
          <div className="divine-halo inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-divine-gradient">
            <Crown className="h-7 w-7 text-primary-foreground" />
          </div>
          <h1 className="mt-4 font-serif text-4xl leading-tight">HeavenMade+</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            A premium space for deeper faith. No noise. Just you and God.
          </p>
        </div>
      </div>

      {isPremium && (
        <div className="fade-up glass-card mt-4 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-divine-gradient">
              <Check className="h-5 w-5 text-primary-foreground" strokeWidth={3} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold">
                {trialEndsAt ? "Free trial active" : "You're a member"}
              </p>
              <p className="text-xs text-muted-foreground">
                {trialEndsAt ? `Trial ends ${new Date(trialEndsAt).toLocaleDateString()}` : "Thank you for supporting HeavenMade"}
              </p>
            </div>
          </div>
          <button
            onClick={cancel}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-background/40 py-3 text-sm"
          >
            <X className="h-4 w-4" />
            Cancel membership
          </button>
        </div>
      )}

      <div className="fade-up mt-6 space-y-2" style={{ animationDelay: "60ms" }}>
        {features.map((f, i) => (
          <div key={i} className="glass-card flex items-start gap-3 p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-divine-gradient/20 border border-primary/30">
              <f.icon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold">{f.title}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {!isPremium && (
        <>
          <div className="fade-up mt-6 grid grid-cols-2 gap-3" style={{ animationDelay: "120ms" }}>
            <PlanCard
              label="Yearly"
              price="$4.16/mo"
              sub="Billed annually at $49.99/year"
              savings="Save 58%"
              highlight
              selected={plan === "yearly"}
              onClick={() => setPlan("yearly")}
            />
            <PlanCard
              label="Monthly"
              price="$9.99"
              sub="billed monthly"
              selected={plan === "monthly"}
              onClick={() => setPlan("monthly")}
            />
          </div>

          <button
            onClick={startTrial}
            className="fade-up mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-divine-gradient py-4 font-semibold text-primary-foreground divine-glow transition active:scale-[0.99]"
            style={{ animationDelay: "180ms" }}
          >
            <Sparkles className="h-4 w-4" />
            Start 4-day free trial
          </button>
          <p className="mt-2 text-center text-[10px] text-muted-foreground">
            No payment required during the trial
          </p>

          <button
            onClick={subscribe}
            className="fade-up mt-3 w-full rounded-2xl border border-primary/40 bg-background/40 py-3 text-sm font-medium"
            style={{ animationDelay: "200ms" }}
          >
            {`Subscribe now — ${plan === "yearly" ? "$49.99/yr" : "$9.99/mo"}`}
          </button>

          <p className="mt-3 text-center text-[10px] text-muted-foreground">
            Cancel anytime
          </p>
        </>
      )}
    </div>
  );
}

function PlanCard({
  label,
  price,
  sub,
  savings,
  highlight,
  selected,
  onClick,
}: {
  label: string;
  price: string;
  sub: string;
  savings?: string;
  highlight?: boolean;
  selected?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative overflow-hidden rounded-2xl border p-4 text-left transition ${
        selected ? "border-primary bg-primary/10 ring-2 ring-primary/40" : highlight ? "border-primary/60 bg-primary/5" : "border-border bg-background/40"
      }`}
    >
      {highlight && (
        <div className="absolute right-2 top-2 rounded-full bg-divine-gradient px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-primary-foreground">
          Best
        </div>
      )}
      <p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="mt-1 font-serif text-2xl">{price}</p>
      <p className="mt-0.5 text-[11px] text-primary">{sub}</p>
      {savings && (
        <p className="mt-1 text-[11px] font-semibold text-primary/90">{savings}</p>
      )}
    </button>
  );
}
