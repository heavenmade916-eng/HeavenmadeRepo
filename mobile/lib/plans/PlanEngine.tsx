// Shared engine for every Faith Plan. One component, driven entirely by a
// FaithPlanDef + the user's Supabase-backed progress. See
// docs/FAITH_PLANS_BRIEF.md section 4 for the screen sequence this implements.
import { useEffect, useState, type ReactNode } from "react";
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import Slider from "@react-native-community/slider";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { ArrowLeft, BookOpen, Check, Crown, Heart, Sparkles, Target, type LucideIcon } from "lucide-react-native";
import { AudioButton } from "@/components/app/AudioButton";
import { CrisisResource } from "@/components/app/CrisisResource";
import { PaywallSheet } from "@/components/app/PaywallSheet";
import { DivineGradient } from "@/components/primitives/DivineGradient";
import { FadeUp } from "@/components/primitives/FadeUp";
import { GlassCard } from "@/components/primitives/GlassCard";
import { GlowOrb } from "@/components/primitives/GlowOrb";
import { usePremium } from "@/lib/store";
import { readKV, writeKV } from "@/lib/kv";
import { colors, shadows } from "@/lib/theme";
import { parseTailwindGradient } from "@/lib/gradient-colors";
import {
  canCompleteToday,
  usePlanProgress,
  usePlanResponses,
  useSaveCheckIn,
  useSaveDayResponse,
  useCompleteDay,
  useStartPlan,
} from "./hooks";
import type { FaithPlanDef } from "./types";

function milestoneSeenKey(planId: string, day: number) {
  return `hm:plan:${planId}:milestone-seen:${day}`;
}

function PlanHero({ plan, borderClassName, footer }: { plan: FaithPlanDef; borderClassName: string; footer: string }) {
  const gradient = parseTailwindGradient(plan.color);
  return (
    <View className={`relative mt-6 overflow-hidden rounded-3xl border ${borderClassName}`}>
      <LinearGradient colors={gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
      <GlowOrb size={160} opacity={0.25} style={{ position: "absolute", right: -48, top: -48 }} />
      <View className="relative p-7">
        <Text className="text-4xl">{plan.emoji}</Text>
        <Text className="mt-3 font-serif text-3xl leading-tight text-foreground">{plan.title}</Text>
        <Text className="mt-2 font-sans text-sm text-muted-foreground">{plan.tagline}</Text>
        <Text className="mt-1 font-sans text-xs text-primary">{footer}</Text>
      </View>
    </View>
  );
}

export function PlanEngine({ plan }: { plan: FaithPlanDef }) {
  const { isPremium } = usePremium();
  const [paywall, setPaywall] = useState(false);

  const { data: progress, isLoading: progressLoading } = usePlanProgress(plan.id);
  const { data: responses } = usePlanResponses(plan.id);
  const startPlan = useStartPlan(plan.id);

  if (!isPremium) {
    return (
      <ScrollView className="flex-1 bg-background" contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 40, paddingBottom: 128 }}>
        <Back />
        <FadeUp delay={0}>
          <PlanHero plan={plan} borderClassName="border-primary/30" footer={`${plan.duration} days · Premium`} />
        </FadeUp>
        <Pressable onPress={() => setPaywall(true)} className="active:scale-[0.99]">
          <DivineGradient style={[{ marginTop: 20, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, borderRadius: 16, paddingVertical: 16 }, shadows.divine]}>
            <Crown size={16} color={colors.primaryForeground} />
            <Text className="font-sans font-semibold text-primary-foreground">Unlock this plan</Text>
          </DivineGradient>
        </Pressable>
        <PaywallSheet open={paywall} onClose={() => setPaywall(false)} title={`Unlock ${plan.title}`} highlight="All plans included with HeavenMade+" />
      </ScrollView>
    );
  }

  if (progressLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator color={colors.mutedForeground} />
      </View>
    );
  }

  if (!progress) {
    return <Overview plan={plan} onStart={() => startPlan.mutate()} starting={startPlan.isPending} />;
  }

  if (progress.completed_at) {
    return <Completion plan={plan} responses={responses ?? []} />;
  }

  if (progress.check_in_start === null) {
    return <CheckIn plan={plan} stage="start" />;
  }

  const isFinalDay = progress.current_day === plan.duration;
  if (isFinalDay && progress.check_in_end === null && canCompleteToday(progress)) {
    return <CheckIn plan={plan} stage="end" />;
  }

  const justFinishedMilestoneDay = progress.current_day - 1;
  const isMilestone = plan.milestoneDays.includes(justFinishedMilestoneDay);
  const seenKey = milestoneSeenKey(plan.id, justFinishedMilestoneDay);
  const alreadySeen = readKV<boolean>(seenKey, false);
  if (isMilestone && !alreadySeen && justFinishedMilestoneDay >= 1) {
    return (
      <Milestone
        plan={plan}
        afterDay={justFinishedMilestoneDay}
        responses={responses ?? []}
        onContinue={() => writeKV(seenKey, true)}
      />
    );
  }

  const day = plan.days.find((d) => d.day === progress.current_day) ?? plan.days[0];
  const existingResponse = responses?.find((r) => r.day === day.day)?.response_text ?? "";

  return <DayScreen plan={plan} day={day} progress={progress} existingResponse={existingResponse} />;
}

function Back() {
  return (
    <Pressable onPress={() => router.push("/plans")} className="flex-row items-center gap-2 self-start">
      <ArrowLeft size={16} color={colors.mutedForeground} />
      <Text className="font-sans text-sm text-muted-foreground">Back</Text>
    </Pressable>
  );
}

function Overview({ plan, onStart, starting }: { plan: FaithPlanDef; onStart: () => void; starting: boolean }) {
  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 40, paddingBottom: 128 }}>
      <Back />
      <FadeUp delay={0}>
        <PlanHero plan={plan} borderClassName="border-border" footer={`${plan.duration} days`} />
      </FadeUp>

      <FadeUp delay={60}>
        <GlassCard style={{ marginTop: 20, padding: 20 }}>
          <View className="flex-row items-center gap-1.5 self-start rounded-full bg-primary/15 px-2.5 py-1">
            <Sparkles size={12} color={colors.primary} />
            <Text className="font-sans text-[10px] font-semibold uppercase tracking-wider text-primary">What you'll build</Text>
          </View>
          <Text className="mt-3 font-sans text-sm leading-relaxed text-foreground">{plan.whatYoullBuild}</Text>
        </GlassCard>
      </FadeUp>

      <FadeUp delay={120}>
        <Pressable onPress={onStart} disabled={starting} className="mt-5 active:scale-[0.99]" style={{ opacity: starting ? 0.6 : 1 }}>
          <DivineGradient style={[{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, borderRadius: 16, paddingVertical: 16 }, shadows.divine]}>
            {starting ? <ActivityIndicator color={colors.primaryForeground} /> : <Sparkles size={16} color={colors.primaryForeground} />}
            <Text className="font-sans font-semibold text-primary-foreground">Start journey</Text>
          </DivineGradient>
        </Pressable>
      </FadeUp>
    </ScrollView>
  );
}

function CheckIn({ plan, stage }: { plan: FaithPlanDef; stage: "start" | "end" }) {
  const [value, setValue] = useState(5);
  const saveCheckIn = useSaveCheckIn(plan.id);

  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 40, paddingBottom: 128 }}>
      <Back />
      <FadeUp delay={0}>
        <View className="mt-8 items-center">
          <Text className="font-sans text-xs uppercase tracking-[0.18em] text-muted-foreground">
            {stage === "start" ? "Before you begin" : "One last check-in"}
          </Text>
          <Text className="mt-3 text-center font-serif text-2xl leading-snug text-foreground">{plan.checkInQuestion}</Text>
        </View>
      </FadeUp>

      <FadeUp delay={60}>
        <GlassCard style={{ marginTop: 32, padding: 24 }}>
          <View className="flex-row items-center justify-between">
            <Text className="font-sans text-xs text-muted-foreground">1</Text>
            <Text className="font-sans text-xs text-muted-foreground">10</Text>
          </View>
          <Slider
            minimumValue={1}
            maximumValue={10}
            step={1}
            value={value}
            onValueChange={setValue}
            minimumTrackTintColor={colors.primary}
            maximumTrackTintColor={colors.border}
            thumbTintColor={colors.primary}
            style={{ marginTop: 8 }}
          />
          <Text className="mt-4 text-center font-serif text-3xl text-foreground">{value}</Text>
        </GlassCard>
      </FadeUp>

      <FadeUp delay={120}>
        <Pressable
          onPress={() => saveCheckIn.mutate(stage === "start" ? { check_in_start: value } : { check_in_end: value })}
          disabled={saveCheckIn.isPending}
          className="mt-6 active:scale-[0.99]"
          style={{ opacity: saveCheckIn.isPending ? 0.6 : 1 }}
        >
          <DivineGradient style={[{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, borderRadius: 16, paddingVertical: 16 }, shadows.divine]}>
            {saveCheckIn.isPending ? <ActivityIndicator color={colors.primaryForeground} /> : <Sparkles size={16} color={colors.primaryForeground} />}
            <Text className="font-sans font-semibold text-primary-foreground">Continue</Text>
          </DivineGradient>
        </Pressable>
      </FadeUp>
    </ScrollView>
  );
}

function DayScreen({
  plan,
  day,
  progress,
  existingResponse,
}: {
  plan: FaithPlanDef;
  day: FaithPlanDef["days"][number];
  progress: NonNullable<ReturnType<typeof usePlanProgress>["data"]>;
  existingResponse: string;
}) {
  const [response, setResponse] = useState(existingResponse);
  const saveResponse = useSaveDayResponse(plan.id);
  const completeDay = useCompleteDay(plan.id, plan.duration);
  const unlocked = canCompleteToday(progress);

  useEffect(() => setResponse(existingResponse), [existingResponse]);

  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 40, paddingBottom: 128 }}>
      <Back />

      <FadeUp delay={0}>
        <View className="mt-5 flex-row items-center justify-between">
          <View>
            <Text className="font-sans text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              Day {day.day} of {plan.duration}
            </Text>
            <Text className="mt-1 font-serif text-2xl leading-tight text-foreground">{day.title}</Text>
          </View>
          <View className="flex-row items-center gap-1">
            <Sparkles size={14} color={colors.primary} />
            <Text className="font-sans text-xs text-primary">{progress.streak_count} day streak</Text>
          </View>
        </View>

        <View className="mt-2 h-1 overflow-hidden rounded-full bg-background/40">
          <DivineGradient style={{ width: `${Math.round((day.day / plan.duration) * 100)}%`, height: "100%" }} />
        </View>
      </FadeUp>

      <Section icon={BookOpen} title="Scripture" delay={60}>
        <Text className="font-serif text-lg leading-snug text-foreground">"{day.verseText}"</Text>
        <Text className="mt-2 font-sans text-sm text-primary">{day.verseRef}</Text>
        <View className="mt-3">
          <AudioButton text={`${day.verseText} — ${day.verseRef}`} reference={day.verseRef} />
        </View>
      </Section>

      <Section icon={Sparkles} title="Devotion" delay={120}>
        <Text className="font-sans text-sm leading-relaxed text-foreground">{day.devotion}</Text>
      </Section>

      <Section icon={Heart} title="Prayer" delay={180}>
        <Text className="font-serif text-base leading-relaxed text-foreground">{day.prayer}</Text>
        <View className="mt-3">
          <AudioButton text={day.prayer} reference="Today's prayer" label="Listen to prayer" />
        </View>
      </Section>

      <Section icon={Target} title="Challenge" delay={240}>
        <Text className="font-sans text-sm leading-relaxed text-foreground">{day.challenge}</Text>
      </Section>

      {plan.sensitiveContent && (
        <FadeUp delay={270}>
          <View className="mt-4">
            <CrisisResource compact />
          </View>
        </FadeUp>
      )}

      <FadeUp delay={300}>
        <GlassCard style={{ marginTop: 16, padding: 20 }}>
          <Text className="font-sans text-xs font-medium text-muted-foreground">{day.responsePrompt}</Text>
          <TextInput
            value={response}
            onChangeText={setResponse}
            onBlur={() => response.trim() && saveResponse.mutate({ day: day.day, text: response })}
            multiline
            numberOfLines={3}
            placeholder="Write what's true for you today..."
            placeholderTextColor="rgba(190,182,169,0.6)"
            className="mt-3 font-sans text-base text-foreground"
            style={{ textAlignVertical: "top", minHeight: 64 }}
          />
        </GlassCard>
      </FadeUp>

      <FadeUp delay={360}>
        {unlocked ? (
          <Pressable
            onPress={() => completeDay.mutate({ day: day.day, responseText: response, progress })}
            disabled={completeDay.isPending}
            className="mt-5 active:scale-[0.99]"
            style={{ opacity: completeDay.isPending ? 0.6 : 1 }}
          >
            <DivineGradient style={[{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, borderRadius: 16, paddingVertical: 16 }, shadows.divine]}>
              {completeDay.isPending ? <ActivityIndicator color={colors.primaryForeground} /> : <Check size={16} color={colors.primaryForeground} />}
              <Text className="font-sans text-sm font-semibold text-primary-foreground">Mark day complete</Text>
            </DivineGradient>
          </Pressable>
        ) : (
          <View className="mt-5 flex-row items-center justify-center gap-2 rounded-2xl border border-primary/30 bg-primary/5 py-4">
            <Check size={16} color={colors.primary} />
            <Text className="font-sans text-sm text-primary">Day complete — come back tomorrow</Text>
          </View>
        )}
      </FadeUp>
    </ScrollView>
  );
}

function Milestone({
  plan,
  afterDay,
  responses,
  onContinue,
}: {
  plan: FaithPlanDef;
  afterDay: number;
  responses: { day: number; response_text: string | null }[];
  onContinue: () => void;
}) {
  const written = responses.filter((r) => r.day <= afterDay && r.response_text?.trim()).length;

  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 40, paddingBottom: 128 }}>
      <Back />
      <FadeUp delay={0}>
        <View className="mt-10 items-center">
          <Text className="text-4xl">{plan.emoji}</Text>
          <Text className="mt-4 font-sans text-xs uppercase tracking-[0.18em] text-muted-foreground">Day {afterDay}</Text>
          <Text className="mt-2 text-center font-serif text-2xl leading-snug text-foreground">
            You've shown up {written} times so far.
          </Text>
          <Text className="mt-3 text-center font-sans text-sm leading-relaxed text-muted-foreground">
            That's not nothing. Keep going — the next stretch of {plan.title.toLowerCase()} is ahead.
          </Text>
        </View>
      </FadeUp>
      <FadeUp delay={120}>
        <Pressable onPress={onContinue} className="mt-8 active:scale-[0.99]">
          <DivineGradient style={[{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, borderRadius: 16, paddingVertical: 16 }, shadows.divine]}>
            <Sparkles size={16} color={colors.primaryForeground} />
            <Text className="font-sans font-semibold text-primary-foreground">Continue</Text>
          </DivineGradient>
        </Pressable>
      </FadeUp>
    </ScrollView>
  );
}

function Completion({
  plan,
  responses,
}: {
  plan: FaithPlanDef;
  responses: { day: number; response_text: string | null }[];
}) {
  const pairs = plan.days
    .map((d) => ({ day: d, response: responses.find((r) => r.day === d.day)?.response_text ?? "" }))
    .filter((p) => p.response.trim());

  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 40, paddingBottom: 128 }}>
      <Back />
      <FadeUp delay={0}>
        <View className="mt-8 items-center">
          <Text className="text-4xl">{plan.emoji}</Text>
          <Text className="mt-4 text-center font-serif text-3xl leading-tight text-foreground">{plan.completionTitle}</Text>
          <Text className="mt-3 text-center font-sans text-sm leading-relaxed text-muted-foreground">{plan.completionCopy}</Text>
        </View>
      </FadeUp>

      <FadeUp delay={60}>
        <GlassCard style={{ marginTop: 32, padding: 20 }}>
          <DivineGradient style={{ flexDirection: "row", alignItems: "center", gap: 6, alignSelf: "flex-start", borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 }}>
            <Sparkles size={12} color={colors.primaryForeground} />
            <Text className="font-sans text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">{plan.artifactName}</Text>
          </DivineGradient>
          <Text className="mt-2 font-sans text-xs text-muted-foreground">{plan.artifactDescription}</Text>

          <View className="mt-4 gap-3">
            {pairs.map(({ day, response }) => (
              <View key={day.day} className="rounded-2xl border border-border bg-background/30 p-4">
                <Text className="font-sans text-[10px] uppercase tracking-wider text-muted-foreground">
                  Day {day.day} · {day.verseRef}
                </Text>
                <Text className="mt-1 font-sans text-sm leading-relaxed text-foreground">{response}</Text>
              </View>
            ))}
            {pairs.length === 0 && (
              <Text className="font-sans text-sm text-muted-foreground">No responses were saved along the way.</Text>
            )}
          </View>
        </GlassCard>
      </FadeUp>

      <FadeUp delay={120}>
        <Pressable onPress={() => router.push("/plans")} className="mt-6 active:scale-[0.99]">
          <DivineGradient style={[{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, borderRadius: 16, paddingVertical: 16 }, shadows.divine]}>
            <Text className="font-sans font-semibold text-primary-foreground">Explore another plan</Text>
          </DivineGradient>
        </Pressable>
      </FadeUp>
    </ScrollView>
  );
}

function Section({
  icon: Icon,
  title,
  children,
  delay,
}: {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
  delay: number;
}) {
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
