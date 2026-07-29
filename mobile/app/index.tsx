import { Text, View } from "react-native";
import { DivineGradient } from "@/components/primitives/DivineGradient";
import { DivineHalo } from "@/components/primitives/DivineHalo";
import { FadeUp } from "@/components/primitives/FadeUp";
import { GlassCard } from "@/components/primitives/GlassCard";
import { GridBackground } from "@/components/primitives/GridBackground";
import { Particles } from "@/components/primitives/Particles";

export default function BootCheck() {
  return (
    <View className="flex-1 bg-background px-6 pt-16">
      <GridBackground />
      <Particles />

      <FadeUp>
        <Text className="font-serif text-4xl text-divine">HeavenMade</Text>
        <Text className="mt-2 font-sans text-xs text-muted-foreground">
          Scan this from Expo Go — early scaffold preview, real screens coming next.
        </Text>
      </FadeUp>

      <FadeUp delay={80}>
        <GlassCard style={{ marginTop: 24, padding: 20 }}>
          <Text className="font-serif text-lg text-foreground">Glass card primitive</Text>
          <Text className="mt-1 font-sans text-sm text-muted-foreground">
            Blur + gradient sheen + hairline border, matching .glass-card.
          </Text>
        </GlassCard>
      </FadeUp>

      <FadeUp delay={160}>
        <DivineHalo style={{ marginTop: 32, alignSelf: "center" }}>
          <DivineGradient style={{ width: 64, height: 64, borderRadius: 20, alignItems: "center", justifyContent: "center" }}>
            <Text className="text-2xl">✝</Text>
          </DivineGradient>
        </DivineHalo>
      </FadeUp>
    </View>
  );
}
