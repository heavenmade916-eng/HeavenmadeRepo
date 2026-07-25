import { createFileRoute } from "@tanstack/react-router";

const VOICE_INSTRUCTIONS = `Voice: A warm, calm, reverent elderly male pastor, around 60 to 75 years old, with a deep but gentle tone.
Delivery: Read Scripture slowly and clearly, with natural breathing, unhurried cadence, and a peaceful comforting presence — like a wise grandfather reading the Bible aloud to family.
Pacing: Noticeably slower than conversational speech. Take natural pauses at commas, semicolons, and periods. Pause briefly after the book/chapter/verse reference before beginning the verse. Never rush.
Tone: Gentle, sincere, emotionally present but never theatrical. Reverent and pastoral. Emphasize meaningful words naturally without exaggeration.
Pronunciation: Clear and precise on every word, including biblical names. Consistent volume throughout.
Avoid: sounding robotic, monotone, synthetic, breathy-whispery, cheerful, energetic, or performative.`;

export const Route = createFileRoute("/api/tts")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const apiKey = process.env.OPENAI_API_KEY;
        if (!apiKey) {
          return new Response("TTS not configured", { status: 500 });
        }

        let payload: { text?: string; reference?: string };
        try {
          payload = await request.json();
        } catch {
          return new Response("Invalid JSON", { status: 400 });
        }

        const text = (payload.text ?? "").toString().trim();
        if (!text) return new Response("Missing text", { status: 400 });

        // Prepend the reference with a pause so the model reads it and then rests.
        const reference = (payload.reference ?? "").toString().trim();
        const spoken = reference ? `${reference}...\n\n${text}` : text;

        // Cap to a safe size per request.
        const input = spoken.slice(0, 3500);

        const upstream = await fetch(
          "https://api.openai.com/v1/audio/speech",
          {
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
          },
        );

        if (!upstream.ok) {
          const errText = await upstream.text().catch(() => "");
          return new Response(errText || "TTS failed", { status: upstream.status });
        }

        return new Response(upstream.body, {
          headers: {
            "Content-Type": "audio/mpeg",
            "Cache-Control": "no-store",
          },
        });
      },
    },
  },
});
