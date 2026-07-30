import { Crown, Lock } from "lucide-react-native";
import { Text, View } from "react-native";
import { DivineGradient } from "@/components/primitives/DivineGradient";
import { colors } from "@/lib/theme";

export function PremiumChip({ small }: { small?: boolean }) {
  return (
    <DivineGradient
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        borderRadius: 999,
        paddingHorizontal: small ? 6 : 8,
        paddingVertical: small ? 2 : 3,
        alignSelf: "flex-start",
      }}
    >
      <Crown size={small ? 10 : 12} color={colors.primaryForeground} />
      <Text
        className="font-sans font-semibold uppercase tracking-wider text-primary-foreground"
        style={{ fontSize: small ? 9 : 10 }}
      >
        Plus
      </Text>
    </DivineGradient>
  );
}

export function LockChip() {
  return (
    <View className="flex-row items-center gap-1 self-start rounded-full border border-primary/40 bg-primary/10 px-2 py-0.5">
      <Lock size={10} color={colors.primary} />
      <Text className="font-sans text-[10px] font-semibold uppercase tracking-wider text-primary">Locked</Text>
    </View>
  );
}
