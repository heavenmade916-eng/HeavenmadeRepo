import { useState } from "react";
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Mail, Sparkles } from "lucide-react-native";
import Svg, { Path } from "react-native-svg";
import * as WebBrowser from "expo-web-browser";
import { makeRedirectUri } from "expo-auth-session";

import { supabase } from "@/lib/supabase/client";
import { toast } from "@/lib/toast";
import { colors, shadows } from "@/lib/theme";
import { DivineGradient } from "@/components/primitives/DivineGradient";
import { DivineHalo } from "@/components/primitives/DivineHalo";
import { FadeUp } from "@/components/primitives/FadeUp";
import { GlassCard } from "@/components/primitives/GlassCard";
import { Particles } from "@/components/primitives/Particles";
import { TextDivine } from "@/components/primitives/TextDivine";

WebBrowser.maybeCompleteAuthSession();

const heroImg = require("@/assets/images/hero-heaven.jpg");

export default function AuthScreen() {
  const insets = useSafeAreaInsets();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleEmail() {
    setLoading(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        toast.success("Welcome to HeavenMade. Check your email to confirm.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.replace("/");
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    setLoading(true);
    try {
      const redirectTo = makeRedirectUri({ scheme: "heavenmade", path: "auth" });
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo, skipBrowserRedirect: true },
      });
      if (error || !data.url) throw error ?? new Error("Could not start Google sign-in");

      const result = await WebBrowser.openAuthSessionAsync(data.url, redirectTo);
      if (result.type !== "success" || !result.url) return;

      const code = new URL(result.url).searchParams.get("code");
      if (!code) throw new Error("Google sign-in did not return a code");

      const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);
      if (exchangeError) throw exchangeError;
      router.replace("/");
    } catch {
      toast.error("Google sign-in failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <View className="flex-1 bg-background">
      <Image source={heroImg} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.4 }} resizeMode="cover" />
      <LinearGradient
        colors={["rgba(9,13,24,0.6)", "rgba(9,13,24,0.8)", "#090d18"]}
        locations={[0, 0.5, 1]}
        style={{ position: "absolute", inset: 0 }}
      />
      <Particles />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1"
        style={{ paddingTop: insets.top + 24, paddingBottom: insets.bottom + 24, paddingHorizontal: 24 }}
      >
        <View className="flex-1 items-center justify-center">
          <FadeUp>
            <DivineHalo>
              <DivineGradient style={{ width: 64, height: 64, borderRadius: 24, alignItems: "center", justifyContent: "center" }}>
                <Sparkles size={32} color={colors.primaryForeground} strokeWidth={1.5} />
              </DivineGradient>
            </DivineHalo>
            <TextDivine style={{ marginTop: 24, textAlign: "center", fontFamily: "Fraunces_500Medium", fontSize: 48, lineHeight: 48 }}>
              HeavenMade
            </TextDivine>
            <Text className="mt-3 max-w-xs text-center font-sans text-sm leading-relaxed text-muted-foreground">
              Faith made beautiful. A sanctuary of prayer, Scripture, and peace — crafted for the moments that matter.
            </Text>
          </FadeUp>
        </View>

        <FadeUp delay={80}>
          <GlassCard style={{ padding: 24 }}>
            <View className="flex-row rounded-full bg-muted/50 p-1">
              <Pressable onPress={() => setMode("signin")} className="flex-1 items-center rounded-full py-2">
                {mode === "signin" ? (
                  <DivineGradient style={{ borderRadius: 999, paddingVertical: 8, width: "100%", alignItems: "center" }}>
                    <Text className="font-sans text-sm text-primary-foreground">Sign in</Text>
                  </DivineGradient>
                ) : (
                  <Text className="font-sans text-sm text-muted-foreground">Sign in</Text>
                )}
              </Pressable>
              <Pressable onPress={() => setMode("signup")} className="flex-1 items-center rounded-full py-2">
                {mode === "signup" ? (
                  <DivineGradient style={{ borderRadius: 999, paddingVertical: 8, width: "100%", alignItems: "center" }}>
                    <Text className="font-sans text-sm text-primary-foreground">Create account</Text>
                  </DivineGradient>
                ) : (
                  <Text className="font-sans text-sm text-muted-foreground">Create account</Text>
                )}
              </Pressable>
            </View>

            <View className="mt-4 gap-3">
              <View className="relative justify-center">
                <Mail size={16} color={colors.mutedForeground} style={{ position: "absolute", left: 16, zIndex: 1 }} />
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  placeholder="your@email.com"
                  placeholderTextColor="rgba(190,182,169,0.6)"
                  autoCapitalize="none"
                  autoCorrect={false}
                  keyboardType="email-address"
                  textContentType="emailAddress"
                  className="rounded-xl border border-border bg-background/40 py-3 pl-11 pr-4 font-sans text-base text-foreground"
                />
              </View>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Password"
                placeholderTextColor="rgba(190,182,169,0.6)"
                secureTextEntry
                textContentType="password"
                className="rounded-xl border border-border bg-background/40 px-4 py-3 font-sans text-base text-foreground"
              />
              <Pressable onPress={handleEmail} disabled={loading || !email || !password} className="active:scale-[0.98]">
                <DivineGradient
                  style={[
                    {
                      borderRadius: 12,
                      paddingVertical: 12,
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                      opacity: loading || !email || !password ? 0.6 : 1,
                    },
                    shadows.divine,
                  ]}
                >
                  {loading && <ActivityIndicator size="small" color={colors.primaryForeground} />}
                  <Text className="font-sans text-sm font-semibold text-primary-foreground">
                    {mode === "signup" ? "Begin your journey" : "Continue"}
                  </Text>
                </DivineGradient>
              </Pressable>
            </View>

            <View className="mt-4 flex-row items-center gap-3">
              <View className="h-px flex-1 bg-border" />
              <Text className="font-sans text-xs text-muted-foreground">or</Text>
              <View className="h-px flex-1 bg-border" />
            </View>

            <Pressable
              onPress={handleGoogle}
              disabled={loading}
              className="mt-4 flex-row items-center justify-center gap-3 rounded-xl border border-border bg-background/40 py-3 active:scale-[0.98]"
              style={{ opacity: loading ? 0.6 : 1 }}
            >
              <GoogleIcon />
              <Text className="font-sans text-sm font-medium text-foreground">Continue with Google</Text>
            </Pressable>
          </GlassCard>

          <Text className="mt-6 text-center font-sans text-xs text-muted-foreground/70">
            "Come to me, all you who are weary..." — Matthew 11:28
          </Text>
        </FadeUp>
      </KeyboardAvoidingView>
    </View>
  );
}

function GoogleIcon() {
  return (
    <Svg width={16} height={16} viewBox="0 0 24 24">
      <Path fill="#EA4335" d="M5.27 9.76A7.08 7.08 0 0 1 16.42 6.5l3.36-3.36A11.96 11.96 0 0 0 1.24 8.84l4.03 0.92Z" />
      <Path fill="#34A853" d="M16.04 18.01A7.4 7.4 0 0 1 12 19.1c-3.13 0-5.79-2.06-6.74-4.9l-4.04 0.93A11.96 11.96 0 0 0 12 24c2.93 0 5.59-1.05 7.69-2.79l-3.65-3.2Z" />
      <Path fill="#4A90E2" d="M19.69 21.21c2.19-2 3.43-5 3.43-8.46 0-0.69-0.07-1.36-0.18-2H12v4.26h6.32a5.6 5.6 0 0 1-2.28 3.79l3.65 3.2Z" />
      <Path fill="#FBBC05" d="M5.26 14.2A7.1 7.1 0 0 1 4.9 12c0-0.78 0.13-1.53 0.37-2.24L1.24 8.84a12.02 12.02 0 0 0 0 6.32l4.02-0.96Z" />
    </Svg>
  );
}
