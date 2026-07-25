import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Users,
  Share2,
  Crown,
  DollarSign,
  Copy,
  Check,
  ChevronDown,
  ArrowLeft,
  Sparkles,
  Wallet,
  MousePointerClick,
  UserCheck,
  Clock,
} from "lucide-react";

export const Route = createFileRoute("/_authenticated/affiliate")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Affiliate Program — HeavenMade" },
      {
        name: "description",
        content:
          "Earn 40% commission by sharing HeavenMade and helping spread God's Word.",
      },
      { property: "og:title", content: "Affiliate Program — HeavenMade" },
      {
        property: "og:description",
        content:
          "Earn 40% commission by sharing HeavenMade and helping spread God's Word.",
      },
    ],
  }),
  component: Affiliate,
});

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
  {
    q: "How do I earn commission?",
    a: "Share your personal referral link. When someone signs up and makes their first HeavenMade Premium purchase through your link, you earn 40% of that first payment.",
  },
  {
    q: "When do I get paid?",
    a: "Commissions become available after the refund period has passed. Once your available balance reaches $50, you can request a withdrawal.",
  },
  {
    q: "How do withdrawals work?",
    a: "Tap Request Withdrawal once your available balance is $50 or more. Payouts are processed to your linked account within a few business days.",
  },
  {
    q: "Can I refer myself?",
    a: "No. Self-referrals, duplicate accounts, and any fraudulent activity are not allowed and may result in removal from the program.",
  },
  {
    q: "Can churches become affiliates?",
    a: "Yes. Churches and ministries are welcome — sharing HeavenMade is a beautiful way to bless your community and receive support in return.",
  },
  {
    q: "Can influencers join?",
    a: "Absolutely. Creators, pastors, and faith-based influencers can share their link with their audience and earn on every first Premium purchase.",
  },
];

function Affiliate() {
  const [isAffiliate, setIsAffiliate] = useState(false);
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const referralLink = `https://heavenmade.app/invite/${MOCK.username}`;
  const canWithdraw = MOCK.availableBalance >= MIN_WITHDRAWAL;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {}
  }

  async function shareLink() {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "HeavenMade",
          text: "Grow closer to God with HeavenMade — try it with my link:",
          url: referralLink,
        });
      } catch {}
    } else {
      copyLink();
    }
  }

  return (
    <div className="mx-auto max-w-md px-5 pt-6 pb-32">
      <Link
        to="/profile"
        className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground active:scale-[0.98] transition"
      >
        <ArrowLeft className="h-4 w-4" /> Back
      </Link>

      {/* Hero */}
      <div className="fade-up glass-card relative overflow-hidden p-6">
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-divine-gradient opacity-30 blur-3xl" />
        <div className="absolute -left-10 bottom-0 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-divine-gradient px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
            <Users className="h-3 w-3" /> Affiliate
          </div>
          <h1 className="mt-4 font-serif text-3xl leading-tight">
            Become a HeavenMade Affiliate
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Help spread God's Word while earning rewards for every new Premium
            member you refer.
          </p>

          {isAffiliate ? (
            <div className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl border border-primary/40 bg-primary/10 py-3.5 text-sm font-semibold text-primary">
              <Check className="h-4 w-4" /> You're an Affiliate
            </div>
          ) : (
            <button
              onClick={() => setIsAffiliate(true)}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-divine-gradient py-3.5 text-sm font-semibold text-primary-foreground divine-glow transition active:scale-[0.99]"
            >
              <Sparkles className="h-4 w-4" /> Join Affiliate Program
            </button>
          )}
        </div>
      </div>

      {/* How it works */}
      <h2
        className="fade-up mt-8 mb-3 text-xl"
        style={{ animationDelay: "60ms" }}
      >
        How it works
      </h2>
      <div className="fade-up space-y-2" style={{ animationDelay: "80ms" }}>
        <StepCard
          icon={Share2}
          title="Share Your Link"
          desc="Invite friends, family, churches, or your audience using your personal referral link."
        />
        <StepCard
          icon={Crown}
          title="They Upgrade"
          desc="When someone you referred purchases HeavenMade Premium for the first time, you earn a commission."
        />
        <StepCard
          icon={DollarSign}
          title="Get Paid"
          desc="Withdraw your earnings once your available balance reaches $50."
        />
      </div>

      {/* Commission */}
      <div
        className="fade-up glass-card relative mt-6 overflow-hidden p-6 text-center"
        style={{ animationDelay: "120ms" }}
      >
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-divine-gradient opacity-25 blur-3xl" />
        <div className="relative">
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
            Commission
          </p>
          <p className="mt-1 font-serif text-6xl leading-none bg-divine-gradient bg-clip-text text-transparent">
            40%
          </p>
          <p className="mt-3 text-sm text-foreground/90">
            First Premium purchase only
          </p>
          <p className="mt-1 text-[11px] text-muted-foreground">
            No commission is paid on subscription renewals.
          </p>
        </div>
      </div>

      {/* Referral link */}
      <h2
        className="fade-up mt-8 mb-3 text-xl"
        style={{ animationDelay: "140ms" }}
      >
        Your Referral Link
      </h2>
      <div
        className="fade-up glass-card p-4"
        style={{ animationDelay: "160ms" }}
      >
        <div className="rounded-xl border border-border bg-background/40 px-3 py-3 text-xs text-muted-foreground break-all">
          {referralLink}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            onClick={copyLink}
            className="flex items-center justify-center gap-2 rounded-2xl border border-border bg-background/40 py-3 text-sm font-medium active:scale-[0.99] transition"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-primary" /> Copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" /> Copy Link
              </>
            )}
          </button>
          <button
            onClick={shareLink}
            className="flex items-center justify-center gap-2 rounded-2xl bg-divine-gradient py-3 text-sm font-semibold text-primary-foreground divine-glow active:scale-[0.99] transition"
          >
            <Share2 className="h-4 w-4" /> Share Link
          </button>
        </div>
      </div>

      {/* Stats */}
      <h2
        className="fade-up mt-8 mb-3 text-xl"
        style={{ animationDelay: "180ms" }}
      >
        Statistics
      </h2>
      <div
        className="fade-up grid grid-cols-2 gap-2"
        style={{ animationDelay: "200ms" }}
      >
        <StatCard
          icon={MousePointerClick}
          value={MOCK.totalClicks.toString()}
          label="Total Clicks"
        />
        <StatCard
          icon={UserCheck}
          value={MOCK.successfulReferrals.toString()}
          label="Successful Referrals"
        />
        <StatCard
          icon={Clock}
          value={`$${MOCK.pendingEarnings.toFixed(2)}`}
          label="Pending Earnings"
        />
        <StatCard
          icon={Wallet}
          value={`$${MOCK.availableBalance.toFixed(2)}`}
          label="Available Balance"
        />
      </div>

      {/* Withdrawal */}
      <div
        className="fade-up glass-card mt-6 p-5"
        style={{ animationDelay: "220ms" }}
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">
              Withdraw Earnings
            </p>
            <p className="mt-1 font-serif text-2xl">
              ${MOCK.availableBalance.toFixed(2)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
              Minimum
            </p>
            <p className="mt-1 font-serif text-xl">${MIN_WITHDRAWAL}</p>
          </div>
        </div>
        <button
          disabled={!canWithdraw}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-divine-gradient py-3.5 text-sm font-semibold text-primary-foreground divine-glow transition active:scale-[0.99] disabled:opacity-40 disabled:divine-glow-none"
        >
          <Wallet className="h-4 w-4" /> Request Withdrawal
        </button>
        {!canWithdraw && (
          <p className="mt-3 text-center text-[11px] text-muted-foreground">
            You need at least ${MIN_WITHDRAWAL} available before requesting a
            payout.
          </p>
        )}
      </div>

      {/* Rules */}
      <h2
        className="fade-up mt-8 mb-3 text-xl"
        style={{ animationDelay: "240ms" }}
      >
        Affiliate Rules
      </h2>
      <ul
        className="fade-up glass-card space-y-2.5 p-5 text-sm text-foreground/90"
        style={{ animationDelay: "260ms" }}
      >
        <li>
          • Earn 40% commission on every first Premium purchase made through
          your referral.
        </li>
        <li>• Commissions are not paid on subscription renewals.</li>
        <li>• Minimum withdrawal amount is $50.</li>
        <li>
          • Commissions become available after the refund period has passed.
        </li>
        <li>
          • Fraudulent, self-referrals, or abusive activity may result in
          removal from the affiliate program.
        </li>
      </ul>

      {/* FAQ */}
      <h2
        className="fade-up mt-8 mb-3 text-xl"
        style={{ animationDelay: "280ms" }}
      >
        FAQ
      </h2>
      <div
        className="fade-up space-y-2"
        style={{ animationDelay: "300ms" }}
      >
        {FAQS.map((f, i) => {
          const open = openFaq === i;
          return (
            <div key={f.q} className="glass-card overflow-hidden">
              <button
                onClick={() => setOpenFaq(open ? null : i)}
                className="flex w-full items-center justify-between gap-3 p-4 text-left"
              >
                <span className="text-sm font-medium">{f.q}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`}
                />
              </button>
              {open && (
                <div className="px-4 pb-4 text-sm text-muted-foreground">
                  {f.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StepCard({
  icon: Icon,
  title,
  desc,
}: {
  icon: typeof Share2;
  title: string;
  desc: string;
}) {
  return (
    <div className="glass-card flex gap-3 p-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-divine-gradient">
        <Icon className="h-4 w-4 text-primary-foreground" />
      </div>
      <div className="min-w-0">
        <p className="text-sm font-semibold">{title}</p>
        <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
          {desc}
        </p>
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  value,
  label,
}: {
  icon: typeof Share2;
  value: string;
  label: string;
}) {
  return (
    <div className="glass-card flex items-center gap-3 p-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/15">
        <Icon className="h-4 w-4 text-primary" />
      </div>
      <div className="min-w-0">
        <p className="font-serif text-xl leading-none">{value}</p>
        <p className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground truncate">
          {label}
        </p>
      </div>
    </div>
  );
}
