import { StyleSheet, View, useWindowDimensions } from "react-native";
import Svg, { Defs, Line, Mask, Pattern, RadialGradient, Rect, Stop } from "react-native-svg";

// Ports .grid-bg: a faint 48px gold grid, radially masked toward the edges.
// (The web version also drifts the grid 48px over 30s; that motion is purely
// decorative and skipped here to keep the background layer cheap to render.)
export function GridBackground() {
  const { width, height } = useWindowDimensions();
  const cell = 48;

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Svg width={width} height={height}>
        <Defs>
          <Pattern id="grid" width={cell} height={cell} patternUnits="userSpaceOnUse">
            <Line x1={0} y1={0} x2={cell} y2={0} stroke="rgba(251,192,68,0.16)" strokeWidth={1} />
            <Line x1={0} y1={0} x2={0} y2={cell} stroke="rgba(251,192,68,0.16)" strokeWidth={1} />
          </Pattern>
          <RadialGradient id="fadeGrad" cx="50%" cy="45%" r="75%">
            <Stop offset="0%" stopColor="#ffffff" stopOpacity={1} />
            <Stop offset="65%" stopColor="#ffffff" stopOpacity={1} />
            <Stop offset="100%" stopColor="#ffffff" stopOpacity={0.25} />
          </RadialGradient>
          <Mask id="fadeMask">
            <Rect width={width} height={height} fill="url(#fadeGrad)" />
          </Mask>
        </Defs>
        <Rect width={width} height={height} fill="url(#grid)" mask="url(#fadeMask)" />
      </Svg>
    </View>
  );
}
