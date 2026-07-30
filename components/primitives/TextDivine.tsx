import MaskedView from "@react-native-masked-view/masked-view";
import { LinearGradient } from "expo-linear-gradient";
import { Platform, Text, type TextProps } from "react-native";
import { colors, gradients } from "@/lib/theme";

// Ports .text-divine: gradient-filled headline text (gold -> brown).
//
// @react-native-masked-view's web implementation is a no-op stub (it
// renders only the mask element and silently drops the gradient), so on
// web this would otherwise render as unstyled black text. Native
// (iOS/Android) uses the real masking API and shows the true gradient
// fill; web falls back to a flat divine-gold color instead of invisible
// black-on-navy text.
export function TextDivine({ style, children, ...props }: TextProps) {
  if (Platform.OS === "web") {
    return (
      <Text style={[style, { color: colors.divine }]} {...props}>
        {children}
      </Text>
    );
  }

  return (
    <MaskedView maskElement={<Text style={style} {...props}>{children}</Text>}>
      <LinearGradient colors={gradients.divine} locations={gradients.divineLocations} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
        <Text style={[style, { opacity: 0 }]} {...props}>
          {children}
        </Text>
      </LinearGradient>
    </MaskedView>
  );
}
