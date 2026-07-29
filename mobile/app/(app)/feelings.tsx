import { useEffect, useState } from "react";
import { Pressable, ScrollView, Share, StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Link, router, useLocalSearchParams } from "expo-router";
import * as Clipboard from "expo-clipboard";
import { ArrowLeft, Sparkles, BookOpen, Heart, Bookmark, Share2, RefreshCw, Lock, MessageCircle, Crown, type LucideIcon } from "lucide-react-native";
import { feelings } from "@/lib/app-data";
import { moodVariants } from "@/lib/content";
import { useMoodReload, usePremium, useSavedVerses, useStats } from "@/lib/store";
import { toast } from "@/lib/toast";
import { colors, shadows } from "@/lib/theme";
import { parseTailwindGradient } from "@/lib/gradient-colors";
import { AudioButton } from "@/components/app/AudioButton";
import { PaywallSheet } from "@/components/app/PaywallSheet";
import { DivineGradient } from "@/components/primitives/DivineGradient";
import { FadeUp } from "@/components/primitives/FadeUp";
import { GlassCard } from "@/components/primitives/GlassCard";

export default function FeelingsPage() {
  const { mood: initial, emergency } = useLocalSearchParams<{ mood?: string; emergency?: string }>();
  const [selected, setSelected] = useState<string | null>(initial ?? (emergency ? "anxiety" : null));

  useEffect(() => {
    if (initial && initial !== selected) setSelected(initial);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initial]);

  if (selected)
    return (
      <Result
        mood={selected}
        onBack={() => {
          setSelected(null);
          router.setParams({ mood: undefined, emergency: undefined });
        }}
      />
    );

  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 48, paddingBottom: 128 }}>
      <FadeUp delay={0}>
        <Text className="font-sans text-xs uppercase tracking-[0.18em] text-muted-foreground">Be still</Text>
        <Text className="mt-1 font-serif text-3xl text-foreground">How are you feeling today?</Text>
        <Text className="mt-2 font-sans text-sm text-muted-foreground">Choose what's true. Receive a verse, a prayer, a word of life.</Text>
      </FadeUp>

      <FadeUp delay={60}>
        <View className="mt-8 flex-row flex-wrap gap-3">
          {feelings.map((f) => {
            const gradient = parseTailwindGradient(f.color);
            return (
              <Pressable key={f.id} onPress={() => setSelected(f.id)} style={{ width: "47%", height: 128 }} className="overflow-hidden rounded-3xl border border-border active:scale-[0.97]">
                <LinearGradient colors={gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
                <View className="flex-1 items-center justify-center gap-2">
                  <Text className="text-3xl">{f.emoji}</Text>
                  <Text className="font-sans text-sm font-medium text-foreground">{f.label}</Text>
                </View>
              </Pressable>
            );
          })}
        </View>
      </FadeUp>
    </ScrollView>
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
  const remaining = Math.max(0, limit - usage - 1);

  useEffect(() => {
    bump("prayersCompleted");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mood]);

  function onReload() {
    if (!isPremium) {
      setPaywall(true);
      return;
    }
    if (usage + 1 >= limit) {
      toast.info("You've seen all variations today. Come back tomorrow.");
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
    try {
      await Share.share({ message: text });
    } catch {
      await Clipboard.setStringAsync(text);
      toast.success("Copied to clipboard");
    }
  }

  const saved = isSaved(r.reference, r.verse);

  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 40, paddingBottom: 128 }}>
      <Pressable onPress={onBack} className="flex-row items-center gap-2 self-start">
        <ArrowLeft size={16} color={colors.mutedForeground} />
        <Text className="font-sans text-sm text-muted-foreground">Back</Text>
      </Pressable>

      <FadeUp delay={0}>
        <View className="mt-6 flex-row items-end justify-between">
          <View>
            <Text className="text-5xl">{feeling?.emoji}</Text>
            <Text className="mt-3 font-serif text-3xl text-foreground">For your {feeling?.label.toLowerCase()}</Text>
          </View>
          <View className="items-end">
            <Text className="font-sans text-[10px] uppercase tracking-wider text-muted-foreground">Reading</Text>
            <Text className="font-serif text-2xl text-foreground">
              {usage + 1}
              <Text className="font-sans text-sm text-muted-foreground">/{isPremium ? variants.length : 1}</Text>
            </Text>
          </View>
        </View>
      </FadeUp>

      <FadeUp delay={60}>
        <GlassCard style={{ marginTop: 24, padding: 24 }}>
          <DivineGradient style={{ flexDirection: "row", alignItems: "center", gap: 6, alignSelf: "flex-start", borderRadius: 999, paddingHorizontal: 12, paddingVertical: 4 }}>
            <BookOpen size={12} color={colors.primaryForeground} />
            <Text className="font-sans text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">Scripture</Text>
          </DivineGradient>
          <Text className="mt-4 font-serif text-xl leading-snug text-foreground">"{r.verse}"</Text>
          <Text className="mt-3 font-sans text-sm text-primary">{r.reference}</Text>
          <View className="mt-4 flex-row flex-wrap gap-2">
            <IconBtn icon={Bookmark} onPress={onSave} active={saved} label={saved ? "Saved" : "Save"} />
            <IconBtn icon={Share2} onPress={onShare} label="Share" />
            <AudioButton text={`${r.verse} — ${r.reference}`} reference={r.reference} />
          </View>
        </GlassCard>
      </FadeUp>

      <FadeUp delay={120}>
        <GlassCard style={{ marginTop: 16, padding: 24 }}>
          <View className="flex-row items-center gap-1.5 self-start rounded-full bg-primary/15 px-3 py-1">
            <Sparkles size={12} color={colors.primary} />
            <Text className="font-sans text-[10px] font-semibold uppercase tracking-wider text-primary">A prayer for you</Text>
          </View>
          <Text className="mt-4 font-serif text-lg leading-relaxed text-foreground">{r.prayer}</Text>
          <View className="mt-4">
            <AudioButton text={r.prayer} reference="A prayer for you" label="Listen to prayer" />
          </View>
        </GlassCard>
      </FadeUp>

      <FadeUp delay={180}>
        <GlassCard style={{ marginTop: 16, padding: 24 }}>
          <View className="flex-row items-center gap-1.5 self-start rounded-full bg-primary/15 px-3 py-1">
            <Heart size={12} color={colors.primary} />
            <Text className="font-sans text-[10px] font-semibold uppercase tracking-wider text-primary">Encouragement</Text>
          </View>
          <Text className="mt-4 font-sans text-base leading-relaxed text-foreground">{r.encouragement}</Text>
          <View className="mt-4 rounded-2xl border border-border bg-background/30 p-3">
            <Text className="font-sans text-xs italic text-muted-foreground">Reflection · {r.reflection}</Text>
          </View>
        </GlassCard>
      </FadeUp>

      <FadeUp delay={0}>
        <Pressable onPress={onReload} className="mt-5 flex-row items-center justify-center gap-2 rounded-2xl border border-primary/40 bg-primary/5 py-4 active:scale-[0.99]">
          {isPremium ? (
            <>
              <RefreshCw size={16} color={colors.primary} />
              <Text className="font-sans text-sm font-semibold text-foreground">Generate another · {remaining} left</Text>
            </>
          ) : (
            <>
              <Lock size={16} color={colors.primary} />
              <Crown size={14} color={colors.primary} />
              <Text className="font-sans text-sm font-semibold text-foreground">Unlock 10 More Reloads a Day</Text>
            </>
          )}
        </Pressable>
      </FadeUp>

      <Link href="/coach" asChild>
        <Pressable className="mt-3 active:scale-[0.99]">
          <DivineGradient style={[{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, borderRadius: 16, paddingVertical: 16 }, shadows.divine]}>
            <MessageCircle size={16} color={colors.primaryForeground} />
            <Text className="font-sans font-semibold text-primary-foreground">Talk to AI Coach</Text>
          </DivineGradient>
        </Pressable>
      </Link>

      <PaywallSheet
        open={paywall}
        onClose={() => setPaywall(false)}
        title="Unlock 10 reloads per mood"
        highlight="Fresh verses, prayers & reflections — every time you need one."
      />
    </ScrollView>
  );
}

function IconBtn({ icon: Icon, onPress, label, active }: { icon: LucideIcon; onPress?: () => void; label?: string; active?: boolean }) {
  return (
    <Pressable
      onPress={onPress}
      className={`flex-row items-center gap-1.5 rounded-full border px-3 py-2 active:scale-95 ${active ? "border-primary bg-primary/15" : "border-border bg-background/40"}`}
    >
      <Icon size={16} color={active ? colors.primary : colors.mutedForeground} />
      <Text className={`font-sans text-xs ${active ? "text-primary" : "text-muted-foreground"}`}>{label}</Text>
    </Pressable>
  );
}
