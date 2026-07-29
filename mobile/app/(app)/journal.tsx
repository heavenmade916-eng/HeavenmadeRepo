import { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import { ArrowLeft, NotebookPen, Check, Trash2, Plus, Sparkles, Crown } from "lucide-react-native";
import { useJournal, usePremium } from "@/lib/store";
import { colors, shadows } from "@/lib/theme";
import { DivineGradient } from "@/components/primitives/DivineGradient";
import { FadeUp } from "@/components/primitives/FadeUp";
import { GlassCard } from "@/components/primitives/GlassCard";
import { PaywallSheet } from "@/components/app/PaywallSheet";

export default function JournalPage() {
  const { entries, add, toggleAnswered, remove, total, answered } = useJournal();
  const { isPremium } = usePremium();
  const [text, setText] = useState("");
  const [paywall, setPaywall] = useState(false);

  const FREE_LIMIT = 3;
  const lockedOut = !isPremium && total >= FREE_LIMIT;

  function submit() {
    const t = text.trim();
    if (!t) return;
    if (lockedOut) {
      setPaywall(true);
      return;
    }
    add(t);
    setText("");
  }

  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 40, paddingBottom: 128 }}>
      <Pressable onPress={() => router.push("/profile")} className="flex-row items-center gap-2 self-start">
        <ArrowLeft size={16} color={colors.mutedForeground} />
        <Text className="font-sans text-sm text-muted-foreground">Back</Text>
      </Pressable>

      <FadeUp delay={0}>
        <View className="mt-6 flex-row items-start gap-3">
          <DivineGradient style={[{ width: 48, height: 48, borderRadius: 16, alignItems: "center", justifyContent: "center" }, shadows.divine]}>
            <NotebookPen size={20} color={colors.primaryForeground} />
          </DivineGradient>
          <View>
            <Text className="font-serif text-3xl text-foreground">Prayer Journal</Text>
            <Text className="mt-1 font-sans text-xs text-muted-foreground">Write it. Release it. Watch Him answer.</Text>
          </View>
        </View>
      </FadeUp>

      <FadeUp delay={60}>
        <View className="mt-6 flex-row gap-2">
          <Stat value={total.toString()} label="Total" />
          <Stat value={answered.toString()} label="Answered" />
          <Stat value={total ? `${Math.round((answered / total) * 100)}%` : "—"} label="Faithfulness" />
        </View>
      </FadeUp>

      <FadeUp delay={120}>
        <GlassCard style={{ marginTop: 24, padding: 16 }}>
          <TextInput
            value={text}
            onChangeText={setText}
            multiline
            numberOfLines={3}
            placeholder="What are you bringing to God today?"
            placeholderTextColor="rgba(190,182,169,0.6)"
            className="font-sans text-base text-foreground"
            style={{ textAlignVertical: "top", minHeight: 64 }}
          />
          <View className="mt-2 flex-row items-center justify-between">
            <Text className="flex-1 font-sans text-[11px] text-muted-foreground">
              {isPremium ? "Unlimited journal entries" : `${Math.max(0, FREE_LIMIT - total)} free entries left`}
            </Text>
            <Pressable
              onPress={submit}
              disabled={!text.trim()}
              className="overflow-hidden rounded-xl active:scale-95"
              style={{ opacity: text.trim() ? 1 : 0.5 }}
            >
              <DivineGradient style={{ flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 16, paddingVertical: 8 }}>
                <Plus size={14} color={colors.primaryForeground} />
                <Text className="font-sans text-xs font-semibold text-primary-foreground">Save prayer</Text>
              </DivineGradient>
            </Pressable>
          </View>
        </GlassCard>
      </FadeUp>

      {lockedOut && (
        <FadeUp delay={0}>
          <Pressable onPress={() => setPaywall(true)} className="mt-4 flex-row items-center justify-between rounded-2xl border border-primary/40 bg-primary/5 p-4 active:scale-[0.99]">
            <View className="flex-row items-center gap-3">
              <Crown size={20} color={colors.primary} />
              <View>
                <Text className="font-sans text-sm font-semibold text-foreground">Unlock unlimited journaling</Text>
                <Text className="font-sans text-xs text-muted-foreground">Keep every prayer. Track every answer.</Text>
              </View>
            </View>
            <Sparkles size={16} color={colors.primary} />
          </Pressable>
        </FadeUp>
      )}

      <View className="mt-6 gap-2">
        {entries.length === 0 && (
          <GlassCard style={{ padding: 32, alignItems: "center" }}>
            <Text className="font-serif text-base text-foreground">Your first prayer is waiting.</Text>
            <Text className="mt-1 font-sans text-xs text-muted-foreground">Begin with whatever is on your heart.</Text>
          </GlassCard>
        )}
        {entries.map((e) => (
          <GlassCard key={e.id} style={{ padding: 16, borderColor: e.answered ? colors.primary : undefined }}>
            <View className="flex-row items-start justify-between gap-3">
              <Text className={`flex-1 font-sans text-sm leading-relaxed ${e.answered ? "text-muted-foreground line-through" : "text-foreground"}`}>{e.text}</Text>
              <Pressable onPress={() => remove(e.id)} className="-m-2.5 h-11 w-11 items-center justify-center active:scale-90" hitSlop={4}>
                <Trash2 size={16} color={colors.mutedForeground} />
              </Pressable>
            </View>
            <View className="mt-3 flex-row items-center justify-between">
              <Text className="font-sans text-[10px] uppercase tracking-wider text-muted-foreground">
                {new Date(e.createdAt).toLocaleDateString()}
                {e.answered && e.answeredAt && ` · answered ${new Date(e.answeredAt).toLocaleDateString()}`}
              </Text>
              <Pressable
                onPress={() => toggleAnswered(e.id)}
                className={`flex-row items-center gap-1.5 overflow-hidden rounded-full ${e.answered ? "" : "border border-border px-3 py-1"}`}
              >
                {e.answered ? (
                  <DivineGradient style={{ flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 12, paddingVertical: 4 }}>
                    <Check size={12} color={colors.primaryForeground} />
                    <Text className="font-sans text-[11px] font-medium text-primary-foreground">Answered</Text>
                  </DivineGradient>
                ) : (
                  <>
                    <Check size={12} color={colors.mutedForeground} />
                    <Text className="font-sans text-[11px] font-medium text-muted-foreground">Mark answered</Text>
                  </>
                )}
              </Pressable>
            </View>
          </GlassCard>
        ))}
      </View>

      <PaywallSheet open={paywall} onClose={() => setPaywall(false)} title="Unlimited prayer journal" highlight="Keep every prayer. Track every answer." />
    </ScrollView>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <View className="flex-1">
      <GlassCard style={{ alignItems: "center", paddingVertical: 12 }}>
        <Text className="font-serif text-2xl text-foreground">{value}</Text>
        <Text className="font-sans text-[10px] uppercase tracking-wider text-muted-foreground">{label}</Text>
      </GlassCard>
    </View>
  );
}
