import { useRef, useState } from "react";
import { ActivityIndicator, Pressable, Text } from "react-native";
import { Volume2, Square, Lock } from "lucide-react-native";
import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from "expo-audio";
import { File, Paths } from "expo-file-system";
import { supabase } from "@/lib/supabase/client";
import { usePremium } from "@/lib/store";
import { toast } from "@/lib/toast";
import { colors } from "@/lib/theme";
import { PaywallSheet } from "./PaywallSheet";

let audioModeConfigured = false;

// Calls the `tts` Supabase Edge Function (supabase/functions/tts), which
// proxies OpenAI gpt-4o-mini-tts and returns { audio: "<base64 mp3>" }. The
// bytes get written to a scratch cache file since expo-audio needs a URI,
// not raw bytes — the file is deleted again as soon as playback stops.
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
  const playerRef = useRef<AudioPlayer | null>(null);
  const fileRef = useRef<File | null>(null);

  const stop = () => {
    try {
      playerRef.current?.remove();
    } catch {}
    playerRef.current = null;
    if (fileRef.current) {
      try {
        fileRef.current.delete();
      } catch {}
      fileRef.current = null;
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
    try {
      if (!audioModeConfigured) {
        await setAudioModeAsync({ playsInSilentMode: true, allowsRecording: false });
        audioModeConfigured = true;
      }
      const { data, error } = await supabase.functions.invoke<{ audio: string }>("tts", {
        body: { text, reference },
      });
      if (error || !data?.audio) throw error ?? new Error("TTS failed");

      const file = new File(Paths.cache, `hm-tts-${Date.now()}.mp3`);
      file.create({ overwrite: true });
      file.write(data.audio, { encoding: "base64" });
      fileRef.current = file;

      const player = createAudioPlayer(file.uri);
      playerRef.current = player;
      player.addListener("playbackStatusUpdate", (status) => {
        if (status.didJustFinish) stop();
      });
      setLoading(false);
      setPlaying(true);
      player.play();
    } catch {
      toast.error("Could not generate audio");
      stop();
    }
  };

  return (
    <>
      <Pressable
        onPress={toggle}
        className="flex-row items-center gap-1.5 self-start rounded-full border border-border bg-background/40 px-3 py-2 active:scale-95"
      >
        {loading ? (
          <ActivityIndicator size="small" color={colors.mutedForeground} />
        ) : playing ? (
          <Square size={16} color={colors.mutedForeground} fill={colors.mutedForeground} />
        ) : (
          <Volume2 size={16} color={colors.mutedForeground} />
        )}
        <Text className="font-sans text-xs text-muted-foreground">{label}</Text>
        {!isPremium && <Lock size={12} color={colors.primary} />}
      </Pressable>
      <PaywallSheet open={paywall} onClose={() => setPaywall(false)} title={paywallTitle} highlight={paywallHighlight} />
    </>
  );
}
