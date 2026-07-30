import { Phone, MessageCircle } from "lucide-react-native";
import { Linking, Pressable, Text, View } from "react-native";
import { colors } from "@/lib/theme";

// Minimal crisis-escalation path (US-based, matching the app's USD pricing).
// Required by docs/FAITH_PLANS_BRIEF.md section 9 for any content touching
// despair/hopelessness, and explicitly for Healing from Heartbreak (section 8).
// This does not replace professional care — it's a visible, low-friction
// bridge to it, shown inline wherever grief content could tip into crisis.
export function CrisisResource({ compact = false }: { compact?: boolean }) {
  return (
    <View className={`rounded-2xl border border-primary/30 bg-primary/5 ${compact ? "p-3" : "p-4"}`}>
      <Text className="font-sans text-xs font-semibold text-primary">
        If this feels like more than grief — if you're thinking about harming yourself — please reach out now.
      </Text>
      <View className="mt-2 gap-1.5">
        <Pressable onPress={() => Linking.openURL("tel:988")} className="flex-row items-center gap-1.5">
          <Phone size={12} color={colors.mutedForeground} />
          <Text className="font-sans text-xs text-muted-foreground">Call or text 988 — Suicide & Crisis Lifeline (US, 24/7)</Text>
        </Pressable>
        <Pressable onPress={() => Linking.openURL("sms:741741&body=HOME")} className="flex-row items-center gap-1.5">
          <MessageCircle size={12} color={colors.mutedForeground} />
          <Text className="font-sans text-xs text-muted-foreground">Text HOME to 741741 — Crisis Text Line</Text>
        </Pressable>
      </View>
      <Text className="mt-2 font-sans text-[11px] text-muted-foreground/70">
        This app is a companion, not a substitute for professional care.
      </Text>
    </View>
  );
}
