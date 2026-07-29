// Delete Account flow — Apple App Store Review Guideline 5.1.1(v) / Google
// Play equivalent: an app that supports account creation must offer in-app
// deletion that actually deletes the account, reachable from Settings,
// without unnecessary hoops. The reason survey is optional and skippable;
// "Continue" toward deletion is never blocked by it.
import { useEffect, useState } from "react";
import { ActivityIndicator, Modal, Pressable, ScrollView, Text, TextInput, View, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { AlertTriangle, Check, X } from "lucide-react-native";
import { supabase } from "@/lib/supabase/client";
import { clearAllLocalData } from "@/lib/store";
import { colors, shadows } from "@/lib/theme";
import { DivineGradient } from "@/components/primitives/DivineGradient";

type Step = "reason" | "context" | "confirm";

const REASONS: { id: string; label: string }[] = [
  { id: "dont-use", label: "I don't use HeavenMade anymore." },
  { id: "expensive", label: "The subscription is too expensive." },
  { id: "found-another", label: "I found another app." },
  { id: "technical", label: "I experienced technical issues." },
  { id: "not-found", label: "I couldn't find what I was looking for." },
  { id: "privacy", label: "I'm concerned about my privacy." },
  { id: "faith-changed", label: "My faith journey has changed." },
  { id: "other", label: "Other" },
];

export function DeleteAccountFlow({
  open,
  onClose,
  isPremium,
}: {
  open: boolean;
  onClose: () => void;
  isPremium: boolean;
}) {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const [step, setStep] = useState<Step>("reason");
  const [reasonId, setReasonId] = useState<string | null>(null);
  const [otherText, setOtherText] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setStep("reason");
    setReasonId(null);
    setOtherText("");
    setAgreed(false);
    setDeleting(false);
    setError(null);
  }, [open]);

  const reason = REASONS.find((r) => r.id === reasonId);

  async function handleDelete() {
    setDeleting(true);
    setError(null);
    try {
      const { error: fnError } = await supabase.functions.invoke("delete-account", {
        body: {
          reason: reason?.label,
          details: reasonId === "other" ? otherText.trim() || undefined : undefined,
        },
      });
      if (fnError) throw fnError;

      clearAllLocalData();
      await supabase.auth.signOut();
      onClose();
      router.replace("/auth");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setDeleting(false);
    }
  }

  function goPremium() {
    onClose();
    router.push("/premium");
  }
  function goCoach() {
    onClose();
    router.push("/coach");
  }

  return (
    <Modal visible={open} transparent animationType="fade" onRequestClose={() => !deleting && onClose()}>
      <Pressable className="flex-1 justify-end bg-black/70" onPress={() => !deleting && onClose()}>
        <Pressable onPress={(e) => e.stopPropagation()}>
          <View
            className="overflow-hidden rounded-t-3xl border border-red-500/20 bg-card"
            style={{ maxHeight: height * 0.92 }}
          >
            <ScrollView bounces={false} contentContainerStyle={{ paddingBottom: Math.max(24, insets.bottom) }}>
              <View className="relative p-6 pt-7">
                <Pressable
                  onPress={() => !deleting && onClose()}
                  className="absolute right-4 top-4 z-10 h-11 w-11 items-center justify-center rounded-full bg-background/60 active:scale-90"
                  hitSlop={8}
                >
                  <X size={16} color={colors.mutedForeground} />
                </Pressable>

                {step === "reason" && (
                  <ReasonScreen
                    reasonId={reasonId}
                    setReasonId={setReasonId}
                    otherText={otherText}
                    setOtherText={setOtherText}
                    onSkip={() => setStep("confirm")}
                    onContinue={() => setStep(reasonId ? "context" : "confirm")}
                  />
                )}

                {step === "context" && (
                  <ContextScreen
                    reasonId={reasonId}
                    onBack={() => setStep("reason")}
                    onKeepAccount={onClose}
                    onViewPlans={goPremium}
                    onReportIssue={goCoach}
                    onContinue={() => setStep("confirm")}
                  />
                )}

                {step === "confirm" && (
                  <ConfirmScreen
                    isPremium={isPremium}
                    agreed={agreed}
                    setAgreed={setAgreed}
                    deleting={deleting}
                    error={error}
                    onBack={() => setStep(reasonId ? "context" : "reason")}
                    onKeepAccount={onClose}
                    onDelete={handleDelete}
                  />
                )}
              </View>
            </ScrollView>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

function ReasonScreen({
  reasonId,
  setReasonId,
  otherText,
  setOtherText,
  onSkip,
  onContinue,
}: {
  reasonId: string | null;
  setReasonId: (id: string) => void;
  otherText: string;
  setOtherText: (v: string) => void;
  onSkip: () => void;
  onContinue: () => void;
}) {
  return (
    <View>
      <Text className="font-serif text-2xl leading-tight text-foreground">We're sad to see you go.</Text>
      <Text className="mt-3 font-sans text-sm leading-relaxed text-muted-foreground">
        Before you leave, we'd love to understand what made you decide to delete your account. Your
        feedback helps us improve HeavenMade for everyone. Answering is completely optional.
      </Text>

      <Text className="mt-6 font-sans text-xs font-semibold uppercase tracking-wider text-primary">
        Why are you deleting your account?
      </Text>
      <View className="mt-3 gap-2">
        {REASONS.map((r) => {
          const active = reasonId === r.id;
          return (
            <Pressable
              key={r.id}
              onPress={() => setReasonId(r.id)}
              className={`flex-row items-center gap-3 rounded-2xl border p-3.5 active:scale-[0.99] ${
                active ? "border-primary bg-primary/10" : "border-border bg-background/40"
              }`}
            >
              <View
                className={`h-4 w-4 items-center justify-center rounded-full border ${
                  active ? "border-primary bg-primary" : "border-muted-foreground/50"
                }`}
              >
                {active && <View className="h-1.5 w-1.5 rounded-full bg-primary-foreground" />}
              </View>
              <Text className={`flex-1 font-sans text-sm ${active ? "text-foreground" : "text-muted-foreground"}`}>
                {r.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {reasonId === "other" && (
        <TextInput
          value={otherText}
          onChangeText={setOtherText}
          multiline
          numberOfLines={3}
          placeholder="Tell us more (optional)"
          placeholderTextColor="rgba(190,182,169,0.6)"
          className="mt-3 rounded-2xl border border-border bg-background/40 p-3.5 font-sans text-base text-foreground"
          style={{ textAlignVertical: "top" }}
        />
      )}

      <Pressable
        onPress={onContinue}
        disabled={!reasonId}
        className="mt-6 active:scale-[0.99]"
        style={{ opacity: reasonId ? 1 : 0.4 }}
      >
        <DivineGradient style={[{ flexDirection: "row", alignItems: "center", justifyContent: "center", borderRadius: 16, paddingVertical: 16 }, shadows.divine]}>
          <Text className="font-sans text-sm font-semibold text-primary-foreground">Continue</Text>
        </DivineGradient>
      </Pressable>
      <Pressable onPress={onSkip} className="mt-3 items-center py-1">
        <Text className="font-sans text-xs text-muted-foreground">Skip and continue deleting my account</Text>
      </Pressable>
    </View>
  );
}

function ContextScreen({
  reasonId,
  onBack,
  onKeepAccount,
  onViewPlans,
  onReportIssue,
  onContinue,
}: {
  reasonId: string | null;
  onBack: () => void;
  onKeepAccount: () => void;
  onViewPlans: () => void;
  onReportIssue: () => void;
  onContinue: () => void;
}) {
  let message = "Thank you for sharing your feedback.";
  let secondary: { label: string; onClick: () => void } | null = null;

  if (reasonId === "expensive") {
    message = "We understand. We never want cost to stand between someone and God's Word.";
    secondary = { label: "View Plans", onClick: onViewPlans };
  } else if (reasonId === "technical") {
    message = "We're sorry your experience wasn't what it should have been. We'd love the opportunity to improve it.";
    secondary = { label: "Report an Issue", onClick: onReportIssue };
  } else if (reasonId === "dont-use") {
    message = "We hope the time you spent with HeavenMade helped strengthen your faith. You'll always be welcome back.";
    secondary = { label: "Keep My Account", onClick: onKeepAccount };
  }

  return (
    <View>
      <Pressable onPress={onBack}>
        <Text className="font-sans text-xs text-muted-foreground">← Back</Text>
      </Pressable>
      <Text className="mt-6 font-serif text-xl leading-relaxed text-foreground">{message}</Text>

      {secondary && (
        <Pressable
          onPress={secondary.onClick}
          className="mt-6 items-center rounded-2xl border border-border bg-background/40 py-3.5 active:scale-[0.99]"
        >
          <Text className="font-sans text-sm font-medium text-foreground">{secondary.label}</Text>
        </Pressable>
      )}
      <Pressable onPress={onContinue} className="mt-3 active:scale-[0.99]">
        <DivineGradient style={[{ flexDirection: "row", alignItems: "center", justifyContent: "center", borderRadius: 16, paddingVertical: 16 }, shadows.divine]}>
          <Text className="font-sans text-sm font-semibold text-primary-foreground">Continue</Text>
        </DivineGradient>
      </Pressable>
    </View>
  );
}

function ConfirmScreen({
  isPremium,
  agreed,
  setAgreed,
  deleting,
  error,
  onBack,
  onKeepAccount,
  onDelete,
}: {
  isPremium: boolean;
  agreed: boolean;
  setAgreed: (v: boolean) => void;
  deleting: boolean;
  error: string | null;
  onBack: () => void;
  onKeepAccount: () => void;
  onDelete: () => void;
}) {
  return (
    <View>
      <Pressable onPress={onBack} disabled={deleting} style={{ opacity: deleting ? 0.4 : 1 }}>
        <Text className="font-sans text-xs text-muted-foreground">← Back</Text>
      </Pressable>

      <View className="mt-4 h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10">
        <AlertTriangle size={24} color="#f87171" />
      </View>
      <Text className="mt-4 font-serif text-2xl leading-tight text-foreground">Delete Account</Text>

      <Text className="mt-3 font-sans text-sm leading-relaxed text-muted-foreground">
        Deleting your account will permanently remove your profile, journal entries, prayer history, Bible
        progress, streaks, bookmarks, preferences, and all other personal data associated with your
        HeavenMade account. This action cannot be undone.
      </Text>

      {isPremium && (
        <Text className="mt-3 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-3.5 font-sans text-xs leading-relaxed text-amber-200/90">
          Deleting your HeavenMade account does not automatically cancel your subscription. If you
          subscribed through the App Store or Google Play, you must cancel your subscription separately
          from your device's subscription settings.
        </Text>
      )}

      <Pressable
        onPress={() => setAgreed(!agreed)}
        className="mt-5 flex-row items-start gap-3 rounded-2xl border border-border bg-background/40 p-3.5"
      >
        <View
          className={`mt-0.5 h-5 w-5 items-center justify-center rounded border ${
            agreed ? "border-red-500 bg-red-500" : "border-muted-foreground/50"
          }`}
        >
          {agreed && <Check size={12} color="#fff" strokeWidth={3} />}
        </View>
        <Text className="flex-1 font-sans text-sm leading-snug text-foreground">
          I understand this action is permanent and cannot be undone.
        </Text>
      </Pressable>

      {error && (
        <Text className="mt-3 rounded-2xl border border-red-500/30 bg-red-500/5 p-3 font-sans text-xs text-red-300">
          {error}
        </Text>
      )}

      <Pressable
        onPress={onKeepAccount}
        disabled={deleting}
        className="mt-6 items-center rounded-2xl border border-border bg-background/40 py-3.5 active:scale-[0.99]"
        style={{ opacity: deleting ? 0.4 : 1 }}
      >
        <Text className="font-sans text-sm font-medium text-foreground">Keep My Account</Text>
      </Pressable>
      <Pressable
        onPress={onDelete}
        disabled={!agreed || deleting}
        className="mt-3 flex-row items-center justify-center gap-2 rounded-2xl bg-red-600 py-4 active:scale-[0.99]"
        style={{ opacity: !agreed || deleting ? 0.4 : 1 }}
      >
        {deleting && <ActivityIndicator size="small" color="#fff" />}
        <Text className="font-sans text-sm font-semibold text-white">{deleting ? "Deleting…" : "Delete Account"}</Text>
      </Pressable>
    </View>
  );
}
