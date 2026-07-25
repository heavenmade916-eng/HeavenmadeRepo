import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { ArrowLeft, Sparkles, BookOpen, Heart, Bookmark, Share2, RefreshCw, Lock, MessageCircle, Crown } from "lucide-react";
import { feelings } from "@/lib/app-data";
import { moodVariants } from "@/lib/content";
import { useMoodReload, usePremium, useSavedVerses, useStats } from "@/lib/store";
import { PaywallSheet } from "@/components/app/PaywallSheet";
import { AudioButton } from "@/components/app/AudioButton";
import { toast } from "sonner";

const search = z.object({
  mood: z.string().optional(),
  emergency: z.string().optional(),
});

export const Route = createFileRoute("/_authenticated/feelings")({
  validateSearch: search,
  component: FeelingsPage,
});

function FeelingsPage() {
  const { mood: initial, emergency } = Route.useSearch();
  const [selected, setSelected] = useState<string | null>(initial ?? (emergency ? "anxiety" : null));
  const navigate = useNavigate();

  useEffect(() => {
    if (initial && initial !== selected) setSelected(initial);
  }, [initial]);

  if (selected) return <Result mood={selected} onBack={() => { setSelected(null); navigate({ to: "/feelings" }); }} />;

  return (
    <div className="mx-auto max-w-md px-5 pt-12 pb-32">
      <div className="fade-up">
        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Be still</p>
        <h1 className="mt-1 text-3xl">How are you feeling today?</h1>
        <p className="mt-2 text-sm text-muted-foreground">Choose what's true. Receive a verse, a prayer, a word of life.</p>
      </div>

      <div className="fade-up mt-8 grid grid-cols-2 gap-3" style={{ animationDelay: "60ms" }}>
        {feelings.map((f, i) => (
          <button
            key={f.id}
            onClick={() => setSelected(f.id)}
            className={`glass-card group flex h-32 flex-col items-center justify-center gap-2 bg-gradient-to-br ${f.color} transition active:scale-[0.97] hover:scale-[1.02]`}
            style={{ animationDelay: `${i * 30}ms` }}
          >
            <span className="text-3xl transition-transform group-hover:scale-110">{f.emoji}</span>
            <span className="text-sm font-medium">{f.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Result({ mood, onBack }: { mood: string; onBack: () => void }) {
  const variants = moodVariants[mood] ?? moodVariants.anxiety;
  const feeling = feelings.find((f) => f.id === mood);
  const { usage, limit, reload, isPremium } = useMoodReload(mood);
  const { save, isSaved } = useSavedVerses();
  const { bump } = useStats();
  const [paywall, setPaywall] = useState(false);
  const index = Math.min(usage, variants.length - 1);
  const r = variants[index];
  const isLastFree = !isPremium && usage >= 0;
  const remaining = Math.max(0, limit - usage - 1);

  useEffect(() => {
    bump("prayersCompleted");
  }, [mood]);

  function onReload() {
    if (!isPremium) {
      setPaywall(true);
      return;
    }
    if (usage + 1 >= variants.length) {
      toast("You've seen all variations today. Come back tomorrow.");
      return;
    }
    reload();
  }

  function onSave() {
    save({ text: r.verse, reference: r.reference });
    bump("versesSaved");
    toast.success("Verse saved");
  }

  async function onShare() {
    const text = `"${r.verse}" — ${r.reference}\n\nvia HeavenMade`;
    if (navigator.share) {
      try { await navigator.share({ text }); } catch {}
    } else {
      try {
        await navigator.clipboard.writeText(text);
        toast.success("Copied to clipboard");
      } catch {}
    }
  }

  const saved = isSaved(r.reference, r.verse);

  return (
    <div className="mx-auto max-w-md px-5 pt-10 pb-32">
      <button onClick={onBack} className="flex items-center gap-2 text-sm text-muted-foreground">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <div className="fade-up mt-6 flex items-end justify-between">
        <div>
          <div className="text-5xl">{feeling?.emoji}</div>
          <h1 className="mt-3 text-3xl">For your {feeling?.label.toLowerCase()}</h1>
        </div>
        <div className="text-right">
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Reading</p>
          <p className="font-serif text-2xl">{usage + 1}<span className="text-sm text-muted-foreground">/{isPremium ? variants.length : 1}</span></p>
        </div>
      </div>

      <div key={index} className="fade-up glass-card mt-6 p-6" style={{ animationDelay: "60ms" }}>
        <div className="inline-flex items-center gap-1.5 rounded-full bg-divine-gradient px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
          <BookOpen className="h-3 w-3" /> Scripture
        </div>
        <p className="mt-4 font-serif text-xl leading-snug">"{r.verse}"</p>
        <p className="mt-3 text-sm text-primary">{r.reference}</p>
        <div className="mt-4 flex gap-2">
          <IconBtn icon={Bookmark} onClick={onSave} active={saved} label={saved ? "Saved" : "Save"} />
          <IconBtn icon={Share2} onClick={onShare} label="Share" />
          <AudioButton text={`${r.verse} — ${r.reference}`} reference={r.reference} />
        </div>
      </div>

      <div key={`p-${index}`} className="fade-up glass-card mt-4 p-6" style={{ animationDelay: "120ms" }}>
        <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary">
          <Sparkles className="h-3 w-3" /> A prayer for you
        </div>
        <p className="mt-4 font-serif text-lg leading-relaxed">{r.prayer}</p>
        <div className="mt-4">
          <AudioButton text={r.prayer} reference="A prayer for you" label="Listen to prayer" />
        </div>
      </div>

      <div key={`e-${index}`} className="fade-up glass-card mt-4 p-6" style={{ animationDelay: "180ms" }}>
        <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary">
          <Heart className="h-3 w-3" /> Encouragement
        </div>
        <p className="mt-4 text-base leading-relaxed">{r.encouragement}</p>
        <div className="mt-4 rounded-2xl border border-border bg-background/30 p-3 text-xs italic text-muted-foreground">
          Reflection · {r.reflection}
        </div>
      </div>

      {/* Reload */}
      <button
        onClick={onReload}
        className="fade-up mt-5 flex w-full items-center justify-center gap-2 rounded-2xl border border-primary/40 bg-primary/5 py-4 text-sm font-semibold transition active:scale-[0.99]"
      >
        {isPremium ? (
          <><RefreshCw className="h-4 w-4 text-primary" /> Generate another · {remaining} left</>
        ) : (
          <><Lock className="h-4 w-4 text-primary" /> <Crown className="h-3.5 w-3.5 text-primary" /> Unlock 10 More Reloads a Day</>
        )}
      </button>

      <Link to="/coach" className="fade-up mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-divine-gradient py-4 font-semibold text-primary-foreground divine-glow">
        <MessageCircle className="h-4 w-4" /> Talk to AI Coach
      </Link>

      <PaywallSheet open={paywall} onClose={() => setPaywall(false)} title="Unlock 10 reloads per mood" highlight="Fresh verses, prayers & reflections — every time you need one." />
    </div>
  );
}

function IconBtn({ icon: Icon, onClick, label, active }: { icon: typeof Bookmark; onClick?: () => void; label?: string; active?: boolean }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs transition active:scale-[0.95] ${active ? "border-primary bg-primary/15 text-primary" : "border-border bg-background/40 text-muted-foreground hover:text-foreground"}`}
    >
      <Icon className="h-4 w-4" /> {label}
    </button>
  );
}
