import { Home, Heart, MessageCircle, Award, User, type LucideIcon } from "lucide-react-native";
import { Pressable, Text, View, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Link, usePathname } from "expo-router";
import { GlassCard } from "@/components/primitives/GlassCard";
import { colors, gradients, shadows } from "@/lib/theme";

const items: { to: "/" | "/feelings" | "/coach" | "/plans" | "/profile"; label: string; icon: LucideIcon }[] = [
  { to: "/", label: "Home", icon: Home },
  { to: "/feelings", label: "Feel", icon: Heart },
  { to: "/coach", label: "Coach", icon: MessageCircle },
  { to: "/plans", label: "Premium", icon: Award },
  { to: "/profile", label: "Me", icon: User },
];

export function BottomNav() {
  const pathname = usePathname();
  const insets = useSafeAreaInsets();

  return (
    <View
      pointerEvents="box-none"
      style={[styles.wrap, { paddingBottom: Math.max(20, insets.bottom) }]}
    >
      <LinearGradient
        pointerEvents="none"
        colors={["transparent", "rgba(9,13,24,0.7)", "#090d18"]}
        style={styles.fade}
      />
      <GlassCard style={styles.bar}>
        <View className="flex-row items-center justify-around px-2 py-2">
          {items.map(({ to, label, icon: Icon }) => {
            const active = to === "/" ? pathname === "/" : pathname.startsWith(to);
            return (
              <Link key={to} href={to} asChild>
                <Pressable className="flex-1 items-center gap-1 rounded-xl py-1.5 active:scale-90">
                  <View
                    style={active ? { ...shadows.divine, transform: [{ scale: 1.05 }] } : undefined}
                    className="relative h-10 w-10 items-center justify-center rounded-2xl"
                  >
                    {active ? (
                      <LinearGradient
                        colors={gradients.divine}
                        locations={gradients.divineLocations}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={StyleSheet.absoluteFill}
                        className="rounded-2xl"
                      />
                    ) : null}
                    {active && (
                      <View
                        className="absolute -top-2 h-1 w-1 rounded-full bg-primary"
                        style={{ shadowColor: colors.primary, shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.9, shadowRadius: 4, elevation: 3 }}
                      />
                    )}
                    <Icon
                      size={19}
                      color={active ? colors.primaryForeground : colors.mutedForeground}
                      strokeWidth={active ? 2.3 : 1.7}
                    />
                  </View>
                  <Text className={`font-sans text-[10px] font-medium tracking-wide ${active ? "text-foreground" : "text-muted-foreground"}`}>
                    {label}
                  </Text>
                </Pressable>
              </Link>
            );
          })}
        </View>
      </GlassCard>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  fade: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 96,
  },
  bar: {
    maxWidth: 448,
    width: "100%",
    alignSelf: "center",
  },
});
