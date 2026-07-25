import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Send, Sparkles, MessageCircle, Crown, Lock } from "lucide-react";
import { coachIntro } from "@/lib/app-data";
import { useCoachLimit } from "@/lib/store";
import { PaywallSheet } from "@/components/app/PaywallSheet";

type Msg = { role: "user" | "coach"; text: string };

const STORAGE_KEY = "heavenmade:coach";

export const Route = createFileRoute("/_authenticated/coach")({
  ssr: false,
  component: CoachPage,
});

function CoachPage() {
  const [messages, setMessages] = useState<Msg[]>(() => {
    if (typeof window === "undefined") return coachIntro;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Msg[]) : coachIntro;
    } catch { return coachIntro; }
  });
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [paywall, setPaywall] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { remaining, limit, isPremium, consume, count } = useCoachLimit();

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  useEffect(() => { inputRef.current?.focus(); }, []);

  function send() {
    const text = input.trim();
    if (!text) return;
    if (!isPremium && remaining <= 0) {
      setPaywall(true);
      return;
    }
    consume();
    const userMsg: Msg = { role: "user", text };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      setMessages((m) => [...m, { role: "coach", text: mockReply(text, isPremium) }]);
      setTyping(false);
      inputRef.current?.focus();
    }, 1100);
  }

  return (
    <div className="mx-auto flex h-[100dvh] max-w-md flex-col px-5 pt-10">
      <header className="flex items-center gap-3 pb-3">
        <div className="divine-halo flex h-11 w-11 items-center justify-center rounded-2xl bg-divine-gradient">
          <MessageCircle className="h-5 w-5 text-primary-foreground" />
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="text-lg leading-none truncate">AI Christian Coach</h1>
          <p className="mt-1 text-xs text-muted-foreground flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" /> Bible-based · Always here
          </p>
        </div>
        {!isPremium && (
          <Link to="/premium" className="flex items-center gap-1 rounded-full border border-primary/40 bg-primary/10 px-2.5 py-1 text-[10px] font-semibold text-primary">
            <Crown className="h-3 w-3" /> {remaining}/{limit}
          </Link>
        )}
      </header>

      {!isPremium && remaining <= 1 && (
        <button
          onClick={() => setPaywall(true)}
          className="mb-2 flex items-center justify-between rounded-2xl border border-primary/30 bg-primary/5 px-3 py-2 text-xs"
        >
          <span className="flex items-center gap-1.5 text-primary"><Lock className="h-3 w-3" /> {remaining === 0 ? "Daily limit reached" : "Last free message today"}</span>
          <span className="text-primary font-semibold">Unlock unlimited →</span>
        </button>
      )}

      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto pb-32">
        {messages.map((m, i) => (
          <div key={i} className={`fade-up flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            {m.role === "coach" && (
              <div className="mr-2 mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-divine-gradient">
                <Sparkles className="h-3.5 w-3.5 text-primary-foreground" />
              </div>
            )}
            <div className={
              m.role === "user"
                ? "max-w-[78%] rounded-2xl rounded-br-md bg-divine-gradient px-4 py-2.5 text-sm text-primary-foreground whitespace-pre-wrap"
                : "max-w-[82%] rounded-2xl rounded-bl-md border border-border bg-card/60 px-4 py-3 text-[15px] leading-relaxed backdrop-blur whitespace-pre-wrap"
            }>
              {m.text}
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex justify-start">
            <div className="mr-2 mt-1 flex h-7 w-7 items-center justify-center rounded-full bg-divine-gradient">
              <Sparkles className="h-3.5 w-3.5 text-primary-foreground" />
            </div>
            <div className="rounded-2xl border border-border bg-card/60 px-4 py-3 backdrop-blur">
              <div className="flex gap-1">
                <Dot /><Dot delay={150} /><Dot delay={300} />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="fixed inset-x-0 bottom-24 px-5">
        <div className="mx-auto flex max-w-md items-end gap-2 glass-card p-2">
          <textarea
            ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
            placeholder={!isPremium && remaining <= 0 ? "Daily limit reached — unlock unlimited" : "Share what's on your heart..."} rows={1}
            className="flex-1 resize-none bg-transparent px-3 py-2 text-sm placeholder:text-muted-foreground/60 focus:outline-none max-h-32"
          />
          <button onClick={send} disabled={!input.trim()}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-divine-gradient text-primary-foreground transition disabled:opacity-40 active:scale-95">
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>

      <PaywallSheet open={paywall} onClose={() => setPaywall(false)} title="Unlimited AI Coach" highlight={`You've used ${count} of ${limit} free messages today.`} />
    </div>
  );
}

function Dot({ delay = 0 }: { delay?: number }) {
  return <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: `${delay}ms` }} />;
}

function mockReply(input: string, premium: boolean): string {
  const lower = input.toLowerCase();
  const extra = premium ? `\n\nWould you like me to walk through this in more depth, or pray with you right now?` : "";
  if (/anx|worry|stress|overwhelm/.test(lower))
    return `I hear the weight in your words. Philippians 4:6-7 invites you: "Do not be anxious about anything..."\n\nLet's name one specific worry. We'll bring it before God together, then I'll share a prayer crafted just for this moment.${extra}`;
  if (/lonely|alone|abandoned/.test(lower))
    return `You are not alone — even when it feels deafening. Psalm 139 reminds us God knows every step.\n\nTell me what kind of company you're missing today, and I'll guide you to verses that have held many through this same night.${extra}`;
  if (/purpose|lost|meaning/.test(lower))
    return `Jeremiah 29:11 — "I know the plans I have for you." Purpose isn't always loud; sometimes it whispers in the next small obedience.\n\nWhat's one thing stirring in you, even faintly?${extra}`;
  return `Thank you for trusting me with that. Scripture has something tender for this — let's slow down together.\n\nCan you tell me a bit more about what this feels like in your body and heart right now?${extra}`;
}
