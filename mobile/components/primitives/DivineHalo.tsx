import { useEffect } from "react";
import { StyleSheet, View, type ViewProps } from "react-native";
import Svg, { Circle, Defs, RadialGradient, Stop } from "react-native-svg";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from "react-native-reanimated";

// Ports .divine-halo: a pulsing radial glow behind an element
// (radial-gradient(circle at center, primary/35% 0%, transparent 70%)).
// A true SVG radial gradient is used instead of expo-linear-gradient's
// LinearGradient, since a linear gradient inside a circle still washes
// across in one direction and reads as a hard-edged band, not a soft glow
// that fades evenly outward from the center. Wrap the glowing element as
// `children`.
const SIZE = 200;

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
        <Svg width="100%" height="100%" viewBox={`0 0 ${SIZE} ${SIZE}`}>
          <Defs>
            <RadialGradient id="halo" cx="50%" cy="50%" r="50%">
              <Stop offset="0%" stopColor="#fbc044" stopOpacity={0.35} />
              <Stop offset="70%" stopColor="#fbc044" stopOpacity={0} />
              <Stop offset="100%" stopColor="#fbc044" stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Circle cx={SIZE / 2} cy={SIZE / 2} r={SIZE / 2} fill="url(#halo)" />
        </Svg>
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
  },
});
