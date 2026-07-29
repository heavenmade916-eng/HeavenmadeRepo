import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Link, router } from "expo-router";
import { ArrowLeft, Crown, Sparkles } from "lucide-react-native";
import { faithPlansFull, type FaithPlan } from "@/lib/content";
import { usePlanProgress, usePremium } from "@/lib/store";
import { planEngineRegistry } from "@/lib/plans/registry";
import { usePlanProgress as useEnginePlanProgress } from "@/lib/plans/hooks";
import { colors } from "@/lib/theme";
import { parseTailwindGradient } from "@/lib/gradient-colors";
import { DivineGradient } from "@/components/primitives/DivineGradient";
import { FadeUp } from "@/components/primitives/FadeUp";
import { GlowOrb } from "@/components/primitives/GlowOrb";

export default function PlansPage() {
  const { isPremium } = usePremium();

  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 40, paddingBottom: 128 }}>
      <Pressable onPress={() => router.push("/")} className="flex-row items-center gap-2 self-start">
        <ArrowLeft size={16} color={colors.mutedForeground} />
        <Text className="font-sans text-sm text-muted-foreground">Back</Text>
      </Pressable>

      <FadeUp delay={0}>
        <Text className="mt-6 font-sans text-xs uppercase tracking-[0.18em] text-muted-foreground">Premium Faith Plans</Text>
        <Text className="mt-1 font-serif text-3xl text-foreground">Walk a journey</Text>
        <Text className="mt-2 font-sans text-sm text-muted-foreground">Pick a season. Receive daily verse, devotion, prayer, and one small challenge.</Text>
      </FadeUp>

      {!isPremium && (
        <FadeUp delay={40}>
          <Link href="/premium" asChild>
            <Pressable className="mt-5 flex-row items-center justify-between overflow-hidden rounded-2xl border border-primary/40 p-4 active:scale-[0.99]">
              <LinearGradient
                colors={["rgba(251,192,68,0.15)", "rgba(251,192,68,0.05)", "rgba(251,192,68,0)"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={StyleSheet.absoluteFill}
              />
              <View className="flex-row items-center gap-3">
                <Crown size={20} color={colors.primary} />
                <View>
                  <Text className="font-sans text-sm font-semibold text-foreground">Unlock all plans</Text>
                  <Text className="font-sans text-xs text-muted-foreground">Free 7-day trial · Cancel anytime</Text>
                </View>
              </View>
              <Sparkles size={16} color={colors.primary} />
            </Pressable>
          </Link>
        </FadeUp>
      )}

      <FadeUp delay={60}>
        <View className="mt-6 gap-3">
          {faithPlansFull.map((p) => (
            <PlanCard key={p.id} plan={p} />
          ))}
        </View>
      </FadeUp>
    </ScrollView>
  );
}

function PlanCard({ plan: p }: { plan: FaithPlan }) {
  const isEnginePlan = !!planEngineRegistry[p.id];
  const { progress: legacyProgress } = usePlanProgress();
  const { data: engineProgress } = useEnginePlanProgress(p.id);

  let currentDay: number | undefined;
  let pct: number;
  if (isEnginePlan) {
    currentDay = engineProgress?.current_day;
    const done = engineProgress ? Math.max(0, (engineProgress.current_day ?? 1) - 1) : 0;
    pct = Math.round((done / p.days) * 100);
  } else {
    const prog = legacyProgress[p.id];
    currentDay = prog?.day;
    const done = prog?.completedDays.length ?? 0;
    pct = Math.round((done / p.days) * 100);
  }
  const started = currentDay !== undefined;
  const gradient = parseTailwindGradient(p.color);

  return (
    <Link href={{ pathname: "/plans/[planId]", params: { planId: p.id } }} asChild>
      <Pressable className="overflow-hidden rounded-3xl border border-border active:scale-[0.99]">
        <LinearGradient colors={gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
        <GlowOrb size={128} opacity={0.2} style={{ position: "absolute", right: -40, top: -40 }} />
        <View className="p-5">
          <View className="flex-row items-start justify-between">
            <View className="flex-1 flex-row items-center gap-3">
              <View className="h-12 w-12 items-center justify-center rounded-2xl bg-background/40">
                <Text className="text-2xl">{p.emoji}</Text>
              </View>
              <View className="flex-1">
                <Text className="font-serif text-lg leading-tight text-foreground">{p.title}</Text>
                <Text className="font-sans text-[11px] text-muted-foreground">{p.description}</Text>
              </View>
            </View>
            {p.premium && (
              <DivineGradient style={{ borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2 }}>
                <Text className="font-sans text-[9px] font-bold uppercase tracking-wider text-primary-foreground">Plus</Text>
              </DivineGradient>
            )}
          </View>

          <View className="mt-4 flex-row items-center justify-between">
            <Text className="font-sans text-[11px] uppercase tracking-wider text-muted-foreground">
              {started ? `Day ${Math.min(currentDay!, p.days)} of ${p.days}` : `${p.days} days`}
            </Text>
            <Text className="font-sans text-[11px] text-primary">{started ? `${pct}% complete` : "Start journey →"}</Text>
          </View>
          <View className="mt-2 h-1 overflow-hidden rounded-full bg-background/40">
            <DivineGradient style={{ width: `${pct}%`, height: "100%" }} />
          </View>
        </View>
      </Pressable>
    </Link>
  );
}
