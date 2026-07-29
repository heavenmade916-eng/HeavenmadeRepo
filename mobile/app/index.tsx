import { Image, Text, View } from "react-native";
import { FadeUp } from "@/components/primitives/FadeUp";
import { GlassCard } from "@/components/primitives/GlassCard";
import { getDailyVerse } from "@/lib/daily-verse";
import { moodVariants, faithPlansFull, streakAchievements, wallpaperTemplates } from "@/lib/content";
import { feelings, devotionals } from "@/lib/app-data";

export default function BootCheck() {
  const verse = getDailyVerse();

  return (
    <View className="flex-1 bg-background px-6 pt-16">
      <FadeUp>
        <Text className="font-serif text-3xl text-divine">Content data check</Text>
        <Text className="mt-2 font-sans text-xs text-muted-foreground">
          {Object.keys(moodVariants).length} moods · {faithPlansFull.length} plans · {streakAchievements.length} achievements ·{" "}
          {wallpaperTemplates.length} wallpapers · {feelings.length} feelings · {devotionals.length} devotionals
        </Text>
      </FadeUp>

      <FadeUp delay={80}>
        <GlassCard style={{ marginTop: 24, padding: 20 }}>
          <Image source={verse.image} style={{ width: "100%", height: 100, borderRadius: 12 }} resizeMode="cover" />
          <Text className="mt-3 font-serif text-base text-foreground">"{verse.text}"</Text>
          <Text className="mt-1 font-sans text-xs text-primary">{verse.reference}</Text>
        </GlassCard>
      </FadeUp>
    </View>
  );
}
