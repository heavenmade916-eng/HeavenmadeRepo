import { useEffect, useState } from "react";
import { ActivityIndicator, Modal, Pressable, ScrollView, Text, View, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BlurView } from "expo-blur";
import { Check, Crown, Sparkles, X } from "lucide-react-native";
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import type { PurchasesPackage } from "react-native-purchases";
import { DivineGradient } from "@/components/primitives/DivineGradient";
import { GlowOrb } from "@/components/primitives/GlowOrb";
import { usePremium } from "@/lib/store";
import { fetchCurrentOffering } from "@/lib/purchases";
import { toast } from "@/lib/toast";
import { colors, shadows } from "@/lib/theme";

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
  const { purchase, restore, purchasesAvailable } = usePremium();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const progress = useSharedValue(0);

  const [yearlyPkg, setYearlyPkg] = useState<PurchasesPackage | null>(null);
  const [monthlyPkg, setMonthlyPkg] = useState<PurchasesPackage | null>(null);
  const [plan, setPlan] = useState<"monthly" | "yearly">("yearly");
  const [purchasing, setPurchasing] = useState(false);
  const [restoring, setRestoring] = useState(false);

  useEffect(() => {
    progress.value = withTiming(open ? 1 : 0, { duration: 350 });
  }, [open, progress]);

  useEffect(() => {
    if (!open || !purchasesAvailable) return;
    fetchCurrentOffering().then((offering) => {
      setYearlyPkg(offering?.annual ?? null);
      setMonthlyPkg(offering?.monthly ?? null);
    });
  }, [open, purchasesAvailable]);

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: (1 - progress.value) * 40 }],
    opacity: progress.value,
  }));

  async function handleStartTrial() {
    const pkg = plan === "yearly" ? yearlyPkg : monthlyPkg;
    if (!pkg) {
      toast.error("Subscriptions aren't available right now — please try again shortly.");
      return;
    }
    setPurchasing(true);
    try {
      await purchase(pkg);
      onClose();
    } catch (err) {
      const userCancelled = (err as { userCancelled?: boolean })?.userCancelled;
      if (!userCancelled) toast.error("Purchase couldn't be completed. Please try again.");
    } finally {
      setPurchasing(false);
    }
  }

  async function handleRestore() {
    setRestoring(true);
    try {
      await restore();
      toast.success("Purchases restored");
      onClose();
    } catch {
      toast.error("Nothing to restore on this account.");
    } finally {
      setRestoring(false);
    }
  }

  const yearlyPrice = yearlyPkg?.product.priceString ?? "$49.99/year";
  const yearlyPerMonth = yearlyPkg?.product.pricePerMonthString ?? "$4.16/mo";
  const monthlyPrice = monthlyPkg?.product.priceString ?? "$9.99/mo";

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
                <View className="relative p-6 pt-7" style={{ overflow: "hidden" }}>
                  <GlowOrb size={224} opacity={0.25} style={{ position: "absolute", right: -64, top: -64 }} />
                  <GlowOrb size={160} opacity={0.2} style={{ position: "absolute", left: -40, bottom: 0 }} />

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
                        <DivineGradient style={{ marginTop: 2, height: 20, width: 20, borderRadius: 999, alignItems: "center", justifyContent: "center" }}>
                          <Check size={12} color={colors.primaryForeground} strokeWidth={3} />
                        </DivineGradient>
                        <Text className="flex-1 font-sans text-sm leading-snug text-foreground">{b}</Text>
                      </View>
                    ))}
                  </View>

                  <View className="mt-6 flex-row gap-2">
                    <Pressable
                      onPress={() => setPlan("yearly")}
                      className={`flex-1 rounded-2xl border p-4 ${plan === "yearly" ? "border-primary bg-primary/10" : "border-primary/30 bg-primary/5"}`}
                    >
                      <Text className="font-sans text-xs uppercase tracking-wider text-muted-foreground">Yearly</Text>
                      <Text className="mt-1 font-serif text-2xl font-bold text-foreground">
                        {yearlyPerMonth}
                        {yearlyPkg && <Text className="font-sans text-sm text-muted-foreground">/mo</Text>}
                      </Text>
                      <Text className="mt-0.5 font-sans text-[11px] text-muted-foreground">Billed annually at {yearlyPrice}</Text>
                      <Text className="mt-1 font-sans text-[11px] font-semibold text-primary">Save 58%</Text>
                    </Pressable>
                    <Pressable
                      onPress={() => setPlan("monthly")}
                      className={`flex-1 rounded-2xl border p-4 ${plan === "monthly" ? "border-primary bg-primary/10" : "border-border bg-background/40"}`}
                    >
                      <Text className="font-sans text-xs uppercase tracking-wider text-muted-foreground">Monthly</Text>
                      <Text className="mt-1 font-serif text-xl text-foreground">{monthlyPrice}</Text>
                    </Pressable>
                  </View>

                  <Pressable onPress={handleStartTrial} disabled={purchasing} className="active:scale-[0.99]" style={{ opacity: purchasing ? 0.7 : 1 }}>
                    <DivineGradient
                      style={[{ marginTop: 16, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, borderRadius: 16, paddingVertical: 16 }, shadows.divine]}
                    >
                      {purchasing ? <ActivityIndicator color={colors.primaryForeground} /> : <Sparkles size={16} color={colors.primaryForeground} />}
                      <Text className="font-sans text-sm font-semibold text-primary-foreground">Start 7-day free trial</Text>
                    </DivineGradient>
                  </Pressable>
                  <Text className="mt-2 text-center font-sans text-[10px] leading-relaxed text-muted-foreground">
                    No payment today.{"\n"}Then {plan === "yearly" ? yearlyPrice : monthlyPrice} after your 7-day free trial.{"\n"}Cancel anytime.
                  </Text>
                  <Pressable
                    onPress={handleRestore}
                    disabled={restoring}
                    className="mt-4 items-center rounded-2xl border border-border bg-background/40 py-3 active:scale-[0.99]"
                  >
                    <Text className="font-sans text-xs text-muted-foreground">{restoring ? "Restoring…" : "Restore purchase"}</Text>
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
