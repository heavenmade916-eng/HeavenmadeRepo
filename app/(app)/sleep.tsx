import { useEffect, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { Moon, RefreshCw, Sparkles, Crown, Lock, Wand2 } from "lucide-react-native";
import { usePremium } from "@/lib/store";
import { readKV, writeKV } from "@/lib/kv";
import { colors, shadows } from "@/lib/theme";
import { DivineGradient } from "@/components/primitives/DivineGradient";
import { FadeUp } from "@/components/primitives/FadeUp";
import { GlassCard } from "@/components/primitives/GlassCard";
import { GlowOrb } from "@/components/primitives/GlowOrb";
import { AudioButton } from "@/components/app/AudioButton";
import { PaywallSheet } from "@/components/app/PaywallSheet";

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
  return Math.floor(Date.now() / 86400000);
}

export default function SleepPage() {
  const { isPremium } = usePremium();
  const today = dayIndex();

  const [verseIdx, setVerseIdx] = useState(0);
  const [refreshCount, setRefreshCount] = useState(0);
  const [versePaywall, setVersePaywall] = useState(false);

  useEffect(() => {
    let idx = today % SLEEP_VERSES.length;
    let rc = 0;
    const stored = readKV<{ day?: number; idx?: number; refreshCount?: number }>("hm:sleep-verse", {});
    if (stored.day === today && typeof stored.idx === "number") idx = stored.idx;
    if (stored.day === today) rc = stored.refreshCount ?? 0;
    setVerseIdx(idx);
    setRefreshCount(rc);
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
    writeKV("hm:sleep-verse", { day: today, idx: next, refreshCount: nc });
  };

  const verse = SLEEP_VERSES[verseIdx];

  const [prayer, setPrayer] = useState<string | null>(() => readKV<string | null>("hm:sleep-prayer-last", null));
  const [prayerCount, setPrayerCount] = useState(() => readKV<number>("hm:sleep-prayer-count", 0));
  const [generating, setGenerating] = useState(false);
  const [prayerPaywall, setPrayerPaywall] = useState(false);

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
      writeKV("hm:sleep-prayer-count", nc);
      writeKV("hm:sleep-prayer-last", next);
      setGenerating(false);
    }, 700);
  };

  const prayerRemaining = isPremium ? Infinity : Math.max(0, 3 - prayerCount);

  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 48, paddingBottom: 128 }}>
      <FadeUp delay={0}>
        <View className="flex-row items-center gap-3">
          <DivineGradient style={{ width: 44, height: 44, borderRadius: 16, alignItems: "center", justifyContent: "center" }}>
            <Moon size={20} color={colors.primaryForeground} />
          </DivineGradient>
          <View>
            <Text className="font-sans text-2xl text-foreground">Sleep with Scripture</Text>
            <Text className="mt-1 font-sans text-xs text-muted-foreground">Drift into rest, held by the Word.</Text>
          </View>
        </View>
      </FadeUp>

      <FadeUp delay={60}>
        <GlassCard style={{ marginTop: 24, padding: 24 }}>
          <GlowOrb size={160} opacity={0.2} style={{ position: "absolute", right: -40, bottom: -40 }} />
          <DivineGradient style={{ flexDirection: "row", alignItems: "center", gap: 6, alignSelf: "flex-start", borderRadius: 999, paddingHorizontal: 12, paddingVertical: 4 }}>
            <Sparkles size={12} color={colors.primaryForeground} />
            <Text className="font-sans text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">Daily Sleep Verse</Text>
          </DivineGradient>
          <Text className="mt-4 font-serif text-xl leading-snug text-foreground">"{verse.text}"</Text>
          <Text className="mt-2 font-sans text-xs text-primary">{verse.reference}</Text>
          <View className="mt-4 flex-row flex-wrap gap-2">
            <Pressable onPress={refreshVerse} className="flex-row items-center gap-1.5 rounded-full border border-border bg-background/40 px-3 py-2 active:scale-95">
              <RefreshCw size={14} color={colors.mutedForeground} />
              <Text className="font-sans text-xs text-muted-foreground">New verse</Text>
              {!isPremium && <Lock size={12} color={colors.primary} />}
            </Pressable>
            <AudioButton text={`${verse.text} — ${verse.reference}`} reference={verse.reference} />
          </View>
          <Text className="mt-3 font-sans text-[11px] text-muted-foreground">
            {isPremium ? "Unlimited refreshes — pick as many verses as you'd like." : "One verse a day. Unlock unlimited refreshes with HeavenMade+."}
          </Text>
        </GlassCard>
      </FadeUp>

      <FadeUp delay={120}>
        <GlassCard style={{ marginTop: 16, padding: 24 }}>
          <GlowOrb size={160} opacity={0.2} style={{ position: "absolute", left: -40, top: -40 }} />
          <View className="flex-row items-center gap-1.5 self-start rounded-full bg-primary/15 px-3 py-1">
            <Wand2 size={12} color={colors.primary} />
            <Text className="font-sans text-[10px] font-semibold uppercase tracking-wider text-primary">Daily Sleep Prayer</Text>
          </View>
          <Text className="mt-3 font-sans text-xs text-muted-foreground">
            {isPremium ? "Generate a fresh prayer any time you need one." : `${prayerRemaining} of 3 free prayers remaining.`}
          </Text>

          {prayer && <Text className="mt-4 font-serif text-base leading-relaxed text-foreground">{prayer}</Text>}

          <View className="mt-4 flex-row flex-wrap gap-2">
            <Pressable
              onPress={generatePrayer}
              disabled={generating}
              className="active:scale-95"
              style={{ opacity: generating ? 0.6 : 1 }}
            >
              <DivineGradient style={[{ flexDirection: "row", alignItems: "center", gap: 6, borderRadius: 999, paddingHorizontal: 16, paddingVertical: 8 }, shadows.divine]}>
                {generating ? (
                  <Text className="font-sans text-xs font-semibold text-primary-foreground">Crafting…</Text>
                ) : !isPremium && prayerCount >= 3 ? (
                  <>
                    <Lock size={14} color={colors.primaryForeground} />
                    <Text className="font-sans text-xs font-semibold text-primary-foreground">Unlock unlimited</Text>
                  </>
                ) : (
                  <>
                    <Wand2 size={14} color={colors.primaryForeground} />
                    <Text className="font-sans text-xs font-semibold text-primary-foreground">{prayer ? "New prayer" : "Generate prayer"}</Text>
                  </>
                )}
              </DivineGradient>
            </Pressable>
            {prayer && <AudioButton text={prayer} reference="Sleep prayer" label="Listen" />}
          </View>
        </GlassCard>
      </FadeUp>

      {!isPremium && (
        <FadeUp delay={0}>
          <Pressable onPress={() => setVersePaywall(true)} className="mt-5 flex-row items-center justify-center gap-2 rounded-2xl border border-primary/40 bg-primary/5 py-4 active:scale-[0.99]">
            <Crown size={16} color={colors.primary} />
            <Text className="font-sans text-sm font-semibold text-foreground">Unlock unlimited verses & prayers</Text>
          </Pressable>
        </FadeUp>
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
    </ScrollView>
  );
}
