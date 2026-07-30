import { useRef, useState } from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { captureRef } from "react-native-view-shot";
import { ArrowLeft, Download, Crown, Shuffle, Sparkles } from "lucide-react-native";
import { wallpaperTemplates, moodVariants } from "@/lib/content";
import { usePremium } from "@/lib/store";
import { toast } from "@/lib/toast";
import { colors, shadows } from "@/lib/theme";
import { DivineGradient } from "@/components/primitives/DivineGradient";
import { FadeUp } from "@/components/primitives/FadeUp";
import { PaywallSheet } from "@/components/app/PaywallSheet";

const verses = Object.values(moodVariants).flat();

const formats = [
  { id: "phone", label: "Lock screen", w: 220, aspect: 9 / 18 },
  { id: "story", label: "Story", w: 220, aspect: 9 / 16 },
  { id: "square", label: "Post", w: 260, aspect: 1 },
] as const;

function extractHexColors(bg: string): string[] {
  return bg.match(/#[0-9a-f]{6}/gi) ?? ["#1a1830", "#0a0816"];
}

export default function WallpapersPage() {
  const { isPremium } = usePremium();
  const [templateId, setTemplateId] = useState(wallpaperTemplates[0].id);
  const [formatId, setFormatId] = useState<(typeof formats)[number]["id"]>("phone");
  const [verseIdx, setVerseIdx] = useState(0);
  const [paywall, setPaywall] = useState(false);
  const [saving, setSaving] = useState(false);
  const previewRef = useRef<View>(null);

  const template = wallpaperTemplates.find((t) => t.id === templateId)!;
  const format = formats.find((f) => f.id === formatId)!;
  const verse = verses[verseIdx % verses.length];
  const isLight = template.id === "minimal";
  const textColor = isLight ? "#1a1414" : "#f7f0e0";

  function shuffle() {
    setVerseIdx((v) => v + 1);
  }

  async function download() {
    if (!isPremium) {
      setPaywall(true);
      return;
    }
    if (Platform.OS === "web") {
      toast.error("Saving wallpapers requires the iOS or Android app");
      return;
    }
    setSaving(true);
    try {
      // Deferred: expo-media-library has no web implementation and throws
      // at import time there, which would otherwise crash the whole bundle
      // (Expo Router eagerly imports every route file).
      const MediaLibrary = await import("expo-media-library");
      const { status } = await MediaLibrary.requestPermissionsAsync();
      if (status !== "granted") {
        toast.error("Photo library access is needed to save wallpapers");
        return;
      }
      const uri = await captureRef(previewRef, { format: "png", quality: 1, width: format.w * 3, height: previewHeight * 3 });
      await MediaLibrary.saveToLibraryAsync(uri);
      toast.success("Wallpaper saved to Photos");
    } catch {
      toast.error("Could not save wallpaper");
    } finally {
      setSaving(false);
    }
  }

  const previewHeight = format.w / format.aspect;

  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 40, paddingBottom: 128 }}>
      <Pressable onPress={() => router.push("/profile")} className="flex-row items-center gap-2 self-start">
        <ArrowLeft size={16} color={colors.mutedForeground} />
        <Text className="font-sans text-sm text-muted-foreground">Back</Text>
      </Pressable>

      <FadeUp delay={0}>
        <View className="mt-6 flex-row items-start gap-3">
          <DivineGradient style={[{ width: 48, height: 48, borderRadius: 16, alignItems: "center", justifyContent: "center" }, shadows.divine]}>
            <Sparkles size={20} color={colors.primaryForeground} />
          </DivineGradient>
          <View>
            <Text className="font-serif text-3xl text-foreground">Verse Wallpapers</Text>
            <Text className="mt-1 font-sans text-xs text-muted-foreground">Take the Word with you — phone, story, post.</Text>
          </View>
        </View>
      </FadeUp>

      <FadeUp delay={60}>
        <View className="mt-6 items-center">
          <View
            ref={previewRef}
            collapsable={false}
            style={{ width: format.w, height: previewHeight, borderRadius: 24, overflow: "hidden", borderWidth: 1, borderColor: "rgba(255,255,255,0.06)" }}
          >
            <LinearGradient colors={extractHexColors(template.bg) as [string, string]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ flex: 1 }}>
              <View className="flex-1 items-center justify-center px-6">
                <Text style={{ color: textColor, fontStyle: "italic", textAlign: "center" }} className="font-serif text-base leading-snug">
                  "{verse.verse}"
                </Text>
                <Text style={{ color: template.accent, marginTop: 16, letterSpacing: 4 }} className="font-sans text-[10px] uppercase">
                  {verse.reference}
                </Text>
                <Text style={{ color: template.accent, marginTop: 32, letterSpacing: 6, opacity: 0.6 }} className="font-sans text-[8px] uppercase">
                  HeavenMade
                </Text>
              </View>
            </LinearGradient>
          </View>
        </View>
      </FadeUp>

      <FadeUp delay={120}>
        <View className="mt-6 flex-row gap-2">
          {formats.map((f) => (
            <Pressable
              key={f.id}
              onPress={() => setFormatId(f.id)}
              className={`flex-1 items-center overflow-hidden rounded-xl border py-2.5 ${f.id === formatId ? "border-primary" : "border-border bg-background/40"}`}
            >
              {f.id === formatId && <DivineGradient style={StyleSheet.absoluteFill} />}
              <Text className={`font-sans text-xs font-medium ${f.id === formatId ? "text-primary-foreground" : "text-muted-foreground"}`}>{f.label}</Text>
            </Pressable>
          ))}
        </View>
      </FadeUp>

      <FadeUp delay={0}>
        <Text className="mt-5 font-sans text-xs uppercase tracking-wider text-muted-foreground">Style</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingVertical: 8 }}>
          {wallpaperTemplates.map((t) => (
            <Pressable
              key={t.id}
              onPress={() => setTemplateId(t.id)}
              style={{ width: 64, height: 64, borderRadius: 32 }}
              className={`items-center justify-center overflow-hidden rounded-full border-2 ${t.id === templateId ? "border-primary" : "border-border opacity-80"}`}
            >
              <LinearGradient colors={extractHexColors(t.bg) as [string, string]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ position: "absolute", inset: 0 }} />
              <Text style={{ color: t.id === "minimal" ? "#1a1414" : "#fff" }} className="font-sans text-[9px] font-medium text-center px-1">
                {t.label}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </FadeUp>

      <View className="mt-6 flex-row gap-2">
        <Pressable onPress={shuffle} className="flex-1 flex-row items-center justify-center gap-2 rounded-2xl border border-border bg-background/40 py-3.5 active:scale-[0.99]">
          <Shuffle size={16} color={colors.foreground} />
          <Text className="font-sans text-sm font-medium text-foreground">New verse</Text>
        </Pressable>
        <Pressable onPress={download} disabled={saving} className="flex-1 active:scale-[0.99]" style={{ opacity: saving ? 0.6 : 1 }}>
          <DivineGradient style={{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, borderRadius: 16, paddingVertical: 14 }}>
            {isPremium ? <Download size={16} color={colors.primaryForeground} /> : <Crown size={16} color={colors.primaryForeground} />}
            <Text className="font-sans text-sm font-semibold text-primary-foreground">{isPremium ? (saving ? "Saving…" : "Save") : "Unlock"}</Text>
          </DivineGradient>
        </Pressable>
      </View>

      <PaywallSheet open={paywall} onClose={() => setPaywall(false)} title="Unlock verse wallpapers" highlight="Phone, story, and post-ready downloads." />
    </ScrollView>
  );
}
