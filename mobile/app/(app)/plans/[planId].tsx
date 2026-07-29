import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { ArrowLeft, Check, Sparkles, BookOpen, Heart, Target, Crown, type LucideIcon } from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";
import { faithPlansFull, type FaithPlan } from "@/lib/content";
import { usePlanProgress, usePremium, useStats } from "@/lib/store";
import { colors, shadows } from "@/lib/theme";
import { parseTailwindGradient } from "@/lib/gradient-colors";
import { planEngineRegistry } from "@/lib/plans/registry";
import { PlanEngine } from "@/lib/plans/PlanEngine";
import { PaywallSheet } from "@/components/app/PaywallSheet";
import { FadeUp } from "@/components/primitives/FadeUp";
import { GlassCard } from "@/components/primitives/GlassCard";
import { DivineGradient } from "@/components/primitives/DivineGradient";
import { GlowOrb } from "@/components/primitives/GlowOrb";

export default function PlanDetail() {
  const { planId } = useLocalSearchParams<{ planId: string }>();
  const enginePlan = planEngineRegistry[planId];
  if (enginePlan) return <PlanEngine plan={enginePlan} />;

  const plan = faithPlansFull.find((p) => p.id === planId);
  if (!plan) {
    return (
      <View className="flex-1 items-center justify-center bg-background px-6">
        <Text className="font-sans text-sm text-muted-foreground">Plan not found.</Text>
      </View>
    );
  }
  return <LegacyPlanDetail plan={plan} />;
}

function LegacyPlanDetail({ plan }: { plan: FaithPlan }) {
  const { isPremium } = usePremium();
  const { progress, start, completeDay } = usePlanProgress();
  const { bump } = useStats();
  const [paywall, setPaywall] = useState(false);
  const prog = progress[plan.id];
  const currentDay = prog?.day ?? 1;
  const [activeDay, setActiveDay] = useState(currentDay);
  const day = plan.daily.find((d) => d.day === activeDay) ?? plan.daily[0];
  const isDone = prog?.completedDays.includes(activeDay) ?? false;
  const gradient = parseTailwindGradient(plan.color);

  if (plan.premium && !isPremium) {
    return (
      <ScrollView className="flex-1 bg-background" contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 40, paddingBottom: 128 }}>
        <Pressable onPress={() => router.push("/plans")} className="flex-row items-center gap-2 self-start">
          <ArrowLeft size={16} color={colors.mutedForeground} />
          <Text className="font-sans text-sm text-muted-foreground">Back</Text>
        </Pressable>
        <FadeUp delay={0}>
          <View className="relative mt-6 overflow-hidden rounded-3xl border border-primary/30 p-7">
            <LinearGradient colors={gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
            <GlowOrb size={160} opacity={0.25} style={{ position: "absolute", right: -48, top: -48 }} />
            <View className="relative">
              <Text className="text-4xl">{plan.emoji}</Text>
              <Text className="mt-3 font-serif text-3xl leading-tight text-foreground">{plan.title}</Text>
              <Text className="mt-2 font-sans text-sm text-muted-foreground">{plan.description}</Text>
              <Text className="mt-1 font-sans text-xs text-primary">{plan.days} days · Premium</Text>
            </View>
          </View>
        </FadeUp>
        <Pressable onPress={() => setPaywall(true)} className="mt-5 active:scale-[0.99]">
          <DivineGradient style={[{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, borderRadius: 16, paddingVertical: 16 }, shadows.divine]}>
            <Crown size={16} color={colors.primaryForeground} />
            <Text className="font-sans font-semibold text-primary-foreground">Unlock this plan</Text>
          </DivineGradient>
        </Pressable>
        <PaywallSheet open={paywall} onClose={() => setPaywall(false)} title={`Unlock ${plan.title}`} highlight="All plans included with HeavenMade+" />
      </ScrollView>
    );
  }

  function complete() {
    completeDay(plan.id, activeDay);
    bump("devotionalsRead");
    bump("prayersCompleted");
    if (activeDay < plan.days) setActiveDay(activeDay + 1);
  }

  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 40, paddingBottom: 128 }}>
      <Pressable onPress={() => router.push("/plans")} className="flex-row items-center gap-2 self-start">
        <ArrowLeft size={16} color={colors.mutedForeground} />
        <Text className="font-sans text-sm text-muted-foreground">Back</Text>
      </Pressable>

      <FadeUp delay={0}>
        <View className="relative mt-6 overflow-hidden rounded-3xl border border-border p-6">
          <LinearGradient colors={gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
          <GlowOrb size={160} opacity={0.25} style={{ position: "absolute", right: -40, top: -40 }} />
          <View className="relative flex-row items-center gap-3">
            <Text className="text-3xl">{plan.emoji}</Text>
            <View className="flex-1">
              <Text className="font-serif text-2xl leading-tight text-foreground">{plan.title}</Text>
              <Text className="font-sans text-[11px] text-muted-foreground">{plan.description}</Text>
            </View>
          </View>
        </View>
      </FadeUp>

      {!prog && (
        <Pressable onPress={() => start(plan.id)} className="mt-4 active:scale-[0.99]">
          <DivineGradient style={[{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, borderRadius: 16, paddingVertical: 12 }, shadows.divine]}>
            <Sparkles size={16} color={colors.primaryForeground} />
            <Text className="font-sans text-sm font-semibold text-primary-foreground">Start day 1</Text>
          </DivineGradient>
        </Pressable>
      )}

      <FadeUp delay={60}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingVertical: 8 }} className="mt-5">
          {plan.daily.map((d) => {
            const completed = prog?.completedDays.includes(d.day) ?? false;
            const active = d.day === activeDay;
            return (
              <View key={d.day} style={[{ borderRadius: 16 }, active ? shadows.divine : undefined]}>
                <Pressable
                  onPress={() => setActiveDay(d.day)}
                  style={{ width: 48, height: 48, overflow: "hidden" }}
                  className={`items-center justify-center rounded-2xl border ${
                    active ? "border-primary" : completed ? "border-primary/40 bg-primary/10" : "border-border bg-background/40"
                  }`}
                >
                  {active && <DivineGradient style={StyleSheet.absoluteFill} />}
                  <Text className={`font-sans text-[9px] uppercase tracking-wider ${active ? "text-primary-foreground" : "text-muted-foreground"}`} style={{ opacity: 0.7 }}>
                    Day
                  </Text>
                  <Text className={`font-sans text-xs font-semibold ${active ? "text-primary-foreground" : completed ? "text-primary" : "text-muted-foreground"}`}>{d.day}</Text>
                </Pressable>
              </View>
            );
          })}
        </ScrollView>
      </FadeUp>

      <FadeUp delay={0}>
        <View className="mt-3 items-center">
          <Text className="font-sans text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Today's theme</Text>
          <Text className="mt-1 font-serif text-2xl text-foreground">{day.theme}</Text>
        </View>
      </FadeUp>

      <Section icon={BookOpen} title="Scripture" delay={60}>
        <Text className="font-serif text-lg leading-snug text-foreground">"{day.verse}"</Text>
        <Text className="mt-2 font-sans text-sm text-primary">{day.reference}</Text>
      </Section>

      <Section icon={Sparkles} title="Devotion" delay={120}>
        <Text className="font-sans text-sm leading-relaxed text-foreground">{day.devotion}</Text>
      </Section>

      <Section icon={Heart} title="Prayer" delay={180}>
        <Text className="font-serif text-base leading-relaxed text-foreground">{day.prayer}</Text>
      </Section>

      <Section icon={Target} title="Challenge" delay={240}>
        <Text className="font-sans text-sm leading-relaxed text-foreground">{day.challenge}</Text>
      </Section>

      <Pressable onPress={complete} disabled={isDone} className="mt-6 active:scale-[0.99]">
        {isDone ? (
          <View className="flex-row items-center justify-center gap-2 rounded-2xl border border-primary/40 bg-primary/10 py-4">
            <Check size={16} color={colors.primary} />
            <Text className="font-sans text-sm font-semibold text-primary">Day complete</Text>
          </View>
        ) : (
          <DivineGradient style={[{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, borderRadius: 16, paddingVertical: 16 }, shadows.divine]}>
            <Check size={16} color={colors.primaryForeground} />
            <Text className="font-sans text-sm font-semibold text-primary-foreground">Mark day complete</Text>
          </DivineGradient>
        )}
      </Pressable>
    </ScrollView>
  );
}

function Section({ icon: Icon, title, children, delay }: { icon: LucideIcon; title: string; children: React.ReactNode; delay: number }) {
  return (
    <FadeUp delay={delay}>
      <GlassCard style={{ marginTop: 16, padding: 20 }}>
        <View className="flex-row items-center gap-1.5 self-start rounded-full bg-primary/15 px-2.5 py-1">
          <Icon size={12} color={colors.primary} />
          <Text className="font-sans text-[10px] font-semibold uppercase tracking-wider text-primary">{title}</Text>
        </View>
        <View className="mt-3">{children}</View>
      </GlassCard>
    </FadeUp>
  );
}
