import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from "react-native-reanimated";

type Percent = `${number}%`;
type Dot = { left: Percent; top: Percent; size: number; opacity: number };

// Ports .particles: 6 soft divine-colored dots that drift slowly, matching
// the two ::before/::after layers' positions, sizes, and opacities.
const LAYER_A: Dot[] = [
  { left: "20%", top: "30%", size: 4, opacity: 0.6 },
  { left: "60%", top: "70%", size: 2, opacity: 0.8 },
  { left: "80%", top: "20%", size: 3, opacity: 0.5 },
];
const LAYER_B: Dot[] = [
  { left: "40%", top: "80%", size: 2, opacity: 0.7 },
  { left: "90%", top: "60%", size: 4, opacity: 0.4 },
  { left: "10%", top: "50%", size: 2, opacity: 0.6 },
];

function FloatDot({ dot, duration, reverse }: { dot: Dot; duration: number; reverse?: boolean }) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withRepeat(
      withTiming(1, { duration: duration / 2, easing: Easing.inOut(Easing.ease) }),
      -1,
      true,
    );
  }, [duration, progress]);

  const style = useAnimatedStyle(() => {
    const dir = reverse ? -1 : 1;
    return {
      transform: [
        { translateY: progress.value * -20 * dir },
        { translateX: progress.value * 10 * dir },
      ],
    };
  });

  return (
    <Animated.View
      style={[
        style,
        {
          position: "absolute",
          left: dot.left,
          top: dot.top,
          width: dot.size,
          height: dot.size,
          borderRadius: dot.size,
          backgroundColor: "#ffdf6d",
          opacity: dot.opacity,
        },
      ]}
    />
  );
}

export function Particles() {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {LAYER_A.map((dot, i) => (
        <FloatDot key={`a-${i}`} dot={dot} duration={20000} />
      ))}
      {LAYER_B.map((dot, i) => (
        <FloatDot key={`b-${i}`} dot={dot} duration={30000} reverse />
      ))}
    </View>
  );
}
