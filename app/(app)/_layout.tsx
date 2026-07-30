import { ActivityIndicator, View } from "react-native";
import { Redirect, Stack } from "expo-router";
import { BottomNav } from "@/components/app/BottomNav";
import { GridBackground } from "@/components/primitives/GridBackground";
import { NightBackground } from "@/components/primitives/NightBackground";
import { Particles } from "@/components/primitives/Particles";
import { useSession } from "@/lib/supabase/session";
import { colors } from "@/lib/theme";

export default function AuthedLayout() {
  const { session, loading } = useSession();

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator color={colors.mutedForeground} />
      </View>
    );
  }

  if (!session) return <Redirect href="/auth" />;

  return (
    <View className="flex-1 bg-background">
      <NightBackground />
      <GridBackground />
      <Particles />
      <View className="flex-1">
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: "transparent" } }} />
      </View>
      <BottomNav />
    </View>
  );
}
