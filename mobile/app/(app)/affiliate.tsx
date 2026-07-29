import { useState } from "react";
import { Pressable, ScrollView, Share, Text, View } from "react-native";
import { router } from "expo-router";
import * as Clipboard from "expo-clipboard";
import { Users, Share2, Crown, DollarSign, Copy, Check, ChevronDown, ArrowLeft, Sparkles, Wallet, MousePointerClick, UserCheck, Clock, type LucideIcon } from "lucide-react-native";
import { colors, shadows } from "@/lib/theme";
import { DivineGradient } from "@/components/primitives/DivineGradient";
import { FadeUp } from "@/components/primitives/FadeUp";
import { GlassCard } from "@/components/primitives/GlassCard";
import { GlowOrb } from "@/components/primitives/GlowOrb";
import { TextDivine } from "@/components/primitives/TextDivine";

// Mock data — wire to Supabase / RevenueCat later.
const MOCK = {
  username: "USERNAME",
  totalClicks: 0,
  successfulReferrals: 0,
  pendingEarnings: 0,
  availableBalance: 0,
};

const MIN_WITHDRAWAL = 50;

const FAQS: { q: string; a: string }[] = [
  { q: "How do I earn commission?", a: "Share your personal referral link. When someone signs up and makes their first HeavenMade Premium purchase through your link, you earn 40% of that first payment." },
  { q: "When do I get paid?", a: "Commissions become available after the refund period has passed. Once your available balance reaches $50, you can request a withdrawal." },
  { q: "How do withdrawals work?", a: "Tap Request Withdrawal once your available balance is $50 or more. Payouts are processed to your linked account within a few business days." },
  { q: "Can I refer myself?", a: "No. Self-referrals, duplicate accounts, and any fraudulent activity are not allowed and may result in removal from the program." },
  { q: "Can churches become affiliates?", a: "Yes. Churches and ministries are welcome — sharing HeavenMade is a beautiful way to bless your community and receive support in return." },
  { q: "Can influencers join?", a: "Absolutely. Creators, pastors, and faith-based influencers can share their link with their audience and earn on every first Premium purchase." },
];

export default function Affiliate() {
  const [isAffiliate, setIsAffiliate] = useState(false);
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const referralLink = `https://heavenmade.app/invite/${MOCK.username}`;
  const canWithdraw = MOCK.availableBalance >= MIN_WITHDRAWAL;

  async function copyLink() {
    await Clipboard.setStringAsync(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  async function shareLink() {
    try {
      await Share.share({ message: `Grow closer to God with HeavenMade — try it with my link: ${referralLink}` });
    } catch {}
  }

  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 24, paddingBottom: 128 }}>
      <Pressable onPress={() => router.push("/profile")} className="mb-4 flex-row items-center gap-1.5 self-start active:scale-[0.98]">
        <ArrowLeft size={16} color={colors.mutedForeground} />
        <Text className="font-sans text-sm text-muted-foreground">Back</Text>
      </Pressable>

      <FadeUp delay={0}>
        <GlassCard style={{ padding: 24 }}>
          <GlowOrb size={224} opacity={0.3} style={{ position: "absolute", right: -64, top: -64 }} />
          <GlowOrb size={160} opacity={0.2} style={{ position: "absolute", left: -40, bottom: 0 }} />
          <DivineGradient style={{ flexDirection: "row", alignItems: "center", gap: 6, alignSelf: "flex-start", borderRadius: 999, paddingHorizontal: 12, paddingVertical: 4 }}>
            <Users size={12} color={colors.primaryForeground} />
            <Text className="font-sans text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">Affiliate</Text>
          </DivineGradient>
          <Text className="mt-4 font-serif text-3xl leading-tight text-foreground">Become a HeavenMade Affiliate</Text>
          <Text className="mt-2 font-sans text-sm text-muted-foreground">Help spread God's Word while earning rewards for every new Premium member you refer.</Text>

          {isAffiliate ? (
            <View className="mt-5 flex-row items-center justify-center gap-2 rounded-2xl border border-primary/40 bg-primary/10 py-3.5">
              <Check size={16} color={colors.primary} />
              <Text className="font-sans text-sm font-semibold text-primary">You're an Affiliate</Text>
            </View>
          ) : (
            <Pressable onPress={() => setIsAffiliate(true)} className="mt-5 active:scale-[0.99]">
              <DivineGradient style={[{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, borderRadius: 16, paddingVertical: 14 }, shadows.divine]}>
                <Sparkles size={16} color={colors.primaryForeground} />
                <Text className="font-sans text-sm font-semibold text-primary-foreground">Join Affiliate Program</Text>
              </DivineGradient>
            </Pressable>
          )}
        </GlassCard>
      </FadeUp>

      <FadeUp delay={60}>
        <Text className="mb-3 mt-8 font-serif text-xl text-foreground">How it works</Text>
        <View className="gap-2">
          <StepCard icon={Share2} title="Share Your Link" desc="Invite friends, family, churches, or your audience using your personal referral link." />
          <StepCard icon={Crown} title="They Upgrade" desc="When someone you referred purchases HeavenMade Premium for the first time, you earn a commission." />
          <StepCard icon={DollarSign} title="Get Paid" desc="Withdraw your earnings once your available balance reaches $50." />
        </View>
      </FadeUp>

      <FadeUp delay={120}>
        <GlassCard style={{ marginTop: 24, padding: 24, alignItems: "center" }}>
          <GlowOrb size={160} opacity={0.25} style={{ position: "absolute", right: -40, top: -40 }} />
          <Text className="font-sans text-[10px] uppercase tracking-wider text-muted-foreground">Commission</Text>
          <TextDivine style={{ marginTop: 4, fontSize: 56, lineHeight: 60 }}>40%</TextDivine>
          <Text className="mt-3 font-sans text-sm text-foreground/90">First Premium purchase only</Text>
          <Text className="mt-1 font-sans text-[11px] text-muted-foreground">No commission is paid on subscription renewals.</Text>
        </GlassCard>
      </FadeUp>

      <FadeUp delay={140}>
        <Text className="mb-3 mt-8 font-serif text-xl text-foreground">Your Referral Link</Text>
        <GlassCard style={{ padding: 16 }}>
          <View className="rounded-xl border border-border bg-background/40 px-3 py-3">
            <Text className="font-sans text-xs text-muted-foreground">{referralLink}</Text>
          </View>
          <View className="mt-3 flex-row gap-2">
            <Pressable onPress={copyLink} className="flex-1 flex-row items-center justify-center gap-2 rounded-2xl border border-border bg-background/40 py-3 active:scale-[0.99]">
              {copied ? (
                <>
                  <Check size={16} color={colors.primary} />
                  <Text className="font-sans text-sm font-medium text-foreground">Copied</Text>
                </>
              ) : (
                <>
                  <Copy size={16} color={colors.foreground} />
                  <Text className="font-sans text-sm font-medium text-foreground">Copy Link</Text>
                </>
              )}
            </Pressable>
            <Pressable onPress={shareLink} className="flex-1 active:scale-[0.99]">
              <DivineGradient style={[{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, borderRadius: 16, paddingVertical: 12 }, shadows.divine]}>
                <Share2 size={16} color={colors.primaryForeground} />
                <Text className="font-sans text-sm font-semibold text-primary-foreground">Share Link</Text>
              </DivineGradient>
            </Pressable>
          </View>
        </GlassCard>
      </FadeUp>

      <FadeUp delay={180}>
        <Text className="mb-3 mt-8 font-serif text-xl text-foreground">Statistics</Text>
        <View className="flex-row flex-wrap gap-2">
          <StatCard icon={MousePointerClick} value={MOCK.totalClicks.toString()} label="Total Clicks" />
          <StatCard icon={UserCheck} value={MOCK.successfulReferrals.toString()} label="Successful Referrals" />
          <StatCard icon={Clock} value={`$${MOCK.pendingEarnings.toFixed(2)}`} label="Pending Earnings" />
          <StatCard icon={Wallet} value={`$${MOCK.availableBalance.toFixed(2)}`} label="Available Balance" />
        </View>
      </FadeUp>

      <FadeUp delay={220}>
        <GlassCard style={{ marginTop: 24, padding: 20 }}>
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="font-sans text-xs uppercase tracking-wider text-muted-foreground">Withdraw Earnings</Text>
              <Text className="mt-1 font-serif text-2xl text-foreground">${MOCK.availableBalance.toFixed(2)}</Text>
            </View>
            <View className="items-end">
              <Text className="font-sans text-[10px] uppercase tracking-wider text-muted-foreground">Minimum</Text>
              <Text className="mt-1 font-serif text-xl text-foreground">${MIN_WITHDRAWAL}</Text>
            </View>
          </View>
          <Pressable disabled={!canWithdraw} className="mt-4 active:scale-[0.99]" style={{ opacity: canWithdraw ? 1 : 0.4 }}>
            <DivineGradient style={[{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, borderRadius: 16, paddingVertical: 14 }, shadows.divine]}>
              <Wallet size={16} color={colors.primaryForeground} />
              <Text className="font-sans text-sm font-semibold text-primary-foreground">Request Withdrawal</Text>
            </DivineGradient>
          </Pressable>
          {!canWithdraw && (
            <Text className="mt-3 text-center font-sans text-[11px] text-muted-foreground">You need at least ${MIN_WITHDRAWAL} available before requesting a payout.</Text>
          )}
        </GlassCard>
      </FadeUp>

      <FadeUp delay={240}>
        <Text className="mb-3 mt-8 font-serif text-xl text-foreground">Affiliate Rules</Text>
        <GlassCard style={{ padding: 20 }}>
          <View className="gap-2.5">
            <Text className="font-sans text-sm text-foreground/90">• Earn 40% commission on every first Premium purchase made through your referral.</Text>
            <Text className="font-sans text-sm text-foreground/90">• Commissions are not paid on subscription renewals.</Text>
            <Text className="font-sans text-sm text-foreground/90">• Minimum withdrawal amount is $50.</Text>
            <Text className="font-sans text-sm text-foreground/90">• Commissions become available after the refund period has passed.</Text>
            <Text className="font-sans text-sm text-foreground/90">• Fraudulent, self-referrals, or abusive activity may result in removal from the affiliate program.</Text>
          </View>
        </GlassCard>
      </FadeUp>

      <FadeUp delay={280}>
        <Text className="mb-3 mt-8 font-serif text-xl text-foreground">FAQ</Text>
        <View className="gap-2">
          {FAQS.map((f, i) => {
            const open = openFaq === i;
            return (
              <GlassCard key={f.q} style={{ padding: 0, overflow: "hidden" }}>
                <Pressable onPress={() => setOpenFaq(open ? null : i)} className="flex-row items-center justify-between gap-3 p-4">
                  <Text className="flex-1 font-sans text-sm font-medium text-foreground">{f.q}</Text>
                  <ChevronDown size={16} color={colors.mutedForeground} style={{ transform: [{ rotate: open ? "180deg" : "0deg" }] }} />
                </Pressable>
                {open && (
                  <View className="px-4 pb-4">
                    <Text className="font-sans text-sm text-muted-foreground">{f.a}</Text>
                  </View>
                )}
              </GlassCard>
            );
          })}
        </View>
      </FadeUp>
    </ScrollView>
  );
}

function StepCard({ icon: Icon, title, desc }: { icon: LucideIcon; title: string; desc: string }) {
  return (
    <GlassCard style={{ padding: 16, flexDirection: "row", gap: 12 }}>
      <DivineGradient style={{ width: 40, height: 40, borderRadius: 12, alignItems: "center", justifyContent: "center" }}>
        <Icon size={16} color={colors.primaryForeground} />
      </DivineGradient>
      <View className="min-w-0 flex-1">
        <Text className="font-sans text-sm font-semibold text-foreground">{title}</Text>
        <Text className="mt-1 font-sans text-xs leading-relaxed text-muted-foreground">{desc}</Text>
      </View>
    </GlassCard>
  );
}

function StatCard({ icon: Icon, value, label }: { icon: LucideIcon; value: string; label: string }) {
  return (
    <View style={{ width: "48%" }}>
      <GlassCard style={{ padding: 12, flexDirection: "row", alignItems: "center", gap: 12 }}>
        <View className="h-9 w-9 items-center justify-center rounded-xl bg-primary/15">
          <Icon size={16} color={colors.primary} />
        </View>
        <View className="min-w-0 flex-1">
          <Text className="font-serif text-xl leading-none text-foreground">{value}</Text>
          <Text numberOfLines={1} className="mt-1 font-sans text-[10px] uppercase tracking-wider text-muted-foreground">
            {label}
          </Text>
        </View>
      </GlassCard>
    </View>
  );
}
