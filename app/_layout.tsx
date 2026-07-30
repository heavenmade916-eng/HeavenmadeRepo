import "@/global.css";
import "react-native-get-random-values";
import "react-native-url-polyfill/auto";

import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useFonts } from "expo-font";
import { Fraunces_500Medium, Fraunces_600SemiBold } from "@expo-google-fonts/fraunces";
import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold } from "@expo-google-fonts/inter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import * as SplashScreen from "expo-splash-screen";
import Toast from "react-native-toast-message";
import { View } from "react-native";
import { supabase } from "@/lib/supabase/client";
import { hydrateStore } from "@/lib/kv";
import { configurePurchases, isPurchasesAvailable } from "@/lib/purchases";
import Purchases from "react-native-purchases";

SplashScreen.preventAutoHideAsync().catch(() => {});

const queryClient = new QueryClient();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Fraunces_500Medium,
    Fraunces_600SemiBold,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });
  const [storeHydrated, setStoreHydrated] = useState(false);

  useEffect(() => {
    hydrateStore().finally(() => setStoreHydrated(true));
  }, []);

  const ready = fontsLoaded && storeHydrated;

  useEffect(() => {
    if (ready) SplashScreen.hideAsync().catch(() => {});
  }, [ready]);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => configurePurchases(data.user?.id));

    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
      if (event !== "SIGNED_OUT") queryClient.invalidateQueries();
      // Rebind RevenueCat's app user id whenever the signed-in Supabase user
      // changes, so purchase/entitlement history stays scoped correctly.
      if (event === "SIGNED_IN" && session?.user.id && isPurchasesAvailable()) {
        Purchases.logIn(session.user.id).catch(() => {});
      }
    });
    return () => data.subscription.unsubscribe();
  }, []);

  if (!ready) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <View style={{ flex: 1, backgroundColor: "#090d18" }}>
            <StatusBar style="light" />
            <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: "#090d18" } }} />
          </View>
          <Toast />
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
