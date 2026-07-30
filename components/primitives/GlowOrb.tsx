import Svg, { Circle, Defs, RadialGradient, Stop } from "react-native-svg";
import { View, type StyleProp, type ViewStyle } from "react-native";

type GlowOrbColor = "divine" | "amber";

// rgb() channels for each variant's dominant hue, used as the radial gradient's
// center color (fading to fully transparent at the edge).
const CHANNELS: Record<GlowOrbColor, string> = {
  divine: "251,192,68",
  amber: "251,191,36",
};

// Ports the web app's decorative corner orbs
// (`rounded-full bg-divine-gradient opacity-NN blur-3xl` / `blur-2xl`). RN has
// no filter:blur() for arbitrary shapes, so this uses a real SVG radial
// gradient (center color -> transparent) to reproduce the same soft ambient
// glow instead of a hard-edged flat circle.
export function GlowOrb({
  size,
  opacity = 1,
  color = "divine",
  style,
}: {
  size: number;
  opacity?: number;
  color?: GlowOrbColor;
  style?: StyleProp<ViewStyle>;
}) {
  const rgb = CHANNELS[color];
  const gradId = `glow-${color}-${size}-${opacity}`;
  return (
    <View pointerEvents="none" style={[{ width: size, height: size }, style]}>
      <Svg width={size} height={size}>
        <Defs>
          <RadialGradient id={gradId} cx="50%" cy="50%" r="50%">
            <Stop offset="0%" stopColor={`rgb(${rgb})`} stopOpacity={opacity} />
            <Stop offset="100%" stopColor={`rgb(${rgb})`} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Circle cx={size / 2} cy={size / 2} r={size / 2} fill={`url(#${gradId})`} />
      </Svg>
    </View>
  );
}
