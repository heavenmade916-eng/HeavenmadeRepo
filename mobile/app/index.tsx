import { Pressable, Text, View } from "react-native";
import { FadeUp } from "@/components/primitives/FadeUp";
import { GlassCard } from "@/components/primitives/GlassCard";
import { useJournal, useStats, useStreak } from "@/lib/store";

export default function BootCheck() {
  const { streak, checkIn } = useStreak();
  const { stats, bump } = useStats();
  const { entries, add, remove, total } = useJournal();

  return (
    <View className="flex-1 bg-background px-6 pt-16">
      <FadeUp>
        <Text className="font-serif text-3xl text-divine">Store check</Text>
        <Text className="mt-2 font-sans text-xs text-muted-foreground">
          AsyncStorage-backed hooks — persists across reload.
        </Text>
      </FadeUp>

      <FadeUp delay={80}>
        <GlassCard style={{ marginTop: 24, padding: 20 }}>
          <Text className="font-sans text-sm text-foreground">Streak: {streak} · Prayers: {stats.prayersCompleted} · Journal: {total}</Text>
          <View className="mt-4 flex-row gap-3">
            <Pressable onPress={checkIn} className="rounded-full bg-primary px-4 py-2 active:scale-95">
              <Text className="font-sans text-xs font-semibold text-primary-foreground">Check in</Text>
            </Pressable>
            <Pressable onPress={() => bump("prayersCompleted")} className="rounded-full bg-primary px-4 py-2 active:scale-95">
              <Text className="font-sans text-xs font-semibold text-primary-foreground">+1 prayer</Text>
            </Pressable>
            <Pressable
              onPress={() => (entries.length ? remove(entries[0].id) : add("Test entry " + Date.now()))}
              className="rounded-full bg-primary px-4 py-2 active:scale-95"
            >
              <Text className="font-sans text-xs font-semibold text-primary-foreground">
                {entries.length ? "Remove entry" : "Add entry"}
              </Text>
            </Pressable>
          </View>
        </GlassCard>
      </FadeUp>
    </View>
  );
}
