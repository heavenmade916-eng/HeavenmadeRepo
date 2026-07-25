import { createFileRoute, useNavigate, redirect } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Sparkles, Mail, Loader2 } from "lucide-react";
import heroImg from "@/assets/hero-heaven.jpg";

export const Route = createFileRoute("/auth")({
  ssr: false,
  beforeLoad: async () => {
    const { data } = await supabase.auth.getUser();
    if (data.user) {
      throw redirect({ to: "/" });
    }
  },
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleEmail(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email, password,
          options: { emailRedirectTo: window.location.origin },
        });
        if (error) throw error;
        toast.success("Welcome to HeavenMade. Check your email to confirm.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        navigate({ to: "/" });
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    setLoading(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin },
    });
    if (error) {
      toast.error("Google sign-in failed");
      setLoading(false);
      return;
    }
    // Supabase redirects the browser to Google; no further action needed here.
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <img
        src={heroImg}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
      <div className="pointer-events-none absolute inset-0 particles" />

      <div className="relative z-10 flex min-h-screen flex-col px-6 pt-20 pb-8">
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <div className="divine-halo inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-divine-gradient">
            <Sparkles className="h-8 w-8 text-primary-foreground" strokeWidth={1.5} />
          </div>
          <h1 className="mt-6 text-5xl text-divine">HeavenMade</h1>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Faith made beautiful. A sanctuary of prayer, Scripture, and peace —
            crafted for the moments that matter.
          </p>
        </div>

        <div className="glass-card mt-6 space-y-4 p-6 fade-up">
          <div className="flex rounded-full bg-muted/50 p-1 text-sm">
            <button
              type="button"
              onClick={() => setMode("signin")}
              className={`flex-1 rounded-full py-2 transition ${mode === "signin" ? "bg-divine-gradient text-primary-foreground" : "text-muted-foreground"}`}
            >Sign in</button>
            <button
              type="button"
              onClick={() => setMode("signup")}
              className={`flex-1 rounded-full py-2 transition ${mode === "signup" ? "bg-divine-gradient text-primary-foreground" : "text-muted-foreground"}`}
            >Create account</button>
          </div>

          <form onSubmit={handleEmail} className="space-y-3">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full rounded-xl border border-border bg-background/40 py-3 pl-11 pr-4 text-sm placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
              />
            </div>
            <input
              type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
              placeholder="Password" minLength={6}
              className="w-full rounded-xl border border-border bg-background/40 py-3 px-4 text-sm placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
            />
            <button
              type="submit" disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-divine-gradient py-3 text-sm font-semibold text-primary-foreground divine-glow disabled:opacity-60"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              {mode === "signup" ? "Begin your journey" : "Continue"}
            </button>
          </form>

          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <div className="h-px flex-1 bg-border" />or<div className="h-px flex-1 bg-border" />
          </div>

          <button
            type="button" onClick={handleGoogle} disabled={loading}
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-border bg-background/40 py-3 text-sm font-medium transition hover:bg-background/60 disabled:opacity-60"
          >
            <GoogleIcon /> Continue with Google
          </button>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground/70">
          "Come to me, all you who are weary..." — Matthew 11:28
        </p>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24">
      <path fill="#EA4335" d="M5.27 9.76A7.08 7.08 0 0 1 16.42 6.5l3.36-3.36A11.96 11.96 0 0 0 1.24 8.84l4.03 0.92Z"/>
      <path fill="#34A853" d="M16.04 18.01A7.4 7.4 0 0 1 12 19.1c-3.13 0-5.79-2.06-6.74-4.9l-4.04 0.93A11.96 11.96 0 0 0 12 24c2.93 0 5.59-1.05 7.69-2.79l-3.65-3.2Z"/>
      <path fill="#4A90E2" d="M19.69 21.21c2.19-2 3.43-5 3.43-8.46 0-0.69-0.07-1.36-0.18-2H12v4.26h6.32a5.6 5.6 0 0 1-2.28 3.79l3.65 3.2Z"/>
      <path fill="#FBBC05" d="M5.26 14.2A7.1 7.1 0 0 1 4.9 12c0-0.78 0.13-1.53 0.37-2.24L1.24 8.84a12.02 12.02 0 0 0 0 6.32l4.02-0.96Z"/>
    </svg>
  );
}
