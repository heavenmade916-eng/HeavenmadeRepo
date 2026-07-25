import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, User, Crown, LogOut, Mail, CreditCard, Sparkles, Shield, Bell } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { usePremium } from "@/lib/store";

export const Route = createFileRoute("/_authenticated/settings")({
  ssr: false,
  component: SettingsPage,
});

function SettingsPage() {
  const navigate = useNavigate();
  const { isPremium, trialEndsAt, cancel } = usePremium();
  const [email, setEmail] = useState<string>("");
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setEmail(data.user?.email ?? ""));
    try {
      setNotifications(localStorage.getItem("hm:notifications") !== "off");
    } catch {}
  }, []);

  const toggleNotifications = () => {
    setNotifications((n) => {
      const next = !n;
      try { localStorage.setItem("hm:notifications", next ? "on" : "off"); } catch {}
      return next;
    });
  };

  async function signOut() {
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  const planLabel = isPremium
    ? trialEndsAt && new Date(trialEndsAt).getTime() > Date.now()
      ? `Free trial · ends ${new Date(trialEndsAt).toLocaleDateString()}`
      : "HeavenMade+ Member"
    : "Free plan";

  return (
    <div className="mx-auto max-w-md px-5 pt-12 pb-32">
      <Link to="/profile" className="fade-up flex items-center gap-2 text-sm text-muted-foreground">
        <ArrowLeft className="h-4 w-4" /> Profile
      </Link>

      <h1 className="fade-up mt-4 text-3xl">Settings</h1>
      <p className="fade-up mt-1 text-sm text-muted-foreground">Account, subscription, and preferences.</p>

      {/* Account */}
      <Section title="Account">
        <Row icon={Mail} label="Email" value={email || "—"} />
        <Row icon={User} label="Signed in as" value={email ? email.split("@")[0] : "friend"} />
      </Section>

      {/* Subscription */}
      <Section title="Subscription">
        <Row icon={Crown} label="Current plan" value={planLabel} />
        {isPremium ? (
          <button
            onClick={cancel}
            className="glass-card flex w-full items-center gap-3 p-4 text-left active:scale-[0.99] transition"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted">
              <CreditCard className="h-4 w-4 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">Cancel subscription</p>
              <p className="text-xs text-muted-foreground">You'll keep access until the period ends</p>
            </div>
          </button>
        ) : (
          <Link
            to="/premium"
            className="glass-card flex w-full items-center gap-3 p-4 text-left active:scale-[0.99] transition"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-divine-gradient">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">Upgrade to HeavenMade+</p>
              <p className="text-xs text-muted-foreground">Unlock every premium feature</p>
            </div>
            <span className="text-muted-foreground">→</span>
          </Link>
        )}
      </Section>

      {/* Preferences */}
      <Section title="Preferences">
        <button
          onClick={toggleNotifications}
          className="glass-card flex w-full items-center gap-3 p-4 text-left active:scale-[0.99] transition"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted">
            <Bell className="h-4 w-4 text-primary" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium">Daily reminders</p>
            <p className="text-xs text-muted-foreground">Gentle nudges to spend time in the Word</p>
          </div>
          <span
            className={`relative h-6 w-11 rounded-full transition ${notifications ? "bg-primary" : "bg-muted"}`}
          >
            <span
              className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${notifications ? "left-[22px]" : "left-0.5"}`}
            />
          </span>
        </button>
        <Row icon={Shield} label="Privacy" value="Your notes & highlights are yours" />
      </Section>

      <button
        onClick={signOut}
        className="fade-up mt-6 mb-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-border bg-background/40 py-3 text-sm text-muted-foreground"
      >
        <LogOut className="h-4 w-4" /> Sign out
      </button>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="fade-up mt-6">
      <p className="mb-2 text-[10px] uppercase tracking-wider text-primary">{title}</p>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function Row({ icon: Icon, label, value }: { icon: typeof User; label: string; value: string }) {
  return (
    <div className="glass-card flex items-center gap-3 p-4">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted">
        <Icon className="h-4 w-4 text-primary" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-medium truncate">{value}</p>
      </div>
    </div>
  );
}
