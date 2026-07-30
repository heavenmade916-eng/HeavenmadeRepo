import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, View, type ViewProps } from "react-native";
import { colors, gradients, shadows } from "@/lib/theme";

// Ports .glass-card: translucent blurred sheen + hairline border + drop shadow.
// Split into an outer (shadow, not clipped) and inner (blur + gradient, clipped)
// View since RN can't combine overflow:hidden with a rendered shadow on iOS.
export function GlassCard({ style, children, className, ...props }: ViewProps & { className?: string }) {
  return (
    <View style={[shadows.glass, styles.shadowWrap]}>
      <View className={className} style={[styles.inner, style]} {...props}>
        <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.card }]} />
        <BlurView intensity={25} tint="dark" style={StyleSheet.absoluteFill} />
        <LinearGradient
          colors={gradients.card}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shadowWrap: {
    borderRadius: 24,
  },
  inner: {
    borderRadius: 24,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.border,
  },
});
