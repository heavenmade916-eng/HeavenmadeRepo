import { cssInterop } from "nativewind";
import { LinearGradient, type LinearGradientProps } from "expo-linear-gradient";
import { gradients } from "@/lib/theme";

cssInterop(LinearGradient, { className: "style" });

// Ports .bg-divine-gradient: the gold -> amber -> brown 135deg gradient used
// on every primary CTA, icon badge, and progress fill.
export function DivineGradient({ style, children, ...props }: Omit<LinearGradientProps, "colors" | "locations" | "start" | "end">) {
  return (
    <LinearGradient
      colors={gradients.divine}
      locations={gradients.divineLocations}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={style}
      {...props}
    >
      {children}
    </LinearGradient>
  );
}
