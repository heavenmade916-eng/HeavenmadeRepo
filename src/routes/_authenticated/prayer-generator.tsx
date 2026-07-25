import { createFileRoute } from "@tanstack/react-router";
import { Wand2, Sparkles, Send, Crown, Lock } from "lucide-react";
import { useEffect, useState } from "react";
import { usePremium } from "@/lib/store";
import { PaywallSheet } from "@/components/app/PaywallSheet";
import { AudioButton } from "@/components/app/AudioButton";

export const Route = createFileRoute("/_authenticated/prayer-generator")({
  ssr: false,
  component: PrayerGen,
});

type GeneratedPrayer = {
  body: string;
  verse: string;
  reference: string;
};

// Real, curated Scripture matched to common themes. The generator picks the best
// fit from the user's words, then weaves it into an emotional, personal prayer.
const VERSE_BANK: { keys: string[]; verse: string; reference: string }[] = [
  { keys: ["anxious", "anxiety", "worry", "worried", "panic", "nervous"], verse: "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus.", reference: "Philippians 4:6-7" },
  { keys: ["fear", "afraid", "scared", "terrified"], verse: "For God has not given us a spirit of fear, but of power and of love and of a sound mind.", reference: "2 Timothy 1:7" },
  { keys: ["job", "work", "career", "interview", "money", "finance", "bills", "provision"], verse: "And my God will meet all your needs according to the riches of his glory in Christ Jesus.", reference: "Philippians 4:19" },
  { keys: ["heal", "sick", "illness", "healing", "pain", "hurt", "sickness"], verse: "He heals the brokenhearted and binds up their wounds.", reference: "Psalm 147:3" },
  { keys: ["lonely", "alone", "loneliness", "isolated"], verse: "Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.", reference: "Joshua 1:9" },
  { keys: ["sad", "grief", "grieve", "loss", "mourn", "cry", "depressed", "depression"], verse: "The Lord is close to the brokenhearted and saves those who are crushed in spirit.", reference: "Psalm 34:18" },
  { keys: ["family", "child", "kids", "son", "daughter", "parent", "mom", "dad", "mother", "father"], verse: "As for me and my household, we will serve the Lord.", reference: "Joshua 24:15" },
  { keys: ["marriage", "husband", "wife", "spouse", "relationship", "love", "dating"], verse: "Love is patient, love is kind. It does not envy, it does not boast, it is not proud... It always protects, always trusts, always hopes, always perseveres.", reference: "1 Corinthians 13:4,7" },
  { keys: ["forgive", "forgiveness", "guilt", "shame", "sin", "regret"], verse: "If we confess our sins, he is faithful and just and will forgive us our sins and purify us from all unrighteousness.", reference: "1 John 1:9" },
  { keys: ["strength", "weak", "tired", "weary", "exhausted", "burnout"], verse: "Come to me, all you who are weary and burdened, and I will give you rest.", reference: "Matthew 11:28" },
  { keys: ["decision", "choose", "guidance", "direction", "confused", "lost"], verse: "Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.", reference: "Proverbs 3:5-6" },
  { keys: ["addiction", "temptation", "struggle", "habit"], verse: "No temptation has overtaken you except what is common to mankind. And God is faithful; he will not let you be tempted beyond what you can bear.", reference: "1 Corinthians 10:13" },
  { keys: ["hope", "future", "tomorrow", "waiting"], verse: "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.", reference: "Jeremiah 29:11" },
];

const DEFAULT_VERSE = {
  verse: "Cast all your anxiety on him because he cares for you.",
  reference: "1 Peter 5:7",
};

function pickVerse(input: string) {
  const t = input.toLowerCase();
  for (const v of VERSE_BANK) {
    if (v.keys.some((k) => t.includes(k))) return { verse: v.verse, reference: v.reference };
  }
  return DEFAULT_VERSE;
}

function craftPrayer(input: string, verse: { verse: string; reference: string }): GeneratedPrayer {
  const topic = input.trim().replace(/[.!?]+$/, "");
  const body = `Heavenly Father,

I come to You honestly tonight about ${topic}. You know every thought I haven't said out loud, every fear I've been carrying quietly, every hope I keep trying not to name. I bring it all here.

Your Word says, "${verse.verse}" (${verse.reference}). Let that promise land deeper than my worry. Where I have been striving, teach me to trust. Where I have felt alone, remind me that You are already here.

Meet me in the middle of this — not just at the end, when it's resolved, but right now, in the not-knowing. Steady my heart. Soften what has gone hard. Give me the courage to take the next small step and the peace to leave the rest with You.

I love You. I trust You. Thank You for hearing me.

In Jesus' name, amen.`;
  return { body, verse: verse.verse, reference: verse.reference };
}

const USAGE_KEY = "hm:prayer-gen-count";

function PrayerGen() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<GeneratedPrayer | null>(null);
  const [loading, setLoading] = useState(false);
  const [paywall, setPaywall] = useState(false);
  const { isPremium } = usePremium();
  const [count, setCount] = useState(0);

  useEffect(() => {
    try { setCount(Number(localStorage.getItem(USAGE_KEY) ?? "0")); } catch {}
  }, []);

  function generate() {
    if (!input.trim()) return;
    if (!isPremium && count >= 1) {
      setPaywall(true);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const v = pickVerse(input);
      setResult(craftPrayer(input, v));
      setLoading(false);
      const next = count + 1;
      setCount(next);
      try { localStorage.setItem(USAGE_KEY, String(next)); } catch {}
    }, 900);
  }

  const remaining = isPremium ? Infinity : Math.max(0, 1 - count);

  return (
    <div className="mx-auto max-w-md px-5 pt-12 pb-32">
      <div className="fade-up flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-divine-gradient">
          <Wand2 className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-2xl leading-none">Pray for me</h1>
          <p className="mt-1 text-xs text-muted-foreground">
            {isPremium ? "Unlimited prayers, woven with Scripture." : `${remaining} free prayer${remaining === 1 ? "" : "s"} remaining.`}
          </p>
        </div>
      </div>

      <div className="fade-up glass-card mt-6 p-4" style={{ animationDelay: "60ms" }}>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={4}
          placeholder="Describe what's happening — a job interview, a relationship, a fear..."
          className="w-full resize-none bg-transparent text-sm placeholder:text-muted-foreground/60 focus:outline-none"
        />
        <button
          onClick={generate}
          disabled={loading || !input.trim()}
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-divine-gradient py-3 text-sm font-semibold text-primary-foreground divine-glow disabled:opacity-60"
        >
          {loading ? "Crafting..." : (
            <>
              {!isPremium && count >= 1 ? <><Lock className="h-3.5 w-3.5" /> Unlock unlimited</> : <>Generate prayer <Send className="h-3.5 w-3.5" /></>}
            </>
          )}
        </button>
      </div>

      {result && (
        <div className="fade-up glass-card mt-4 p-6">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-divine-gradient px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
            <Sparkles className="h-3 w-3" /> Your prayer
          </div>
          <p className="mt-4 whitespace-pre-line font-serif text-lg leading-relaxed">{result.body}</p>
          <div className="mt-4 rounded-2xl border border-primary/30 bg-primary/5 p-3">
            <p className="text-[10px] uppercase tracking-wider text-primary">Scripture</p>
            <p className="mt-1 font-serif text-sm leading-snug">"{result.verse}"</p>
            <p className="mt-1 text-xs text-primary">{result.reference}</p>
          </div>
          <div className="mt-4">
            <AudioButton
              text={result.body}
              reference="Your prayer"
              label="Listen to prayer"
              paywallHighlight="Hear your prayer read aloud in a warm, natural voice. Unlock with HeavenMade+."
            />
          </div>
        </div>
      )}

      {!isPremium && (
        <button
          onClick={() => setPaywall(true)}
          className="fade-up mt-5 flex w-full items-center justify-center gap-2 rounded-2xl border border-primary/40 bg-primary/5 py-4 text-sm font-semibold"
        >
          <Crown className="h-4 w-4 text-primary" /> Unlock unlimited prayers
        </button>
      )}

      <PaywallSheet
        open={paywall}
        onClose={() => setPaywall(false)}
        title="Unlimited prayers await"
        highlight="You've used your free prayer. Unlock unlimited generated prayers with HeavenMade+."
      />
    </div>
  );
}
