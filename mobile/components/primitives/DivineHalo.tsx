import { useEffect } from "react";
import { StyleSheet, View, type ViewProps } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from "react-native-reanimated";
import { gradients } from "@/lib/theme";

// Ports .divine-halo: a pulsing radial glow behind an element (approximated
// with a linear gradient inside a large circle, since RN gradients are
// linear-only). Wrap the glowing element as `children`.
export function DivineHalo({ style, children, ...props }: ViewProps) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withRepeat(withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.ease) }), -1, true);
  }, [progress]);

  const glowStyle = useAnimatedStyle(() => ({
    opacity: 0.5 + progress.value * 0.3,
    transform: [{ scale: 1 + progress.value * 0.05 }],
  }));

  return (
    <View style={[styles.wrap, style]} {...props}>
      <Animated.View style={[styles.glow, glowStyle]} pointerEvents="none">
        <LinearGradient colors={gradients.glow} style={StyleSheet.absoluteFill} />
      </Animated.View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  glow: {
    position: "absolute",
    width: "180%",
    height: "180%",
    borderRadius: 9999,
  },
});
