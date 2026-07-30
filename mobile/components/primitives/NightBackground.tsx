import Svg, { Defs, RadialGradient, Rect, Stop } from "react-native-svg";
import { StyleSheet, View, useWindowDimensions } from "react-native";

// Ports body's --gradient-night:
// radial-gradient(ellipse at top, #161d37 0%, #04050d 70%).
// The base app screens sat on a flat bg-background color instead of this,
// which reads noticeably flatter/warmer than the web app's actual backdrop.
export function NightBackground() {
  const { width, height } = useWindowDimensions();
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Svg width={width} height={height}>
        <Defs>
          <RadialGradient id="night" cx="50%" cy="0%" r="85%" gradientUnits="objectBoundingBox">
            <Stop offset="0%" stopColor="#161d37" stopOpacity={1} />
            <Stop offset="70%" stopColor="#04050d" stopOpacity={1} />
            <Stop offset="100%" stopColor="#04050d" stopOpacity={1} />
          </RadialGradient>
        </Defs>
        <Rect width={width} height={height} fill="url(#night)" />
      </Svg>
    </View>
  );
}
