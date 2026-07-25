import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Sparkles, Flame, Heart, BookOpen, MessageCircle, Wand2, Moon, ArrowRight, Zap, Crown, NotebookPen, Image as ImageIcon, Award, Check } from "lucide-react";
import { devotionals, feelings } from "@/lib/app-data";
import { getDailyVerse, msUntilLocalMidnight } from "@/lib/daily-verse";
import { faithPlansFull } from "@/lib/content";
import { usePremium, useStreak, useStats, useSavedVerses } from "@/lib/store";
import { PaywallSheet } from "@/components/app/PaywallSheet";

export const Route = createFileRoute("/_authenticated/")({
  ssr: false,
  component: Home,
});

function Home() {
  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  const { isPremium } = usePremium();
  const { streak, checkIn } = useStreak();
  const { stats } = useStats();
  const { save, isSaved } = useSavedVerses();
  const [paywall, setPaywall] = useState(false);
  const [opens, setOpens] = useState(0);
  const [dailyVerse, setDailyVerse] = useState(() => getDailyVerse());

  useEffect(() => {
    checkIn();
    try {
      const n = Number(localStorage.getItem("hm:opens") ?? "0") + 1;
      localStorage.setItem("hm:opens", String(n));
      setOpens(n);
      // Soft paywall trigger after 3 opens
      if (!isPremium && n === 3) {
        setTimeout(() => setPaywall(true), 1200);
      }
    } catch {}

    // Refresh the verse at the user's local midnight without a page reload.
    const timer = setTimeout(() => setDailyVerse(getDailyVerse()), msUntilLocalMidnight() + 100);
    return () => clearTimeout(timer);
  }, []);

  const savedDaily = isSaved(dailyVerse.reference, dailyVerse.text);

  return (
    <div className="mx-auto max-w-md px-5 pt-12 pb-32">
      {/* Header */}
      <div className="fade-up flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{today}</p>
          <h1 className="mt-1 text-3xl">Peace be with you</h1>
        </div>
        <Link to="/profile" className="glass-card flex items-center gap-1.5 rounded-full px-3 py-1.5 active:scale-95 transition">
          <Flame className="h-4 w-4 text-primary" fill="currentColor" />
          <span className="text-sm font-semibold">{streak}</span>
        </Link>
      </div>

      {/* Daily Verse */}
      <div className="fade-up mt-6 relative overflow-hidden rounded-3xl divine-glow" style={{ animationDelay: "60ms" }}>
        <img src={dailyVerse.image} alt="" className="absolute inset-0 h-full w-full object-cover" loading="eager" width={1024} height={1280} />
        <div className="absolute inset-0 text-scrim" />
        <div className="relative p-6 pt-32">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-divine-gradient px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
            <Sparkles className="h-3 w-3" /> Verse of the Day
          </div>
          <p className="mt-4 font-serif text-lg leading-snug break-words">"{dailyVerse.text}"</p>
          <p className="mt-3 text-sm text-primary">{dailyVerse.reference}</p>
          <div className="mt-4 flex gap-2">
            <button
              onClick={() => save({ text: dailyVerse.text, reference: dailyVerse.reference })}
              className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] transition ${savedDaily ? "border-primary bg-primary/15 text-primary" : "border-white/15 bg-background/30 text-muted-foreground"}`}
            >
              {savedDaily ? <><Check className="h-3 w-3" /> Saved</> : "Save verse"}
            </button>
            <Link to="/wallpapers" className="flex items-center gap-1.5 rounded-full border border-white/15 bg-background/30 px-3 py-1.5 text-[11px] text-muted-foreground">
              <ImageIcon className="h-3 w-3" /> Wallpaper
            </Link>
          </div>
        </div>
      </div>

      {/* Quick actions grid */}
      <div className="fade-up mt-6 grid grid-cols-2 gap-3" style={{ animationDelay: "120ms" }}>
        <ActionCard to="/feelings" icon={Heart} title="How I feel" subtitle="Verse + prayer" />
        <ActionCard to="/coach" icon={MessageCircle} title="AI Coach" subtitle="Talk to faith" />
        <ActionCard to="/prayer-generator" icon={Wand2} title="Pray for me" subtitle="Voice prayer" />
        <ActionCard to="/bible" icon={BookOpen} title="Online Bible" subtitle="Read Scripture" />
      </div>

      {/* Emergency button */}
      <Link
        to="/feelings"
        search={{ emergency: "1" }}
        className="fade-up mt-5 flex items-center gap-4 rounded-2xl border border-primary/40 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent p-4 backdrop-blur active:scale-[0.99] transition"
        style={{ animationDelay: "180ms" }}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-divine-gradient divine-glow">
          <Zap className="h-5 w-5 text-primary-foreground" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold">Emergency Faith</p>
          <p className="text-xs text-muted-foreground">Instant prayer when you need it most</p>
        </div>
        <ArrowRight className="h-4 w-4 text-muted-foreground" />
      </Link>

      {/* Feelings strip */}
      <SectionTitle title="Begin where you are" subtitle="Tap how you feel" />
      <div className="fade-up -mx-5 overflow-x-auto px-5 pb-2" style={{ animationDelay: "240ms" }}>
        <div className="flex gap-3">
          {feelings.map((f) => (
            <Link key={f.id} to="/feelings" search={{ mood: f.id }}
              className={`glass-card flex h-24 w-24 shrink-0 flex-col items-center justify-center gap-1 bg-gradient-to-br ${f.color} active:scale-[0.97] transition`}>
              <span className="text-2xl">{f.emoji}</span>
              <span className="text-xs font-medium">{f.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Premium card (free users) */}
      {!isPremium && (
        <button
          onClick={() => setPaywall(true)}
          className="fade-up mt-6 w-full block text-left glass-card relative overflow-hidden p-5 active:scale-[0.99] transition"
        >
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-divine-gradient opacity-25 blur-3xl" />
          <div className="relative">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-divine-gradient px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
              <Crown className="h-3 w-3" /> Try HeavenMade+
            </div>
            <p className="mt-3 font-serif text-xl leading-tight">Go deeper. 4 days free.</p>
            <p className="mt-1 text-xs text-muted-foreground">Unlimited AI coach · Faith plans · Wallpapers · Sleep+</p>
            <div className="mt-3 inline-flex items-center gap-1 text-xs text-primary font-semibold">Start trial <ArrowRight className="h-3 w-3" /></div>
          </div>
        </button>
      )}

      {/* Faith Plans */}
      <SectionTitle title="Premium Faith Plans" subtitle="30 days, one heart at a time" link={{ to: "/plans", label: "See all" }} />
      <div className="fade-up -mx-5 overflow-x-auto px-5">
        <div className="flex gap-3 pb-2">
          {faithPlansFull.slice(0, 5).map((p) => (
            <Link
              key={p.id}
              to="/plans/$planId"
              params={{ planId: p.id }}
              className={`relative w-56 shrink-0 overflow-hidden rounded-3xl border border-border bg-gradient-to-br ${p.color} p-5 active:scale-[0.98] transition`}
            >
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-divine-gradient opacity-20 blur-2xl" />
              <div className="relative">
                <span className="text-3xl">{p.emoji}</span>
                <p className="mt-3 font-serif text-base leading-tight">{p.title}</p>
                <p className="mt-1 text-[11px] text-muted-foreground">{p.days} days · Premium</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Stats row */}
      <SectionTitle title="Your walk" subtitle="A quiet record" icon={Award} />
      <div className="fade-up grid grid-cols-3 gap-2">
        <MiniStat value={streak} label="Day streak" />
        <MiniStat value={stats.prayersCompleted} label="Prayers" />
        <MiniStat value={stats.chaptersRead} label="Chapters" />
      </div>

      {/* Devotionals */}
      <SectionTitle title="Today's devotionals" subtitle="Short. Sacred. Stirring." icon={BookOpen} />
      <div className="fade-up space-y-2">
        {devotionals.map((d) => (
          <Link to="/bible" key={d.id} className="glass-card flex items-center justify-between p-4 active:scale-[0.99] transition">
            <div>
              <p className="font-serif text-base">{d.title}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{d.subtitle} · {d.minutes} min read</p>
            </div>
            <ArrowRight className="h-4 w-4 text-muted-foreground" />
          </Link>
        ))}
      </div>

      <SectionTitle title="Sleep with God" subtitle="Drift into rest, held by the Word" icon={Moon} />
      <Link to="/sleep" className="fade-up glass-card flex items-center gap-4 p-4 active:scale-[0.99] transition">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-divine-gradient divine-glow">
          <Moon className="h-5 w-5 text-primary-foreground" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold">Night prayers & scriptures</p>
          <p className="text-xs text-muted-foreground">Guided audio sessions to end your day</p>
        </div>
        <ArrowRight className="h-4 w-4 text-muted-foreground" />
      </Link>

      <PaywallSheet open={paywall} onClose={() => setPaywall(false)} highlight={opens >= 3 ? "You've been showing up. Go deeper — 4 days, free." : undefined} />
    </div>
  );
}

function ActionCard({ to, icon: Icon, title, subtitle }: { to: string; icon: typeof Heart; title: string; subtitle: string }) {
  return (
    <Link to={to} className="glass-card group relative overflow-hidden p-4 transition active:scale-[0.97] hover:bg-white/[0.04]">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-divine-gradient">
        <Icon className="h-5 w-5 text-primary-foreground" strokeWidth={1.8} />
      </div>
      <p className="mt-3 text-sm font-semibold">{title}</p>
      <p className="text-xs text-muted-foreground">{subtitle}</p>
    </Link>
  );
}

function MiniStat({ value, label }: { value: number; label: string }) {
  return (
    <div className="glass-card flex flex-col items-center py-3">
      <span className="font-serif text-2xl">{value}</span>
      <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</span>
    </div>
  );
}

function SectionTitle({ title, subtitle, icon: Icon, link }: { title: string; subtitle?: string; icon?: typeof Heart; link?: { to: string; label: string } }) {
  return (
    <div className="fade-up mt-8 mb-3 flex items-end justify-between">
      <div>
        <h2 className="text-xl">{title}</h2>
        {subtitle && <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p>}
      </div>
      {link ? (
        <Link to={link.to} className="text-xs text-primary font-medium">{link.label} →</Link>
      ) : Icon ? <Icon className="h-4 w-4 text-muted-foreground" /> : null}
    </div>
  );
}
