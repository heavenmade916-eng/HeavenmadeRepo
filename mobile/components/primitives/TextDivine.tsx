import MaskedView from "@react-native-masked-view/masked-view";
import { LinearGradient } from "expo-linear-gradient";
import { Text, type TextProps } from "react-native";
import { gradients } from "@/lib/theme";

// Ports .text-divine: gradient-filled headline text (gold -> brown).
export function TextDivine({ style, children, ...props }: TextProps) {
  return (
    <MaskedView maskElement={<Text style={style} {...props}>{children}</Text>}>
      <LinearGradient colors={gradients.divine} locations={gradients.divineLocations} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
        <Text style={[style, { opacity: 0 }]} {...props}>
          {children}
        </Text>
      </LinearGradient>
    </MaskedView>
  );
}
