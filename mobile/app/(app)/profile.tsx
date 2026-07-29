import { useEffect, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { Link, router } from "expo-router";
import { Flame, Crown, Bookmark, NotebookPen, Image as ImageIcon, LogOut, Settings, Sparkles, BookOpen, Heart, Award, Calendar, TrendingUp, Users, type LucideIcon } from "lucide-react-native";
import { supabase } from "@/lib/supabase/client";
import { useJournal, usePremium, useSavedVerses, useStats, useStreak } from "@/lib/store";
import { streakAchievements } from "@/lib/content";
import { colors, shadows } from "@/lib/theme";
import { DivineGradient } from "@/components/primitives/DivineGradient";
import { DivineHalo } from "@/components/primitives/DivineHalo";
import { FadeUp } from "@/components/primitives/FadeUp";
import { GlassCard } from "@/components/primitives/GlassCard";
import { GlowOrb } from "@/components/primitives/GlowOrb";

export default function Profile() {
  const [email, setEmail] = useState("");
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setEmail(data.user?.email ?? ""));
  }, []);
  const displayEmail = email || "friend";
  const initial = displayEmail.charAt(0).toUpperCase();

  const { isPremium } = usePremium();
  const { streak, best } = useStreak();
  const { stats } = useStats();
  const { total: prayerTotal, answered } = useJournal();
  const { verses } = useSavedVerses();

  async function signOut() {
    await supabase.auth.signOut();
    router.replace("/auth");
  }

  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 48, paddingBottom: 128 }}>
      <FadeUp delay={0}>
        <View className="items-center">
          <DivineHalo>
            <DivineGradient style={{ width: 80, height: 80, borderRadius: 24, alignItems: "center", justifyContent: "center" }}>
              <Text className="font-sans text-3xl font-bold text-primary-foreground">{initial}</Text>
            </DivineGradient>
          </DivineHalo>
          <Text className="mt-4 font-sans text-2xl text-foreground">{displayEmail.split("@")[0]}</Text>
          <Text className="mt-1 font-sans text-xs text-muted-foreground">{displayEmail}</Text>
          {isPremium && (
            <DivineGradient style={{ marginTop: 12, flexDirection: "row", alignItems: "center", gap: 4, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 4 }}>
              <Crown size={12} color={colors.primaryForeground} />
              <Text className="font-sans text-[10px] font-bold uppercase tracking-wider text-primary-foreground">HeavenMade+ Member</Text>
            </DivineGradient>
          )}
        </View>
      </FadeUp>

      <FadeUp delay={40}>
        <GlassCard style={{ marginTop: 24, padding: 20 }}>
          <GlowOrb size={160} color="amber" opacity={0.2} style={{ position: "absolute", right: -40, top: -40 }} />
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="font-sans text-[10px] uppercase tracking-wider text-muted-foreground">Current streak</Text>
              <Text className="mt-1 font-serif text-5xl text-foreground">
                {streak}
                <Text className="ml-1 font-sans text-base text-muted-foreground"> days</Text>
              </Text>
              <Text className="mt-1 font-sans text-xs text-primary">Best: {best} days</Text>
            </View>
            <DivineGradient style={[{ width: 64, height: 64, borderRadius: 20, alignItems: "center", justifyContent: "center" }, shadows.divine]}>
              <Flame size={28} color={colors.primaryForeground} fill={colors.primaryForeground} />
            </DivineGradient>
          </View>
        </GlassCard>
      </FadeUp>

      <FadeUp delay={80}>
        <View className="mt-4 flex-row flex-wrap gap-2">
          <Stat icon={Calendar} value={stats.daysWithGod} label="Days with God" />
          <Stat icon={Heart} value={stats.prayersCompleted + prayerTotal} label="Prayers" />
          <Stat icon={BookOpen} value={stats.chaptersRead} label="Chapters read" />
          <Stat icon={Sparkles} value={stats.devotionalsRead} label="Devotionals" />
          <Stat icon={Bookmark} value={stats.versesSaved + verses.length} label="Verses saved" />
          <Stat icon={TrendingUp} value={answered} label="Answered prayers" />
        </View>
      </FadeUp>

      <FadeUp delay={120}>
        {!isPremium ? (
          <Link href="/premium" asChild>
            <Pressable className="mt-6 active:scale-[0.99]">
              <GlassCard style={{ padding: 20 }}>
                <GlowOrb size={160} opacity={0.3} style={{ position: "absolute", right: -40, top: -40 }} />
                <DivineGradient style={{ flexDirection: "row", alignItems: "center", gap: 6, alignSelf: "flex-start", borderRadius: 999, paddingHorizontal: 12, paddingVertical: 4 }}>
                  <Crown size={12} color={colors.primaryForeground} />
                  <Text className="font-sans text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">HeavenMade+</Text>
                </DivineGradient>
                <Text className="mt-3 font-serif text-xl text-foreground">Unlock the full journey</Text>
                <Text className="mt-1 font-sans text-xs text-muted-foreground">Unlimited AI coach · 10 mood reloads · 9 faith plans · Voice prayers · Wallpapers</Text>
                <DivineGradient style={[{ marginTop: 16, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, borderRadius: 16, paddingVertical: 12 }, shadows.divine]}>
                  <Sparkles size={16} color={colors.primaryForeground} />
                  <Text className="font-sans text-sm font-semibold text-primary-foreground">Start 7-day free trial</Text>
                </DivineGradient>
              </GlassCard>
            </Pressable>
          </Link>
        ) : (
          <Link href="/premium" asChild>
            <Pressable className="mt-6 active:scale-[0.99]">
              <GlassCard style={{ padding: 16, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                <View className="flex-row items-center gap-3">
                  <Crown size={20} color={colors.primary} />
                  <View>
                    <Text className="font-sans text-sm font-semibold text-foreground">Manage HeavenMade+</Text>
                    <Text className="font-sans text-xs text-muted-foreground">View benefits & billing</Text>
                  </View>
                </View>
                <Text className="text-muted-foreground">→</Text>
              </GlassCard>
            </Pressable>
          </Link>
        )}
      </FadeUp>

      <FadeUp delay={160}>
        <Text className="mb-3 mt-8 font-serif text-xl text-foreground">Achievements</Text>
        <View className="flex-row flex-wrap gap-2">
          {streakAchievements.map((a) => {
            const unlocked = best >= a.threshold;
            return (
              <View key={a.id} style={{ width: "23%", opacity: unlocked ? 1 : 0.4 }}>
                <GlassCard style={{ alignItems: "center", paddingVertical: 12 }}>
                  <Text className="text-2xl">{a.emoji}</Text>
                  <Text numberOfLines={1} className="mt-1 text-center font-sans text-[9px] font-semibold text-foreground">
                    {a.title}
                  </Text>
                  <Text className="font-sans text-[8px] text-muted-foreground">{a.threshold}d</Text>
                </GlassCard>
              </View>
            );
          })}
        </View>
      </FadeUp>

      <FadeUp delay={220}>
        <Text className="mb-3 mt-8 font-serif text-xl text-foreground">Your space</Text>
        <View className="gap-2">
          <Row href="/journal" icon={NotebookPen} label="Prayer Journal" sub={`${prayerTotal} prayers · ${answered} answered`} />
          <Row href="/plans" icon={Award} label="Faith Plans" sub="9 journeys available" />
          <Row href="/wallpapers" icon={ImageIcon} label="Verse Wallpapers" sub="Create & share" />
          <Row href="/sleep" icon={Sparkles} label="Sleep with God" sub="Night prayers & scriptures" />
          <Row href="/affiliate" icon={Users} label="Affiliate Program" sub="Earn 40% by sharing HeavenMade" />
          <Row href="/settings" icon={Settings} label="Settings" sub="Account · Subscription · Preferences" />
        </View>
      </FadeUp>

      <Pressable onPress={signOut} className="mb-4 mt-6 flex-row items-center justify-center gap-2 rounded-2xl border border-border bg-background/40 py-3 active:scale-[0.99]">
        <LogOut size={16} color={colors.mutedForeground} />
        <Text className="font-sans text-sm text-muted-foreground">Sign out</Text>
      </Pressable>
    </ScrollView>
  );
}

function Stat({ icon: Icon, value, label }: { icon: LucideIcon; value: number | string; label: string }) {
  return (
    <View style={{ width: "48%" }}>
      <GlassCard style={{ padding: 12, flexDirection: "row", alignItems: "center", gap: 12 }}>
        <View className="h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/15">
          <Icon size={16} color={colors.primary} />
        </View>
        <View className="min-w-0 flex-1">
          <Text className="font-serif text-xl leading-none text-foreground">{value}</Text>
          <Text numberOfLines={1} className="mt-1 font-sans text-[10px] uppercase tracking-wider text-muted-foreground">
            {label}
          </Text>
        </View>
      </GlassCard>
    </View>
  );
}

function Row({ icon: Icon, label, sub, href }: { icon: LucideIcon; label: string; sub?: string; href: string }) {
  return (
    <Link href={href as never} asChild>
      <Pressable className="active:scale-[0.99]">
        <GlassCard style={{ padding: 16, flexDirection: "row", alignItems: "center", gap: 12 }}>
          <View className="h-10 w-10 items-center justify-center rounded-xl bg-muted">
            <Icon size={16} color={colors.primary} />
          </View>
          <View className="min-w-0 flex-1">
            <Text className="font-sans text-sm font-medium text-foreground">{label}</Text>
            {sub && (
              <Text numberOfLines={1} className="font-sans text-xs text-muted-foreground">
                {sub}
              </Text>
            )}
          </View>
          <Text className="text-muted-foreground">→</Text>
        </GlassCard>
      </Pressable>
    </Link>
  );
}
