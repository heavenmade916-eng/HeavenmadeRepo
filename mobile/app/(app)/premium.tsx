import { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import type { PurchasesPackage } from "react-native-purchases";
import { Crown, Sparkles, Check, ArrowLeft, Infinity as InfIcon, Wand2, NotebookPen, Image as ImageIcon, Moon, Heart, BookOpen, X } from "lucide-react-native";
import { usePremium } from "@/lib/store";
import { fetchCurrentOffering } from "@/lib/purchases";
import { toast } from "@/lib/toast";
import { colors } from "@/lib/theme";
import { DivineGradient } from "@/components/primitives/DivineGradient";
import { DivineHalo } from "@/components/primitives/DivineHalo";
import { FadeUp } from "@/components/primitives/FadeUp";
import { GlassCard } from "@/components/primitives/GlassCard";

const features = [
  { icon: InfIcon, title: "Unlimited AI Coach", desc: "Endless faith-based conversations with memory." },
  { icon: Heart, title: "10 Mood Reloads / day", desc: "Fresh verses, prayers & reflections any time." },
  { icon: BookOpen, title: "All Faith Plans", desc: "30-day journeys for anxiety, purpose, healing, more." },
  { icon: Wand2, title: "Voice Prayers", desc: "Tap 'Pray for Me' and hear it spoken over you." },
  { icon: NotebookPen, title: "Prayer Journal", desc: "Track requests, mark answered, see God move." },
  { icon: ImageIcon, title: "Verse Wallpapers", desc: "Lock-screen & story-ready shareables." },
  { icon: Moon, title: "Sleep with God+", desc: "Night devotionals, guided reflections & audio." },
];

type PlanChoice = "monthly" | "yearly";

export default function PremiumPage() {
  const { isPremium, purchase, manageSubscription, purchasesAvailable, trialEndsAt } = usePremium();
  const [plan, setPlan] = useState<PlanChoice>("yearly");
  const [yearlyPkg, setYearlyPkg] = useState<PurchasesPackage | null>(null);
  const [monthlyPkg, setMonthlyPkg] = useState<PurchasesPackage | null>(null);
  const [purchasing, setPurchasing] = useState(false);

  useEffect(() => {
    if (!purchasesAvailable) return;
    fetchCurrentOffering().then((offering) => {
      setYearlyPkg(offering?.annual ?? null);
      setMonthlyPkg(offering?.monthly ?? null);
    });
  }, [purchasesAvailable]);

  const yearlyPrice = yearlyPkg?.product.priceString ?? "$49.99/year";
  const yearlyPerMonth = yearlyPkg?.product.pricePerMonthString ?? "$4.16/mo";
  const monthlyPrice = monthlyPkg?.product.priceString ?? "$9.99";

  async function handlePurchase() {
    const pkg = plan === "yearly" ? yearlyPkg : monthlyPkg;
    if (!pkg) {
      toast.error("Subscriptions aren't available right now — please try again shortly.");
      return;
    }
    setPurchasing(true);
    try {
      await purchase(pkg);
    } catch (err) {
      const userCancelled = (err as { userCancelled?: boolean })?.userCancelled;
      if (!userCancelled) toast.error("Purchase couldn't be completed. Please try again.");
    } finally {
      setPurchasing(false);
    }
  }

  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 40, paddingBottom: 128 }}>
      <Pressable onPress={() => router.push("/profile")} className="flex-row items-center gap-2 self-start">
        <ArrowLeft size={16} color={colors.mutedForeground} />
        <Text className="font-sans text-sm text-muted-foreground">Back</Text>
      </Pressable>

      <FadeUp delay={0}>
        <GlassCard style={{ marginTop: 24, padding: 28, borderColor: "rgba(251,192,68,0.3)" }}>
          <DivineHalo style={{ alignSelf: "flex-start" }}>
            <DivineGradient style={{ width: 56, height: 56, borderRadius: 20, alignItems: "center", justifyContent: "center" }}>
              <Crown size={28} color={colors.primaryForeground} />
            </DivineGradient>
          </DivineHalo>
          <Text className="mt-4 font-serif text-4xl leading-tight text-foreground">HeavenMade+</Text>
          <Text className="mt-2 font-sans text-sm text-muted-foreground">A premium space for deeper faith. No noise. Just you and God.</Text>
        </GlassCard>
      </FadeUp>

      {isPremium && (
        <FadeUp delay={40}>
          <GlassCard style={{ marginTop: 16, padding: 16 }}>
            <View className="flex-row items-center gap-3">
              <View className="h-10 w-10 items-center justify-center rounded-xl bg-primary">
                <Check size={20} color={colors.primaryForeground} strokeWidth={3} />
              </View>
              <View className="flex-1">
                <Text className="font-sans text-sm font-semibold text-foreground">{trialEndsAt ? "Free trial active" : "You're a member"}</Text>
                <Text className="font-sans text-xs text-muted-foreground">
                  {trialEndsAt ? `Trial ends ${new Date(trialEndsAt).toLocaleDateString()}` : "Thank you for supporting HeavenMade"}
                </Text>
              </View>
            </View>
            <Pressable onPress={manageSubscription} className="mt-3 flex-row items-center justify-center gap-2 rounded-xl border border-border bg-background/40 py-3 active:scale-[0.99]">
              <X size={16} color={colors.foreground} />
              <Text className="font-sans text-sm text-foreground">Manage membership</Text>
            </Pressable>
          </GlassCard>
        </FadeUp>
      )}

      <FadeUp delay={60}>
        <View className="mt-6 gap-2">
          {features.map((f, i) => (
            <GlassCard key={i} style={{ padding: 16, flexDirection: "row", gap: 12, alignItems: "flex-start" }}>
              <View className="h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10">
                <f.icon size={20} color={colors.primary} />
              </View>
              <View className="flex-1">
                <Text className="font-sans text-sm font-semibold text-foreground">{f.title}</Text>
                <Text className="mt-0.5 font-sans text-xs text-muted-foreground">{f.desc}</Text>
              </View>
            </GlassCard>
          ))}
        </View>
      </FadeUp>

      {!isPremium && (
        <FadeUp delay={120}>
          <View className="mt-6 flex-row gap-3">
            <PlanCard label="Yearly" price={yearlyPerMonth} sub={`Billed annually at ${yearlyPrice}`} savings="Save 58%" highlight selected={plan === "yearly"} onPress={() => setPlan("yearly")} />
            <PlanCard label="Monthly" price={monthlyPrice} sub="billed monthly" selected={plan === "monthly"} onPress={() => setPlan("monthly")} />
          </View>

          <Pressable onPress={handlePurchase} disabled={purchasing} className="mt-5 active:scale-[0.99]" style={{ opacity: purchasing ? 0.7 : 1 }}>
            <DivineGradient style={{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, borderRadius: 16, paddingVertical: 16 }}>
              {purchasing ? <ActivityIndicator color={colors.primaryForeground} /> : <Sparkles size={16} color={colors.primaryForeground} />}
              <Text className="font-sans font-semibold text-primary-foreground">Start 7-day free trial</Text>
            </DivineGradient>
          </Pressable>
          <Text className="mt-2 text-center font-sans text-[10px] leading-relaxed text-muted-foreground">
            No payment today.{"\n"}Then {plan === "yearly" ? yearlyPrice : monthlyPrice} after your 7-day free trial.{"\n"}Cancel anytime.
          </Text>

          <Pressable onPress={handlePurchase} disabled={purchasing} className="mt-3 items-center rounded-2xl border border-primary/40 bg-background/40 py-3 active:scale-[0.99]">
            <Text className="font-sans text-sm font-medium text-foreground">Subscribe now — {plan === "yearly" ? yearlyPrice : `${monthlyPrice}/mo`}</Text>
          </Pressable>
          <Text className="mt-3 text-center font-sans text-[10px] text-muted-foreground">Cancel anytime</Text>
        </FadeUp>
      )}
    </ScrollView>
  );
}

function PlanCard({
  label,
  price,
  sub,
  savings,
  highlight,
  selected,
  onPress,
}: {
  label: string;
  price: string;
  sub: string;
  savings?: string;
  highlight?: boolean;
  selected?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      className={`relative flex-1 rounded-2xl border p-4 ${
        selected ? "border-primary bg-primary/10" : highlight ? "border-primary/60 bg-primary/5" : "border-border bg-background/40"
      }`}
    >
      {highlight && (
        <View className="absolute right-2 top-2 rounded-full bg-primary px-2 py-0.5">
          <Text className="font-sans text-[9px] font-bold uppercase tracking-wider text-primary-foreground">Best</Text>
        </View>
      )}
      <Text className="font-sans text-xs uppercase tracking-wider text-muted-foreground">{label}</Text>
      <Text className="mt-1 font-serif text-2xl text-foreground">{price}</Text>
      <Text className="mt-0.5 font-sans text-[11px] text-primary">{sub}</Text>
      {savings && <Text className="mt-1 font-sans text-[11px] font-semibold text-primary/90">{savings}</Text>}
    </Pressable>
  );
}
