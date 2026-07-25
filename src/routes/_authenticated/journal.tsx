import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, NotebookPen, Check, Trash2, Plus, Sparkles, Crown } from "lucide-react";
import { useJournal, usePremium } from "@/lib/store";
import { PaywallSheet } from "@/components/app/PaywallSheet";

export const Route = createFileRoute("/_authenticated/journal")({
  ssr: false,
  component: JournalPage,
});

function JournalPage() {
  const { entries, add, toggleAnswered, remove, total, answered } = useJournal();
  const { isPremium } = usePremium();
  const [text, setText] = useState("");
  const [paywall, setPaywall] = useState(false);
  const navigate = useNavigate();

  const FREE_LIMIT = 3;
  const lockedOut = !isPremium && total >= FREE_LIMIT;

  function submit() {
    const t = text.trim();
    if (!t) return;
    if (lockedOut) {
      setPaywall(true);
      return;
    }
    add(t);
    setText("");
  }

  return (
    <div className="mx-auto max-w-md px-5 pt-10 pb-32">
      <button onClick={() => navigate({ to: "/profile" })} className="flex items-center gap-2 text-sm text-muted-foreground">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <div className="fade-up mt-6 flex items-start gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-divine-gradient divine-glow">
          <NotebookPen className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-3xl leading-none">Prayer Journal</h1>
          <p className="mt-1 text-xs text-muted-foreground">Write it. Release it. Watch Him answer.</p>
        </div>
      </div>

      <div className="fade-up mt-6 grid grid-cols-3 gap-2" style={{ animationDelay: "60ms" }}>
        <Stat value={total.toString()} label="Total" />
        <Stat value={answered.toString()} label="Answered" />
        <Stat value={total ? `${Math.round((answered / total) * 100)}%` : "—"} label="Faithfulness" />
      </div>

      <div className="fade-up glass-card mt-6 p-4" style={{ animationDelay: "120ms" }}>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
          placeholder="What are you bringing to God today?"
          className="w-full resize-none bg-transparent text-sm placeholder:text-muted-foreground/60 focus:outline-none"
        />
        <div className="mt-2 flex items-center justify-between">
          <p className="text-[11px] text-muted-foreground">
            {isPremium ? "Unlimited journal entries" : `${Math.max(0, FREE_LIMIT - total)} free entries left`}
          </p>
          <button
            onClick={submit}
            disabled={!text.trim()}
            className="flex items-center gap-1.5 rounded-xl bg-divine-gradient px-4 py-2 text-xs font-semibold text-primary-foreground disabled:opacity-50"
          >
            <Plus className="h-3.5 w-3.5" /> Save prayer
          </button>
        </div>
      </div>

      {lockedOut && (
        <button
          onClick={() => setPaywall(true)}
          className="fade-up mt-4 flex w-full items-center justify-between rounded-2xl border border-primary/40 bg-primary/5 p-4"
        >
          <div className="flex items-center gap-3 text-left">
            <Crown className="h-5 w-5 text-primary" />
            <div>
              <p className="text-sm font-semibold">Unlock unlimited journaling</p>
              <p className="text-xs text-muted-foreground">Keep every prayer. Track every answer.</p>
            </div>
          </div>
          <Sparkles className="h-4 w-4 text-primary" />
        </button>
      )}

      <div className="mt-6 space-y-2">
        {entries.length === 0 && (
          <div className="glass-card p-8 text-center">
            <p className="font-serif text-base">Your first prayer is waiting.</p>
            <p className="mt-1 text-xs text-muted-foreground">Begin with whatever is on your heart.</p>
          </div>
        )}
        {entries.map((e) => (
          <div key={e.id} className={`glass-card p-4 transition ${e.answered ? "border-primary/40" : ""}`}>
            <div className="flex items-start justify-between gap-3">
              <p className={`text-sm leading-relaxed ${e.answered ? "text-muted-foreground line-through" : ""}`}>
                {e.text}
              </p>
              <button
                onClick={() => remove(e.id)}
                className="shrink-0 text-muted-foreground/60 hover:text-destructive"
                aria-label="Delete"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                {new Date(e.createdAt).toLocaleDateString()}
                {e.answered && e.answeredAt && ` · answered ${new Date(e.answeredAt).toLocaleDateString()}`}
              </p>
              <button
                onClick={() => toggleAnswered(e.id)}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium transition ${
                  e.answered ? "bg-divine-gradient text-primary-foreground" : "border border-border text-muted-foreground"
                }`}
              >
                <Check className="h-3 w-3" /> {e.answered ? "Answered" : "Mark answered"}
              </button>
            </div>
          </div>
        ))}
      </div>

      <PaywallSheet open={paywall} onClose={() => setPaywall(false)} title="Unlimited prayer journal" highlight="Keep every prayer. Track every answer." />
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="glass-card flex flex-col items-center py-3">
      <span className="font-serif text-2xl">{value}</span>
      <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</span>
    </div>
  );
}
