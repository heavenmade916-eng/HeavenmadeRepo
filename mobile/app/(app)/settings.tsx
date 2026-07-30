import { useEffect, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { Link, router } from "expo-router";
import { ArrowLeft, User, Crown, LogOut, Mail, CreditCard, Sparkles, Shield, Bell, Trash2, type LucideIcon } from "lucide-react-native";
import { supabase } from "@/lib/supabase/client";
import { usePremium } from "@/lib/store";
import { readKV, writeKV } from "@/lib/kv";
import { colors } from "@/lib/theme";
import { DivineGradient } from "@/components/primitives/DivineGradient";
import { FadeUp } from "@/components/primitives/FadeUp";
import { GlassCard } from "@/components/primitives/GlassCard";
import { DeleteAccountFlow } from "@/components/app/DeleteAccountFlow";

export default function SettingsPage() {
  const { isPremium, trialEndsAt, manageSubscription } = usePremium();
  const [email, setEmail] = useState("");
  const [notifications, setNotifications] = useState(() => readKV<string>("hm:notifications", "on") !== "off");
  const [deleteOpen, setDeleteOpen] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setEmail(data.user?.email ?? ""));
  }, []);

  const toggleNotifications = () => {
    setNotifications((n) => {
      const next = !n;
      writeKV("hm:notifications", next ? "on" : "off");
      return next;
    });
  };

  async function signOut() {
    await supabase.auth.signOut();
    router.replace("/auth");
  }

  const planLabel = isPremium
    ? trialEndsAt && new Date(trialEndsAt).getTime() > Date.now()
      ? `Free trial · ends ${new Date(trialEndsAt).toLocaleDateString()}`
      : "HeavenMade+ Member"
    : "Free plan";

  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 48, paddingBottom: 128 }}>
      <FadeUp delay={0}>
        <Link href="/profile" asChild>
          <Pressable className="flex-row items-center gap-2 self-start">
            <ArrowLeft size={16} color={colors.mutedForeground} />
            <Text className="font-sans text-sm text-muted-foreground">Profile</Text>
          </Pressable>
        </Link>

        <Text className="mt-4 font-serif text-3xl text-foreground">Settings</Text>
        <Text className="mt-1 font-sans text-sm text-muted-foreground">Account, subscription, and preferences.</Text>
      </FadeUp>

      <Section title="Account">
        <Row icon={Mail} label="Email" value={email || "—"} />
        <Row icon={User} label="Signed in as" value={email ? email.split("@")[0] : "friend"} />
      </Section>

      <Section title="Subscription">
        <Row icon={Crown} label="Current plan" value={planLabel} />
        {isPremium ? (
          <Pressable onPress={manageSubscription} className="active:scale-[0.99]">
            <GlassCard style={{ padding: 16, flexDirection: "row", alignItems: "center", gap: 12 }}>
              <View className="h-10 w-10 items-center justify-center rounded-xl bg-muted">
                <CreditCard size={16} color={colors.primary} />
              </View>
              <View className="flex-1">
                <Text className="font-sans text-sm font-medium text-foreground">Manage subscription</Text>
                <Text className="font-sans text-xs text-muted-foreground">Cancel or change plan in your device's App Store settings</Text>
              </View>
            </GlassCard>
          </Pressable>
        ) : (
          <Link href="/premium" asChild>
            <Pressable className="active:scale-[0.99]">
              <GlassCard style={{ padding: 16, flexDirection: "row", alignItems: "center", gap: 12 }}>
                <DivineGradient style={{ width: 40, height: 40, borderRadius: 12, alignItems: "center", justifyContent: "center" }}>
                  <Sparkles size={16} color={colors.primaryForeground} />
                </DivineGradient>
                <View className="flex-1">
                  <Text className="font-sans text-sm font-medium text-foreground">Upgrade to HeavenMade+</Text>
                  <Text className="font-sans text-xs text-muted-foreground">Unlock every premium feature</Text>
                </View>
                <Text className="text-muted-foreground">→</Text>
              </GlassCard>
            </Pressable>
          </Link>
        )}
      </Section>

      <Section title="Preferences">
        <Pressable onPress={toggleNotifications} className="active:scale-[0.99]">
          <GlassCard style={{ padding: 16, flexDirection: "row", alignItems: "center", gap: 12 }}>
            <View className="h-10 w-10 items-center justify-center rounded-xl bg-muted">
              <Bell size={16} color={colors.primary} />
            </View>
            <View className="flex-1">
              <Text className="font-sans text-sm font-medium text-foreground">Daily reminders</Text>
              <Text className="font-sans text-xs text-muted-foreground">Gentle nudges to spend time in the Word</Text>
            </View>
            <View className={`h-6 w-11 justify-center rounded-full ${notifications ? "bg-primary" : "bg-muted"}`}>
              <View
                className="h-5 w-5 rounded-full bg-white"
                style={{ marginLeft: notifications ? 22 : 2 }}
              />
            </View>
          </GlassCard>
        </Pressable>
        <Row icon={Shield} label="Privacy" value="Your notes & highlights are yours" />
      </Section>

      <Pressable onPress={signOut} className="mt-6 flex-row items-center justify-center gap-2 rounded-2xl border border-border bg-background/40 py-3 active:scale-[0.99]">
        <LogOut size={16} color={colors.mutedForeground} />
        <Text className="font-sans text-sm text-muted-foreground">Sign out</Text>
      </Pressable>

      <Pressable
        onPress={() => setDeleteOpen(true)}
        className="mb-4 mt-3 flex-row items-center justify-center gap-2 rounded-2xl border border-red-500/25 bg-red-500/5 py-3 active:scale-[0.99]"
      >
        <Trash2 size={16} color={colors.destructive} />
        <Text className="font-sans text-sm font-medium text-red-400">Delete Account</Text>
      </Pressable>

      <DeleteAccountFlow open={deleteOpen} onClose={() => setDeleteOpen(false)} isPremium={isPremium} />
    </ScrollView>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <FadeUp delay={0}>
      <View className="mt-6">
        <Text className="mb-2 font-sans text-[10px] uppercase tracking-wider text-primary">{title}</Text>
        <View className="gap-2">{children}</View>
      </View>
    </FadeUp>
  );
}

function Row({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <GlassCard style={{ padding: 16, flexDirection: "row", alignItems: "center", gap: 12 }}>
      <View className="h-10 w-10 items-center justify-center rounded-xl bg-muted">
        <Icon size={16} color={colors.primary} />
      </View>
      <View className="min-w-0 flex-1">
        <Text className="font-sans text-xs text-muted-foreground">{label}</Text>
        <Text numberOfLines={1} className="font-sans text-sm font-medium text-foreground">
          {value}
        </Text>
      </View>
    </GlassCard>
  );
}
