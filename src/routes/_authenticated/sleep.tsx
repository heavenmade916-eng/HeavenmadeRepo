import { createFileRoute } from "@tanstack/react-router";
import { Moon, RefreshCw, Sparkles, Crown, Lock, Wand2 } from "lucide-react";
import { useEffect, useState } from "react";
import { usePremium } from "@/lib/store";
import { PaywallSheet } from "@/components/app/PaywallSheet";
import { AudioButton } from "@/components/app/AudioButton";

export const Route = createFileRoute("/_authenticated/sleep")({
  ssr: false,
  component: SleepPage,
});

const SLEEP_VERSES = [
  { text: "In peace I will lie down and sleep, for you alone, Lord, make me dwell in safety.", reference: "Psalm 4:8" },
  { text: "He gives to his beloved sleep.", reference: "Psalm 127:2" },
  { text: "When you lie down, you will not be afraid; when you lie down, your sleep will be sweet.", reference: "Proverbs 3:24" },
  { text: "Come to me, all you who are weary and burdened, and I will give you rest.", reference: "Matthew 11:28" },
  { text: "I lay down and slept; I woke again, for the Lord sustained me.", reference: "Psalm 3:5" },
  { text: "My presence will go with you, and I will give you rest.", reference: "Exodus 33:14" },
  { text: "Cast all your anxiety on him because he cares for you.", reference: "1 Peter 5:7" },
  { text: "Return to your rest, my soul, for the Lord has been good to you.", reference: "Psalm 116:7" },
  { text: "Be still, and know that I am God.", reference: "Psalm 46:10" },
  { text: "Peace I leave with you; my peace I give to you.", reference: "John 14:27" },
  { text: "The Lord bless you and keep you; the Lord make his face shine on you and be gracious to you.", reference: "Numbers 6:24-25" },
  { text: "You will keep in perfect peace those whose minds are steadfast, because they trust in you.", reference: "Isaiah 26:3" },
];

const SLEEP_PRAYERS = [
  "Father, as the day folds quietly behind me, I release every burden into Your hands. The conversations I cannot replay. The worries I cannot solve. The tomorrow I cannot control. You are awake while I sleep. You are working while I rest. Tonight I let go, and trust Your gentle keeping. Amen.",
  "Lord Jesus, quiet my mind. Soften my body. Where fear whispers, let Your peace speak louder. Where regret loops, let Your mercy have the final word. Cover me with Your presence, and let me wake steadied by Your love. Amen.",
  "Holy Spirit, breathe over me as I close my eyes. Loosen the grip of every anxious thought. Remind my heart that I am fully known, fully loved, fully held. Guard my sleep. Guard my home. Guard the ones I love. In Jesus' name, amen.",
  "Father, thank You for this day — the parts I chose well and the parts I didn't. Nothing is wasted with You. Take what remains and shape it while I sleep. Meet me in the morning with fresh mercy. Amen.",
  "Prince of Peace, still every restless corner of me tonight. Where my chest is tight, loosen it. Where my thoughts race, slow them. Sing over me, like You promised. Let me sleep the sleep of the beloved. Amen.",
  "Lord, I lay down what I've been carrying alone. My worries about people I love. My fears about what might be. My weariness of trying. You are Shepherd, and You are here. Lead me beside quiet waters tonight. Amen.",
];

function dayIndex() {
  const d = new Date();
  return Math.floor(d.getTime() / 86400000);
}

function SleepPage() {
  const { isPremium } = usePremium();

  // ===== Daily Sleep Verse =====
  const today = dayIndex();
  const [verseIdx, setVerseIdx] = useState(0);
  const [refreshCount, setRefreshCount] = useState(0);
  const [versePaywall, setVersePaywall] = useState(false);

  useEffect(() => {
    // Free users: one verse per day (deterministic from day index).
    setVerseIdx(today % SLEEP_VERSES.length);
    try {
      const stored = JSON.parse(localStorage.getItem("hm:sleep-verse") ?? "{}");
      if (stored.day === today && typeof stored.idx === "number") setVerseIdx(stored.idx);
      if (stored.day === today) setRefreshCount(stored.refreshCount ?? 0);
    } catch {}
  }, [today]);

  const refreshVerse = () => {
    if (!isPremium) {
      setVersePaywall(true);
      return;
    }
    const next = (verseIdx + 1) % SLEEP_VERSES.length;
    setVerseIdx(next);
    const nc = refreshCount + 1;
    setRefreshCount(nc);
    try {
      localStorage.setItem("hm:sleep-verse", JSON.stringify({ day: today, idx: next, refreshCount: nc }));
    } catch {}
  };

  const verse = SLEEP_VERSES[verseIdx];

  // ===== Daily Sleep Prayer =====
  const [prayer, setPrayer] = useState<string | null>(null);
  const [prayerCount, setPrayerCount] = useState(0);
  const [generating, setGenerating] = useState(false);
  const [prayerPaywall, setPrayerPaywall] = useState(false);

  useEffect(() => {
    try {
      setPrayerCount(Number(localStorage.getItem("hm:sleep-prayer-count") ?? "0"));
      const last = localStorage.getItem("hm:sleep-prayer-last");
      if (last) setPrayer(last);
    } catch {}
  }, []);

  const generatePrayer = () => {
    if (!isPremium && prayerCount >= 3) {
      setPrayerPaywall(true);
      return;
    }
    setGenerating(true);
    setTimeout(() => {
      const next = SLEEP_PRAYERS[Math.floor(Math.random() * SLEEP_PRAYERS.length)];
      setPrayer(next);
      const nc = prayerCount + 1;
      setPrayerCount(nc);
      try {
        localStorage.setItem("hm:sleep-prayer-count", String(nc));
        localStorage.setItem("hm:sleep-prayer-last", next);
      } catch {}
      setGenerating(false);
    }, 700);
  };

  const prayerRemaining = isPremium ? Infinity : Math.max(0, 3 - prayerCount);

  return (
    <div className="mx-auto max-w-md px-5 pt-12 pb-32">
      <div className="fade-up flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-divine-gradient">
          <Moon className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-2xl leading-none">Sleep with Scripture</h1>
          <p className="mt-1 text-xs text-muted-foreground">Drift into rest, held by the Word.</p>
        </div>
      </div>

      {/* Daily Sleep Verse */}
      <div className="fade-up glass-card mt-6 relative overflow-hidden p-6" style={{ animationDelay: "60ms" }}>
        <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-divine-gradient opacity-20 blur-3xl" />
        <div className="relative">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-divine-gradient px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
            <Sparkles className="h-3 w-3" /> Daily Sleep Verse
          </div>
          <p className="mt-4 font-serif text-xl leading-snug">"{verse.text}"</p>
          <p className="mt-2 text-xs text-primary">{verse.reference}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              onClick={refreshVerse}
              className="flex items-center gap-1.5 rounded-full border border-border bg-background/40 px-3 py-2 text-xs text-muted-foreground hover:text-foreground transition active:scale-95"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              {isPremium ? "New verse" : "New verse"}
              {!isPremium && <Lock className="h-3 w-3 text-primary" />}
            </button>
            <AudioButton text={`${verse.text} — ${verse.reference}`} reference={verse.reference} />
          </div>
          <p className="mt-3 text-[11px] text-muted-foreground">
            {isPremium
              ? "Unlimited refreshes — pick as many verses as you'd like."
              : "One verse a day. Unlock unlimited refreshes with HeavenMade+."}
          </p>
        </div>
      </div>

      {/* Daily Sleep Prayer */}
      <div className="fade-up glass-card mt-4 relative overflow-hidden p-6" style={{ animationDelay: "120ms" }}>
        <div className="absolute -top-10 -left-10 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary">
            <Wand2 className="h-3 w-3" /> Daily Sleep Prayer
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            {isPremium
              ? "Generate a fresh prayer any time you need one."
              : `${prayerRemaining} of 3 free prayers remaining.`}
          </p>

          {prayer && (
            <p className="mt-4 whitespace-pre-line font-serif text-base leading-relaxed">{prayer}</p>
          )}

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              onClick={generatePrayer}
              disabled={generating}
              className="flex items-center gap-1.5 rounded-full bg-divine-gradient px-4 py-2 text-xs font-semibold text-primary-foreground divine-glow disabled:opacity-60"
            >
              {generating ? "Crafting…" : (
                <>
                  {!isPremium && prayerCount >= 3 ? <><Lock className="h-3.5 w-3.5" /> Unlock unlimited</> : <><Wand2 className="h-3.5 w-3.5" /> {prayer ? "New prayer" : "Generate prayer"}</>}
                </>
              )}
            </button>
            {prayer && (
              <AudioButton text={prayer} reference="Sleep prayer" label="Listen" />
            )}
          </div>
        </div>
      </div>

      {!isPremium && (
        <button
          onClick={() => setVersePaywall(true)}
          className="fade-up mt-5 flex w-full items-center justify-center gap-2 rounded-2xl border border-primary/40 bg-primary/5 py-4 text-sm font-semibold"
        >
          <Crown className="h-4 w-4 text-primary" /> Unlock unlimited verses & prayers
        </button>
      )}

      <PaywallSheet
        open={versePaywall}
        onClose={() => setVersePaywall(false)}
        title="Unlimited sleep verses"
        highlight="Free users receive one verse a day. Unlock unlimited refreshes with HeavenMade+."
      />
      <PaywallSheet
        open={prayerPaywall}
        onClose={() => setPrayerPaywall(false)}
        title="Unlimited sleep prayers"
        highlight="You've used your 3 free prayers. Unlock unlimited generated prayers with HeavenMade+."
      />
    </div>
  );
}
