import { X, Sparkles, Check, Crown } from "lucide-react";
import { useEffect } from "react";
import { usePremium } from "@/lib/store";

const benefits = [
  "Unlimited AI Christian Coach",
  "10 mood reloads per day",
  "All 30-day Faith Plans",
  "Voice prayers & audio narration",
  "Prayer Journal with answered tracking",
  "Verse wallpapers & shareables",
  "Personalized devotionals",
  "Sleep with God Premium",
];

export function PaywallSheet({
  open,
  onClose,
  title = "Unlock the full journey",
  highlight,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  highlight?: string;
}) {
  const { startTrial, subscribe } = usePremium();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md animate-fade-in" onClick={onClose} />
      <div
        className="relative w-full max-w-md rounded-t-3xl border border-primary/30 bg-card/95 backdrop-blur-2xl shadow-divine animate-slide-up"
        style={{ animation: "fade-up 0.4s cubic-bezier(0.22,1,0.36,1)" }}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-background/60 text-muted-foreground hover:text-foreground"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative overflow-hidden rounded-t-3xl p-6 pt-7">
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-divine-gradient opacity-25 blur-3xl" />
          <div className="absolute -left-10 bottom-0 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />

          <div className="relative">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-divine-gradient px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
              <Crown className="h-3 w-3" /> HeavenMade+
            </div>
            <h2 className="mt-4 font-serif text-3xl leading-tight">{title}</h2>
            {highlight && (
              <p className="mt-2 text-sm text-primary/90">{highlight}</p>
            )}

            <ul className="mt-5 grid grid-cols-1 gap-2">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-divine-gradient">
                    <Check className="h-3 w-3 text-primary-foreground" strokeWidth={3} />
                  </span>
                  <span className="leading-snug">{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-2xl border border-primary/30 bg-primary/5 p-4">
              <div className="flex items-baseline justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">Yearly</p>
                  <p className="font-serif text-2xl font-bold">$4.16<span className="text-sm text-muted-foreground">/mo</span></p>
                  <p className="text-[11px] text-muted-foreground">Billed annually at $49.99/year</p>
                  <p className="text-[11px] font-semibold text-primary">Save 58%</p>
                </div>
                <div className="text-right opacity-70">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">Monthly</p>
                  <p className="font-serif text-xl">$9.99<span className="text-sm text-muted-foreground">/mo</span></p>
                </div>
              </div>
            </div>

            <button
              onClick={() => { startTrial(); onClose(); }}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-divine-gradient py-4 text-sm font-semibold text-primary-foreground divine-glow transition active:scale-[0.99]"
            >
              <Sparkles className="h-4 w-4" /> Start 4-day free trial
            </button>
            <button
              onClick={() => { subscribe(); onClose(); }}
              className="mt-2 w-full rounded-2xl border border-border bg-background/40 py-3 text-xs text-muted-foreground"
            >
              Restore purchase
            </button>
            <p className="mt-3 text-center text-[10px] text-muted-foreground">
              Cancel anytime · Auto-renews after trial · Faith-first, never spammed
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
