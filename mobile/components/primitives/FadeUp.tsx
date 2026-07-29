import { cssInterop } from "nativewind";
import { useEffect } from "react";
import type { ViewProps } from "react-native";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withTiming } from "react-native-reanimated";

cssInterop(Animated.View, { className: "style" });

// Ports .fade-up (opacity 0->1, translateY 16->0, 0.6s) + the inline
// `animationDelay` staggering used throughout every screen's sections.
export function FadeUp({ delay = 0, style, children, ...props }: ViewProps & { delay?: number; className?: string }) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withDelay(delay, withTiming(1, { duration: 600, easing: Easing.bezier(0.22, 1, 0.36, 1) }));
  }, [delay, progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateY: (1 - progress.value) * 16 }],
  }));

  return (
    <Animated.View style={[animatedStyle, style]} {...props}>
      {children}
    </Animated.View>
  );
}
