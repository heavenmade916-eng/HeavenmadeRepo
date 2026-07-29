// Text-to-speech for verses/prayers, called by the mobile app's AudioButton
// (see mobile/components/app/AudioButton.tsx) via supabase.functions.invoke.
// Client expects { audio: "<base64 mp3>" } — expo-audio needs a local file
// URI to play, not a stream, so the client writes this to a scratch cache
// file itself; this function just proxies OpenAI and returns the bytes as
// base64 JSON.
import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

const VOICE_INSTRUCTIONS = `Voice: A warm, calm, reverent elderly male pastor, around 60 to 75 years old, with a deep but gentle tone.
Delivery: Read Scripture slowly and clearly, with natural breathing, unhurried cadence, and a peaceful comforting presence — like a wise grandfather reading the Bible aloud to family.
Pacing: Noticeably slower than conversational speech. Take natural pauses at commas, semicolons, and periods. Pause briefly after the book/chapter/verse reference before beginning the verse. Never rush.
Tone: Gentle, sincere, emotionally present but never theatrical. Reverent and pastoral. Emphasize meaningful words naturally without exaggeration.
Pronunciation: Clear and precise on every word, including biblical names. Consistent volume throughout.
Avoid: sounding robotic, monotone, synthetic, breathy-whispery, cheerful, energetic, or performative.`;

function bytesToBase64(bytes: Uint8Array): string {
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

export default {
  // Client-facing: any request carrying the app's own publishable apikey.
  // No per-user identity needed — same trust boundary as the original
  // web route (the app's own premium gate decides whether to call this).
  fetch: withSupabase({ auth: ["publishable"] }, async (req) => {
    const apiKey = Deno.env.get("OPENAI_API_KEY");
    if (!apiKey) return Response.json({ error: "TTS not configured" }, { status: 500 });

    let payload: { text?: string; reference?: string };
    try {
      payload = await req.json();
    } catch {
      return Response.json({ error: "Invalid JSON" }, { status: 400 });
    }

    const text = (payload.text ?? "").toString().trim();
    if (!text) return Response.json({ error: "Missing text" }, { status: 400 });

    // Prepend the reference with a pause so the model reads it and then rests.
    const reference = (payload.reference ?? "").toString().trim();
    const spoken = reference ? `${reference}...\n\n${text}` : text;

    // Cap to a safe size per request.
    const input = spoken.slice(0, 3500);

    const upstream = await fetch("https://api.openai.com/v1/audio/speech", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini-tts",
        input,
        voice: "onyx",
        instructions: VOICE_INSTRUCTIONS,
        response_format: "mp3",
        speed: 0.92,
      }),
    });

    if (!upstream.ok) {
      const errText = await upstream.text().catch(() => "");
      return Response.json({ error: errText || "TTS failed" }, { status: upstream.status });
    }

    const bytes = new Uint8Array(await upstream.arrayBuffer());
    return Response.json({ audio: bytesToBase64(bytes) });
  }),
};
