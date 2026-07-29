import { useEffect } from "react";
import { Modal, Pressable, ScrollView, Text, View, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BlurView } from "expo-blur";
import { Check, Crown, Sparkles, X } from "lucide-react-native";
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { DivineGradient } from "@/components/primitives/DivineGradient";
import { usePremium } from "@/lib/store";
import { colors } from "@/lib/theme";

const benefits = [
  "Unlimited AI Christian Coach",
  "10 mood reloads per day",
  "All 30-day Faith Plans",
  "Voice prayers & audio narration",
  "Prayer Journal with answered tracking",
  "Verse wallpapers & shareables",
  "Personalized devotionals",
  "Sleep with God Premium",
];

export function PaywallSheet({
  open,
  onClose,
  title = "Unlock the full journey",
  highlight,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  highlight?: string;
}) {
  const { startTrial, subscribe } = usePremium();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(open ? 1 : 0, { duration: 350 });
  }, [open, progress]);

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: (1 - progress.value) * 40 }],
    opacity: progress.value,
  }));

  return (
    <Modal visible={open} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable className="flex-1 justify-end bg-black/70" onPress={onClose}>
        <BlurView intensity={20} tint="dark" style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }} />
        <Animated.View style={sheetStyle}>
          <Pressable onPress={(e) => e.stopPropagation()}>
            <View
              className="overflow-hidden rounded-t-3xl border border-primary/30 bg-card"
              style={{ maxHeight: height * 0.92 }}
            >
              <ScrollView bounces={false} contentContainerStyle={{ paddingBottom: Math.max(24, insets.bottom) }}>
                <View className="relative p-6 pt-7">
                  <Pressable
                    onPress={onClose}
                    className="absolute right-4 top-4 z-10 h-11 w-11 items-center justify-center rounded-full bg-background/60 active:scale-90"
                    hitSlop={8}
                  >
                    <X size={16} color={colors.mutedForeground} />
                  </Pressable>

                  <DivineGradient
                    style={{ flexDirection: "row", alignItems: "center", gap: 6, alignSelf: "flex-start", borderRadius: 999, paddingHorizontal: 12, paddingVertical: 4 }}
                  >
                    <Crown size={12} color={colors.primaryForeground} />
                    <Text className="font-sans text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
                      HeavenMade+
                    </Text>
                  </DivineGradient>

                  <Text className="mt-4 font-serif text-3xl leading-tight text-foreground">{title}</Text>
                  {highlight && <Text className="mt-2 font-sans text-sm text-primary/90">{highlight}</Text>}

                  <View className="mt-5 gap-2">
                    {benefits.map((b) => (
                      <View key={b} className="flex-row items-start gap-2.5">
                        <View className="mt-0.5 h-5 w-5 items-center justify-center rounded-full bg-primary">
                          <Check size={12} color={colors.primaryForeground} strokeWidth={3} />
                        </View>
                        <Text className="flex-1 font-sans text-sm leading-snug text-foreground">{b}</Text>
                      </View>
                    ))}
                  </View>

                  <View className="mt-6 flex-row items-baseline justify-between rounded-2xl border border-primary/30 bg-primary/5 p-4">
                    <View>
                      <Text className="font-sans text-xs uppercase tracking-wider text-muted-foreground">Yearly</Text>
                      <Text className="font-serif text-2xl font-bold text-foreground">
                        $4.16<Text className="font-sans text-sm text-muted-foreground">/mo</Text>
                      </Text>
                      <Text className="font-sans text-[11px] text-muted-foreground">Billed annually at $49.99/year</Text>
                      <Text className="font-sans text-[11px] font-semibold text-primary">Save 58%</Text>
                    </View>
                    <View className="items-end opacity-70">
                      <Text className="font-sans text-xs uppercase tracking-wider text-muted-foreground">Monthly</Text>
                      <Text className="font-serif text-xl text-foreground">
                        $9.99<Text className="font-sans text-sm text-muted-foreground">/mo</Text>
                      </Text>
                    </View>
                  </View>

                  <Pressable
                    onPress={() => {
                      startTrial();
                      onClose();
                    }}
                    className="active:scale-[0.99]"
                  >
                    <DivineGradient
                      style={{ marginTop: 16, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, borderRadius: 16, paddingVertical: 16 }}
                    >
                      <Sparkles size={16} color={colors.primaryForeground} />
                      <Text className="font-sans text-sm font-semibold text-primary-foreground">Start 7-day free trial</Text>
                    </DivineGradient>
                  </Pressable>
                  <Pressable
                    onPress={() => {
                      subscribe();
                      onClose();
                    }}
                    className="mt-2 items-center rounded-2xl border border-border bg-background/40 py-3 active:scale-[0.99]"
                  >
                    <Text className="font-sans text-xs text-muted-foreground">Restore purchase</Text>
                  </Pressable>
                  <Text className="mt-3 text-center font-sans text-[10px] text-muted-foreground">
                    Cancel anytime · Auto-renews after trial · Faith-first, never spammed
                  </Text>
                </View>
              </ScrollView>
            </View>
          </Pressable>
        </Animated.View>
      </Pressable>
    </Modal>
  );
}
