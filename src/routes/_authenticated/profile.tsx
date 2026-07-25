import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Flame, Crown, Bookmark, NotebookPen, Image as ImageIcon, LogOut, Settings, Sparkles, BookOpen, Heart, Award, Calendar, TrendingUp, Users } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useJournal, usePremium, useSavedVerses, useStats, useStreak } from "@/lib/store";
import { streakAchievements } from "@/lib/content";

export const Route = createFileRoute("/_authenticated/profile")({
  ssr: false,
  component: Profile,
});

function Profile() {
  const navigate = useNavigate();
  const ctx = Route.useRouteContext();
  const email = (ctx as { user?: { email?: string } }).user?.email ?? "friend";
  const initial = email.charAt(0).toUpperCase();
  const { isPremium } = usePremium();
  const { streak, best } = useStreak();
  const { stats } = useStats();
  const { total: prayerTotal, answered } = useJournal();
  const { verses } = useSavedVerses();

  async function signOut() {
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  return (
    <div className="mx-auto max-w-md px-5 pt-12 pb-32">
      <div className="fade-up flex flex-col items-center text-center">
        <div className="divine-halo flex h-20 w-20 items-center justify-center rounded-3xl bg-divine-gradient text-3xl font-bold text-primary-foreground">
          {initial}
        </div>
        <h1 className="mt-4 text-2xl">{email.split("@")[0]}</h1>
        <p className="mt-1 text-xs text-muted-foreground">{email}</p>
        {isPremium && (
          <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-divine-gradient px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
            <Crown className="h-3 w-3" /> HeavenMade+ Member
          </span>
        )}
      </div>

      {/* Streak hero */}
      <div className="fade-up glass-card mt-6 relative overflow-hidden p-5" style={{ animationDelay: "40ms" }}>
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-amber-400/20 blur-3xl" />
        <div className="relative flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Current streak</p>
            <p className="mt-1 font-serif text-5xl">{streak}<span className="ml-1 text-base text-muted-foreground">days</span></p>
            <p className="mt-1 text-xs text-primary">Best: {best} days</p>
          </div>
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-divine-gradient divine-glow">
            <Flame className="h-7 w-7 text-primary-foreground" fill="currentColor" />
          </div>
        </div>
      </div>

      {/* Stat grid */}
      <div className="fade-up mt-4 grid grid-cols-2 gap-2" style={{ animationDelay: "80ms" }}>
        <Stat icon={Calendar} value={stats.daysWithGod} label="Days with God" />
        <Stat icon={Heart} value={stats.prayersCompleted + prayerTotal} label="Prayers" />
        <Stat icon={BookOpen} value={stats.chaptersRead} label="Chapters read" />
        <Stat icon={Sparkles} value={stats.devotionalsRead} label="Devotionals" />
        <Stat icon={Bookmark} value={stats.versesSaved + verses.length} label="Verses saved" />
        <Stat icon={TrendingUp} value={answered} label="Answered prayers" />
      </div>

      {/* Premium card */}
      {!isPremium ? (
        <Link
          to="/premium"
          className="fade-up mt-6 block glass-card relative overflow-hidden p-5 active:scale-[0.99] transition"
          style={{ animationDelay: "120ms" }}
        >
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-divine-gradient opacity-30 blur-3xl" />
          <div className="relative">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-divine-gradient px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
              <Crown className="h-3 w-3" /> HeavenMade+
            </div>
            <p className="mt-3 font-serif text-xl">Unlock the full journey</p>
            <p className="mt-1 text-xs text-muted-foreground">Unlimited AI coach · 10 mood reloads · 9 faith plans · Voice prayers · Wallpapers</p>
            <div className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-divine-gradient py-3 text-sm font-semibold text-primary-foreground divine-glow">
              <Sparkles className="h-4 w-4" /> Start 4-day free trial
            </div>
          </div>
        </Link>
      ) : (
        <Link to="/premium" className="fade-up mt-6 block glass-card p-4" style={{ animationDelay: "120ms" }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Crown className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-semibold">Manage HeavenMade+</p>
                <p className="text-xs text-muted-foreground">View benefits & billing</p>
              </div>
            </div>
            <span className="text-muted-foreground">→</span>
          </div>
        </Link>
      )}

      {/* Achievements */}
      <h2 className="fade-up mt-7 mb-3 text-xl" style={{ animationDelay: "160ms" }}>Achievements</h2>
      <div className="fade-up grid grid-cols-4 gap-2" style={{ animationDelay: "180ms" }}>
        {streakAchievements.map((a) => {
          const unlocked = best >= a.threshold;
          return (
            <div key={a.id} className={`glass-card flex flex-col items-center gap-1 py-3 text-center ${unlocked ? "" : "opacity-40"}`}>
              <span className="text-2xl">{a.emoji}</span>
              <span className="text-[9px] font-semibold leading-tight">{a.title}</span>
              <span className="text-[8px] text-muted-foreground">{a.threshold}d</span>
            </div>
          );
        })}
      </div>

      <h2 className="fade-up mt-7 mb-3 text-xl" style={{ animationDelay: "220ms" }}>Your space</h2>
      <div className="fade-up space-y-2" style={{ animationDelay: "240ms" }}>
        <Row to="/journal" icon={NotebookPen} label="Prayer Journal" sub={`${prayerTotal} prayers · ${answered} answered`} />
        <Row to="/plans" icon={Award} label="Faith Plans" sub="9 journeys available" />
        <Row to="/wallpapers" icon={ImageIcon} label="Verse Wallpapers" sub="Create & share" />
        <Row to="/sleep" icon={Sparkles} label="Sleep with God" sub="Night prayers & scriptures" />
        <Row to="/affiliate" icon={Users} label="Affiliate Program" sub="Earn 40% by sharing HeavenMade" />
        <Row to="/settings" icon={Settings} label="Settings" sub="Account · Subscription · Preferences" />
      </div>

      <button onClick={signOut} className="fade-up mt-6 mb-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-border bg-background/40 py-3 text-sm text-muted-foreground" style={{ animationDelay: "320ms" }}>
        <LogOut className="h-4 w-4" /> Sign out
      </button>
    </div>
  );
}

function Stat({ icon: Icon, value, label }: { icon: typeof Flame; value: number | string; label: string }) {
  return (
    <div className="glass-card flex items-center gap-3 p-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/15">
        <Icon className="h-4 w-4 text-primary" />
      </div>
      <div className="min-w-0">
        <p className="font-serif text-xl leading-none">{value}</p>
        <p className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground truncate">{label}</p>
      </div>
    </div>
  );
}

function Row({ icon: Icon, label, sub, to }: { icon: typeof Flame; label: string; sub?: string; to?: string }) {
  const inner = (
    <>
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted">
        <Icon className="h-4 w-4 text-primary" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium">{label}</p>
        {sub && <p className="text-xs text-muted-foreground truncate">{sub}</p>}
      </div>
      <span className="text-muted-foreground">→</span>
    </>
  );
  if (to) return <Link to={to} className="glass-card flex w-full items-center gap-3 p-4 text-left active:scale-[0.99] transition">{inner}</Link>;
  return <button className="glass-card flex w-full items-center gap-3 p-4 text-left">{inner}</button>;
}
