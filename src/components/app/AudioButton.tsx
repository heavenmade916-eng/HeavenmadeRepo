import { Volume2, Square, Loader2, Lock } from "lucide-react";
import { useRef, useState } from "react";
import { usePremium } from "@/lib/store";
import { PaywallSheet } from "./PaywallSheet";
import { toast } from "sonner";

export function AudioButton({
  text,
  reference,
  label = "Listen",
  paywallTitle = "Audio is Premium",
  paywallHighlight = "Listen with a warm, natural voice. Unlock with HeavenMade+.",
}: {
  text: string;
  reference?: string;
  label?: string;
  paywallTitle?: string;
  paywallHighlight?: string;
}) {
  const { isPremium } = usePremium();
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [paywall, setPaywall] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const urlRef = useRef<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const stop = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (urlRef.current) {
      URL.revokeObjectURL(urlRef.current);
      urlRef.current = null;
    }
    setPlaying(false);
    setLoading(false);
  };

  const toggle = async () => {
    if (!isPremium) {
      setPaywall(true);
      return;
    }
    if (playing || loading) {
      stop();
      return;
    }
    if (!text.trim()) return;
    setLoading(true);
    const ac = new AbortController();
    abortRef.current = ac;
    try {
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, reference }),
        signal: ac.signal,
      });
      if (!res.ok) throw new Error("TTS failed");
      const blob = await res.blob();
      if (ac.signal.aborted) return;
      const url = URL.createObjectURL(blob);
      urlRef.current = url;
      const audio = new Audio(url);
      audio.onended = stop;
      audio.onerror = () => { toast.error("Playback error"); stop(); };
      audioRef.current = audio;
      setLoading(false);
      setPlaying(true);
      await audio.play();
    } catch (err) {
      if ((err as Error)?.name === "AbortError") return;
      toast.error("Could not generate audio");
      stop();
    }
  };

  return (
    <>
      <button
        onClick={toggle}
        className="flex items-center gap-1.5 rounded-full border border-border bg-background/40 px-3 py-2 text-xs text-muted-foreground hover:text-foreground transition active:scale-95"
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : playing ? (
          <Square className="h-4 w-4" fill="currentColor" />
        ) : (
          <Volume2 className="h-4 w-4" />
        )}
        {label}
        {!isPremium && <Lock className="h-3 w-3 text-primary" />}
      </button>
      <PaywallSheet
        open={paywall}
        onClose={() => setPaywall(false)}
        title={paywallTitle}
        highlight={paywallHighlight}
      />
    </>
  );
}
