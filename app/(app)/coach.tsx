import { useEffect, useRef, useState } from "react";
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Link } from "expo-router";
import { Send, Sparkles, MessageCircle, Crown, Lock } from "lucide-react-native";
import { coachIntro } from "@/lib/app-data";
import { useCoachLimit } from "@/lib/store";
import { readKV, writeKV } from "@/lib/kv";
import { colors } from "@/lib/theme";
import { DivineGradient } from "@/components/primitives/DivineGradient";
import { DivineHalo } from "@/components/primitives/DivineHalo";
import { PaywallSheet } from "@/components/app/PaywallSheet";

type Msg = { role: "user" | "coach"; text: string };

// Namespaced under hm: so it's included in kv.ts's startup hydration and
// wiped by Delete Account like every other piece of user data.
const STORAGE_KEY = "hm:coach-thread";

export default function CoachPage() {
  const insets = useSafeAreaInsets();
  const [messages, setMessages] = useState<Msg[]>(() => readKV<Msg[]>(STORAGE_KEY, coachIntro));
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [paywall, setPaywall] = useState(false);
  const inputRef = useRef<TextInput>(null);
  const scrollRef = useRef<ScrollView>(null);
  const { remaining, limit, isPremium, consume, count } = useCoachLimit();

  useEffect(() => {
    writeKV(STORAGE_KEY, messages);
    scrollRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  function send() {
    const text = input.trim();
    if (!text) return;
    if (!isPremium && remaining <= 0) {
      setPaywall(true);
      return;
    }
    consume();
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      setMessages((m) => [...m, { role: "coach", text: mockReply(text, isPremium) }]);
      setTyping(false);
    }, 1100);
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} className="flex-1 bg-background" style={{ paddingTop: 40, paddingHorizontal: 20 }}>
      <View className="flex-row items-center gap-3 pb-3">
        <DivineHalo>
          <DivineGradient style={{ width: 44, height: 44, borderRadius: 16, alignItems: "center", justifyContent: "center" }}>
            <MessageCircle size={20} color={colors.primaryForeground} />
          </DivineGradient>
        </DivineHalo>
        <View className="min-w-0 flex-1">
          <Text numberOfLines={1} className="font-sans text-lg text-foreground">AI Christian Coach</Text>
          <View className="mt-1 flex-row items-center gap-1">
            <View className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <Text className="font-sans text-xs text-muted-foreground">Bible-based · Always here</Text>
          </View>
        </View>
        {!isPremium && (
          <Link href="/premium" asChild>
            <Pressable className="flex-row items-center gap-1 rounded-full border border-primary/40 bg-primary/10 px-2.5 py-1">
              <Crown size={12} color={colors.primary} />
              <Text className="font-sans text-[10px] font-semibold text-primary">
                {remaining}/{limit}
              </Text>
            </Pressable>
          </Link>
        )}
      </View>

      {!isPremium && remaining <= 1 && (
        <Pressable onPress={() => setPaywall(true)} className="mb-2 flex-row items-center justify-between rounded-2xl border border-primary/30 bg-primary/5 px-3 py-2">
          <View className="flex-row items-center gap-1.5">
            <Lock size={12} color={colors.primary} />
            <Text className="font-sans text-xs text-primary">{remaining === 0 ? "Daily limit reached" : "Last free message today"}</Text>
          </View>
          <Text className="font-sans text-xs font-semibold text-primary">Unlock unlimited →</Text>
        </Pressable>
      )}

      <ScrollView ref={scrollRef} className="flex-1" contentContainerStyle={{ gap: 16, paddingVertical: 8 }}>
        {messages.map((m, i) => (
          <View key={i} className={`flex-row ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            {m.role === "coach" && (
              <DivineGradient style={{ marginRight: 8, marginTop: 4, width: 28, height: 28, borderRadius: 14, alignItems: "center", justifyContent: "center" }}>
                <Sparkles size={14} color={colors.primaryForeground} />
              </DivineGradient>
            )}
            {m.role === "user" ? (
              <View style={{ maxWidth: "82%" }} className="overflow-hidden rounded-2xl rounded-br-md">
                <DivineGradient style={{ paddingHorizontal: 16, paddingVertical: 10 }}>
                  <Text className="font-sans text-sm text-primary-foreground">{m.text}</Text>
                </DivineGradient>
              </View>
            ) : (
              <View style={{ maxWidth: "82%" }} className="rounded-2xl rounded-bl-md border border-border bg-card/60 px-4 py-3">
                <Text className="font-sans text-[15px] leading-relaxed text-foreground">{m.text}</Text>
              </View>
            )}
          </View>
        ))}
        {typing && (
          <View className="flex-row justify-start">
            <DivineGradient style={{ marginRight: 8, marginTop: 4, width: 28, height: 28, borderRadius: 14, alignItems: "center", justifyContent: "center" }}>
              <Sparkles size={14} color={colors.primaryForeground} />
            </DivineGradient>
            <View className="rounded-2xl border border-border bg-card/60 px-4 py-3">
              <ActivityIndicator size="small" color={colors.mutedForeground} />
            </View>
          </View>
        )}
      </ScrollView>

      <View style={{ paddingTop: 8, paddingBottom: Math.max(20, insets.bottom) + 88 }}>
        <View className="flex-row items-end gap-2 rounded-2xl border border-border bg-card/60 p-2">
          <TextInput
            ref={inputRef}
            value={input}
            onChangeText={setInput}
            onSubmitEditing={send}
            placeholder={!isPremium && remaining <= 0 ? "Daily limit reached — unlock unlimited" : "Share what's on your heart..."}
            placeholderTextColor="rgba(190,182,169,0.6)"
            multiline
            className="flex-1 px-3 py-2 font-sans text-base text-foreground"
            style={{ maxHeight: 128 }}
          />
          <Pressable
            onPress={send}
            disabled={!input.trim()}
            className="overflow-hidden rounded-xl active:scale-95"
            style={{ opacity: input.trim() ? 1 : 0.4 }}
          >
            <DivineGradient style={{ height: 44, width: 44, alignItems: "center", justifyContent: "center" }}>
              <Send size={16} color={colors.primaryForeground} />
            </DivineGradient>
          </Pressable>
        </View>
      </View>

      <PaywallSheet open={paywall} onClose={() => setPaywall(false)} title="Unlimited AI Coach" highlight={`You've used ${count} of ${limit} free messages today.`} />
    </KeyboardAvoidingView>
  );
}

function mockReply(input: string, premium: boolean): string {
  const lower = input.toLowerCase();
  const extra = premium ? `\n\nWould you like me to walk through this in more depth, or pray with you right now?` : "";
  if (/anx|worry|stress|overwhelm/.test(lower))
    return `I hear the weight in your words. Philippians 4:6-7 invites you: "Do not be anxious about anything..."\n\nLet's name one specific worry. We'll bring it before God together, then I'll share a prayer crafted just for this moment.${extra}`;
  if (/lonely|alone|abandoned/.test(lower))
    return `You are not alone — even when it feels deafening. Psalm 139 reminds us God knows every step.\n\nTell me what kind of company you're missing today, and I'll guide you to verses that have held many through this same night.${extra}`;
  if (/purpose|lost|meaning/.test(lower))
    return `Jeremiah 29:11 — "I know the plans I have for you." Purpose isn't always loud; sometimes it whispers in the next small obedience.\n\nWhat's one thing stirring in you, even faintly?${extra}`;
  return `Thank you for trusting me with that. Scripture has something tender for this — let's slow down together.\n\nCan you tell me a bit more about what this feels like in your body and heart right now?${extra}`;
}
