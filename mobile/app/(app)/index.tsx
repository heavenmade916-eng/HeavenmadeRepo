import { useEffect, useState } from "react";
import { ImageBackground, Pressable, ScrollView, StyleSheet, Text, View, type ImageSourcePropType } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Link, router } from "expo-router";
import {
  Sparkles,
  Flame,
  Heart,
  BookOpen,
  MessageCircle,
  Wand2,
  Moon,
  ArrowRight,
  Zap,
  Crown,
  Image as ImageIcon,
  Award,
  Check,
  type LucideIcon,
} from "lucide-react-native";
import { devotionals, feelings } from "@/lib/app-data";
import { getDailyVerse, msUntilLocalMidnight } from "@/lib/daily-verse";
import { faithPlansFull } from "@/lib/content";
import { usePremium, useStreak, useStats, useSavedVerses } from "@/lib/store";
import { readKV, writeKV } from "@/lib/kv";
import { PaywallSheet } from "@/components/app/PaywallSheet";
import { DivineGradient } from "@/components/primitives/DivineGradient";
import { FadeUp } from "@/components/primitives/FadeUp";
import { GlassCard } from "@/components/primitives/GlassCard";
import { GlowOrb } from "@/components/primitives/GlowOrb";
import { colors } from "@/lib/theme";
import { parseTailwindGradient } from "@/lib/gradient-colors";

export default function Home() {
  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  const { isPremium } = usePremium();
  const { streak, checkIn } = useStreak();
  const { stats } = useStats();
  const { save, isSaved } = useSavedVerses();
  const [paywall, setPaywall] = useState(false);
  const [opens, setOpens] = useState(0);
  const [dailyVerse, setDailyVerse] = useState(() => getDailyVerse());

  useEffect(() => {
    checkIn();
    const n = readKV<number>("hm:opens", 0) + 1;
    writeKV("hm:opens", n);
    setOpens(n);
    if (!isPremium && n === 3) {
      setTimeout(() => setPaywall(true), 1200);
    }

    const timer = setTimeout(() => setDailyVerse(getDailyVerse()), msUntilLocalMidnight() + 100);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const savedDaily = isSaved(dailyVerse.reference, dailyVerse.text);

  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 48, paddingBottom: 128 }}>
      <FadeUp delay={0}>
        <View className="flex-row items-center justify-between">
          <View>
            <Text className="font-sans text-xs uppercase tracking-[0.18em] text-muted-foreground">{today}</Text>
            <Text className="mt-1 font-serif text-3xl text-foreground">Peace be with you</Text>
          </View>
          <Link href="/profile" asChild>
            <Pressable className="active:scale-95">
              <GlassCard style={{ flexDirection: "row", alignItems: "center", gap: 6, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8 }}>
                <Flame size={16} color={colors.primary} fill={colors.primary} />
                <Text className="font-sans text-sm font-semibold text-foreground">{streak}</Text>
              </GlassCard>
            </Pressable>
          </Link>
        </View>
      </FadeUp>

      <FadeUp delay={60}>
        <View className="relative mt-6 overflow-hidden rounded-3xl" style={{ ...shadows.divine }}>
          <ImageBackground source={dailyVerse.image as ImageSourcePropType} style={{ minHeight: 320 }} resizeMode="cover">
            <LinearGradient
              colors={["rgba(15,17,32,0.92)", "rgba(15,17,32,0.7)", "rgba(15,17,32,0.1)", "transparent"]}
              locations={[0, 0.4, 0.85, 1]}
              start={{ x: 0, y: 1 }}
              end={{ x: 0, y: 0 }}
              style={StyleSheet.absoluteFill}
            />
            <View className="relative flex-1 justify-end p-6" style={{ paddingTop: 128 }}>
              <DivineGradient style={{ flexDirection: "row", alignItems: "center", gap: 6, alignSelf: "flex-start", borderRadius: 999, paddingHorizontal: 12, paddingVertical: 4 }}>
                <Sparkles size={12} color={colors.primaryForeground} />
                <Text className="font-sans text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">Verse of the Day</Text>
              </DivineGradient>
              <Text className="mt-4 font-serif text-lg leading-snug text-foreground">"{dailyVerse.text}"</Text>
              <Text className="mt-3 font-sans text-sm text-primary">{dailyVerse.reference}</Text>
              <View className="mt-4 flex-row gap-2">
                <Pressable
                  onPress={() => save({ text: dailyVerse.text, reference: dailyVerse.reference })}
                  className={`flex-row items-center gap-1.5 rounded-full border px-3 py-1.5 active:scale-95 ${
                    savedDaily ? "border-primary bg-primary/15" : "border-white/15 bg-background/30"
                  }`}
                >
                  {savedDaily && <Check size={12} color={colors.primary} />}
                  <Text className={`font-sans text-[11px] ${savedDaily ? "text-primary" : "text-muted-foreground"}`}>
                    {savedDaily ? "Saved" : "Save verse"}
                  </Text>
                </Pressable>
                <Link href="/wallpapers" asChild>
                  <Pressable className="flex-row items-center gap-1.5 rounded-full border border-white/15 bg-background/30 px-3 py-1.5 active:scale-95">
                    <ImageIcon size={12} color={colors.mutedForeground} />
                    <Text className="font-sans text-[11px] text-muted-foreground">Wallpaper</Text>
                  </Pressable>
                </Link>
              </View>
            </View>
          </ImageBackground>
        </View>
      </FadeUp>

      <FadeUp delay={120}>
        <View className="mt-6 flex-row flex-wrap gap-3">
          <ActionCard href="/feelings" icon={Heart} title="How I feel" subtitle="Verse + prayer" />
          <ActionCard href="/coach" icon={MessageCircle} title="AI Coach" subtitle="Talk to faith" />
          <ActionCard href="/prayer-generator" icon={Wand2} title="Pray for me" subtitle="Voice prayer" />
          <ActionCard href="/bible" icon={BookOpen} title="Online Bible" subtitle="Read Scripture" />
        </View>
      </FadeUp>

      <FadeUp delay={180}>
        <Pressable
          onPress={() => router.push({ pathname: "/feelings", params: { emergency: "1" } })}
          className="mt-5 flex-row items-center gap-4 overflow-hidden rounded-2xl border border-primary/40 p-4 active:scale-[0.99]"
        >
          <LinearGradient
            colors={["rgba(251,192,68,0.2)", "rgba(251,192,68,0.1)", "rgba(251,192,68,0)"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={StyleSheet.absoluteFill}
          />
          <DivineGradient style={{ ...shadows.divine, width: 48, height: 48, borderRadius: 16, alignItems: "center", justifyContent: "center" }}>
            <Zap size={20} color={colors.primaryForeground} />
          </DivineGradient>
          <View className="flex-1">
            <Text className="font-sans text-sm font-semibold text-foreground">Emergency Faith</Text>
            <Text className="font-sans text-xs text-muted-foreground">Instant prayer when you need it most</Text>
          </View>
          <ArrowRight size={16} color={colors.mutedForeground} />
        </Pressable>
      </FadeUp>

      <SectionTitle title="Begin where you are" subtitle="Tap how you feel" />
      <FadeUp delay={240}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12, paddingBottom: 8 }}>
          {feelings.map((f) => {
            const gradient = parseTailwindGradient(f.color);
            return (
              <Link key={f.id} href={{ pathname: "/feelings", params: { mood: f.id } }} asChild>
                <Pressable className="h-24 w-24 shrink-0 overflow-hidden rounded-3xl border border-border active:scale-95">
                  <LinearGradient colors={gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
                  <View className="flex-1 items-center justify-center gap-1">
                    <Text className="text-2xl">{f.emoji}</Text>
                    <Text className="font-sans text-xs font-medium text-foreground">{f.label}</Text>
                  </View>
                </Pressable>
              </Link>
            );
          })}
        </ScrollView>
      </FadeUp>

      {!isPremium && (
        <FadeUp delay={0}>
          <Pressable onPress={() => setPaywall(true)} className="mt-6 active:scale-[0.99]">
            <GlassCard style={{ padding: 20 }}>
              <GlowOrb size={160} opacity={0.25} style={{ position: "absolute", right: -40, top: -40 }} />
              <DivineGradient style={{ flexDirection: "row", alignItems: "center", gap: 6, alignSelf: "flex-start", borderRadius: 999, paddingHorizontal: 12, paddingVertical: 4 }}>
                <Crown size={12} color={colors.primaryForeground} />
                <Text className="font-sans text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">Try HeavenMade+</Text>
              </DivineGradient>
              <Text className="mt-3 font-serif text-xl leading-tight text-foreground">Go deeper. 7 days free.</Text>
              <Text className="mt-1 font-sans text-xs text-muted-foreground">Unlimited AI coach · Faith plans · Wallpapers · Sleep+</Text>
              <View className="mt-3 flex-row items-center gap-1">
                <Text className="font-sans text-xs font-semibold text-primary">Start trial</Text>
                <ArrowRight size={12} color={colors.primary} />
              </View>
            </GlassCard>
          </Pressable>
        </FadeUp>
      )}

      <SectionTitle title="Premium Faith Plans" subtitle="30 days, one heart at a time" link={{ href: "/plans", label: "See all" }} />
      <FadeUp delay={0}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12, paddingBottom: 8 }}>
          {faithPlansFull.slice(0, 5).map((p) => {
            const gradient = parseTailwindGradient(p.color);
            return (
              <Link key={p.id} href={{ pathname: "/plans/[planId]", params: { planId: p.id } }} asChild>
                <Pressable className="w-56 shrink-0 overflow-hidden rounded-3xl border border-border active:scale-[0.98]">
                  <LinearGradient colors={gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
                  <GlowOrb size={96} opacity={0.2} style={{ position: "absolute", right: -24, top: -24 }} />
                  <View className="p-5">
                    <Text className="text-3xl">{p.emoji}</Text>
                    <Text className="mt-3 font-serif text-base leading-tight text-foreground">{p.title}</Text>
                    <Text className="mt-1 font-sans text-[11px] text-muted-foreground">{p.days} days · Premium</Text>
                  </View>
                </Pressable>
              </Link>
            );
          })}
        </ScrollView>
      </FadeUp>

      <SectionTitle title="Your walk" subtitle="A quiet record" icon={Award} />
      <FadeUp delay={0}>
        <View className="flex-row gap-2">
          <MiniStat value={streak} label="Day streak" />
          <MiniStat value={stats.prayersCompleted} label="Prayers" />
          <MiniStat value={stats.chaptersRead} label="Chapters" />
        </View>
      </FadeUp>

      <SectionTitle title="Today's devotionals" subtitle="Short. Sacred. Stirring." icon={BookOpen} />
      <FadeUp delay={0}>
        <View className="gap-2">
          {devotionals.map((d) => (
            <Link key={d.id} href="/bible" asChild>
              <Pressable className="active:scale-[0.99]">
                <GlassCard style={{ padding: 16, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                  <View className="flex-1">
                    <Text className="font-serif text-base text-foreground">{d.title}</Text>
                    <Text className="mt-0.5 font-sans text-xs text-muted-foreground">
                      {d.subtitle} · {d.minutes} min read
                    </Text>
                  </View>
                  <ArrowRight size={16} color={colors.mutedForeground} />
                </GlassCard>
              </Pressable>
            </Link>
          ))}
        </View>
      </FadeUp>

      <SectionTitle title="Sleep with God" subtitle="Drift into rest, held by the Word" icon={Moon} />
      <FadeUp delay={0}>
        <Link href="/sleep" asChild>
          <Pressable className="active:scale-[0.99]">
            <GlassCard style={{ padding: 16, flexDirection: "row", alignItems: "center", gap: 16 }}>
              <DivineGradient style={{ ...shadows.divine, width: 48, height: 48, borderRadius: 16, alignItems: "center", justifyContent: "center" }}>
                <Moon size={20} color={colors.primaryForeground} />
              </DivineGradient>
              <View className="flex-1">
                <Text className="font-sans text-sm font-semibold text-foreground">Night prayers & scriptures</Text>
                <Text className="font-sans text-xs text-muted-foreground">Guided audio sessions to end your day</Text>
              </View>
              <ArrowRight size={16} color={colors.mutedForeground} />
            </GlassCard>
          </Pressable>
        </Link>
      </FadeUp>

      <PaywallSheet
        open={paywall}
        onClose={() => setPaywall(false)}
        highlight={opens >= 3 ? "You've been showing up. Go deeper — 7 days, free." : undefined}
      />
    </ScrollView>
  );
}

const shadows = {
  divine: {
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 24,
    elevation: 10,
  },
};

function ActionCard({ href, icon: Icon, title, subtitle }: { href: string; icon: LucideIcon; title: string; subtitle: string }) {
  return (
    <Link href={href as never} asChild>
      <Pressable style={{ width: "47%" }} className="active:scale-[0.97]">
        <GlassCard style={{ padding: 16 }}>
          <DivineGradient style={{ width: 40, height: 40, borderRadius: 12, alignItems: "center", justifyContent: "center" }}>
            <Icon size={20} color={colors.primaryForeground} strokeWidth={1.8} />
          </DivineGradient>
          <Text className="mt-3 font-sans text-sm font-semibold text-foreground">{title}</Text>
          <Text className="font-sans text-xs text-muted-foreground">{subtitle}</Text>
        </GlassCard>
      </Pressable>
    </Link>
  );
}

function MiniStat({ value, label }: { value: number; label: string }) {
  return (
    <View className="flex-1">
      <GlassCard style={{ alignItems: "center", paddingVertical: 12 }}>
        <Text className="font-serif text-2xl text-foreground">{value}</Text>
        <Text className="font-sans text-[10px] uppercase tracking-wider text-muted-foreground">{label}</Text>
      </GlassCard>
    </View>
  );
}

function SectionTitle({
  title,
  subtitle,
  icon: Icon,
  link,
}: {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
  link?: { href: string; label: string };
}) {
  return (
    <FadeUp delay={0}>
      <View className="mb-3 mt-8 flex-row items-end justify-between">
        <View>
          <Text className="font-serif text-xl text-foreground">{title}</Text>
          {subtitle && <Text className="mt-0.5 font-sans text-xs text-muted-foreground">{subtitle}</Text>}
        </View>
        {link ? (
          <Link href={link.href as never}>
            <Text className="font-sans text-xs font-medium text-primary">{link.label} →</Text>
          </Link>
        ) : Icon ? (
          <Icon size={16} color={colors.mutedForeground} />
        ) : null}
      </View>
    </FadeUp>
  );
}
