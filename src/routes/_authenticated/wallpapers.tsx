import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { ArrowLeft, Download, Crown, Shuffle, Sparkles } from "lucide-react";
import { wallpaperTemplates, moodVariants } from "@/lib/content";
import { usePremium } from "@/lib/store";
import { PaywallSheet } from "@/components/app/PaywallSheet";

export const Route = createFileRoute("/_authenticated/wallpapers")({
  ssr: false,
  component: WallpapersPage,
});

const verses = Object.values(moodVariants).flat();

const formats = [
  { id: "phone", label: "Lock screen", w: 270, h: 540, aspect: "9 / 18" },
  { id: "story", label: "Story", w: 270, h: 480, aspect: "9 / 16" },
  { id: "square", label: "Post", w: 360, h: 360, aspect: "1 / 1" },
] as const;

function WallpapersPage() {
  const navigate = useNavigate();
  const { isPremium } = usePremium();
  const [templateId, setTemplateId] = useState(wallpaperTemplates[0].id);
  const [formatId, setFormatId] = useState<(typeof formats)[number]["id"]>("phone");
  const [verseIdx, setVerseIdx] = useState(0);
  const [paywall, setPaywall] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const template = wallpaperTemplates.find((t) => t.id === templateId)!;
  const format = formats.find((f) => f.id === formatId)!;
  const verse = verses[verseIdx % verses.length];

  function shuffle() {
    setVerseIdx((v) => v + 1);
  }

  async function download() {
    if (!isPremium) {
      setPaywall(true);
      return;
    }
    // Render via SVG → PNG download
    const w = 1080;
    const h = format.id === "phone" ? 2160 : format.id === "story" ? 1920 : 1080;
    const isLight = template.id === "minimal";
    const fg = isLight ? "#1a1414" : "#f7f0e0";
    const acc = template.accent;
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'>
      <defs>
        <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
          ${template.bg.match(/#[0-9a-f]{6}/gi)?.map((c, i, arr) => `<stop offset='${(i / (arr.length - 1)) * 100}%' stop-color='${c}'/>`).join("")}
        </linearGradient>
      </defs>
      <rect width='${w}' height='${h}' fill='url(#g)'/>
      <foreignObject x='80' y='${h * 0.35}' width='${w - 160}' height='${h * 0.5}'>
        <div xmlns='http://www.w3.org/1999/xhtml' style="font-family: 'Fraunces', Georgia, serif; color:${fg}; text-align:center; line-height:1.25;">
          <div style='font-size:60px; font-style:italic; letter-spacing:-0.02em;'>"${escapeXml(verse.verse)}"</div>
          <div style='margin-top:48px; font-size:34px; color:${acc}; letter-spacing:0.2em; text-transform:uppercase; font-family:Inter,sans-serif;'>${escapeXml(verse.reference)}</div>
          <div style='margin-top:80px; font-size:22px; color:${acc}; letter-spacing:0.4em; text-transform:uppercase; font-family:Inter,sans-serif; opacity:0.7;'>HeavenMade</div>
        </div>
      </foreignObject>
    </svg>`;
    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0, w, h);
      canvas.toBlob((png) => {
        if (!png) return;
        const a = document.createElement("a");
        a.href = URL.createObjectURL(png);
        a.download = `heavenmade-${template.id}-${format.id}.png`;
        a.click();
        URL.revokeObjectURL(a.href);
      });
      URL.revokeObjectURL(url);
    };
    img.src = url;
  }

  return (
    <div className="mx-auto max-w-md px-5 pt-10 pb-32">
      <button onClick={() => navigate({ to: "/profile" })} className="flex items-center gap-2 text-sm text-muted-foreground">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <div className="fade-up mt-6 flex items-start gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-divine-gradient divine-glow">
          <Sparkles className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-3xl leading-none">Verse Wallpapers</h1>
          <p className="mt-1 text-xs text-muted-foreground">Take the Word with you — phone, story, post.</p>
        </div>
      </div>

      {/* Preview */}
      <div className="fade-up mt-6 flex justify-center" style={{ animationDelay: "60ms" }}>
        <div
          ref={ref}
          className="overflow-hidden rounded-3xl shadow-2xl border border-white/5"
          style={{
            width: format.w,
            aspectRatio: format.aspect,
            background: template.bg,
            color: template.id === "minimal" ? "#1a1414" : "#f7f0e0",
          }}
        >
          <div className="flex h-full flex-col items-center justify-center px-6 text-center">
            <p className="font-serif text-base italic leading-snug">"{verse.verse}"</p>
            <p
              className="mt-4 text-[10px] uppercase tracking-[0.25em]"
              style={{ color: template.accent }}
            >
              {verse.reference}
            </p>
            <p
              className="mt-8 text-[8px] uppercase tracking-[0.4em] opacity-60"
              style={{ color: template.accent }}
            >
              HeavenMade
            </p>
          </div>
        </div>
      </div>

      {/* Format */}
      <div className="fade-up mt-6 grid grid-cols-3 gap-2" style={{ animationDelay: "120ms" }}>
        {formats.map((f) => (
          <button
            key={f.id}
            onClick={() => setFormatId(f.id)}
            className={`rounded-xl border py-2.5 text-xs font-medium transition ${
              f.id === formatId ? "border-primary bg-divine-gradient text-primary-foreground" : "border-border bg-background/40 text-muted-foreground"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Templates */}
      <p className="fade-up mt-5 text-xs uppercase tracking-wider text-muted-foreground">Style</p>
      <div className="fade-up mt-2 -mx-5 overflow-x-auto px-5">
        <div className="flex gap-2 pb-2">
          {wallpaperTemplates.map((t) => (
            <button
              key={t.id}
              onClick={() => setTemplateId(t.id)}
              className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border text-[10px] font-medium transition ${
                t.id === templateId ? "border-primary scale-105" : "border-border opacity-80"
              }`}
              style={{ background: t.bg, color: t.id === "minimal" ? "#1a1414" : "#fff" }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-2">
        <button
          onClick={shuffle}
          className="flex items-center justify-center gap-2 rounded-2xl border border-border bg-background/40 py-3.5 text-sm font-medium"
        >
          <Shuffle className="h-4 w-4" /> New verse
        </button>
        <button
          onClick={download}
          className="flex items-center justify-center gap-2 rounded-2xl bg-divine-gradient py-3.5 text-sm font-semibold text-primary-foreground divine-glow"
        >
          {isPremium ? <><Download className="h-4 w-4" /> Save</> : <><Crown className="h-4 w-4" /> Unlock</>}
        </button>
      </div>

      <PaywallSheet open={paywall} onClose={() => setPaywall(false)} title="Unlock verse wallpapers" highlight="Phone, story, and post-ready downloads." />
    </div>
  );
}

function escapeXml(s: string) {
  return s.replace(/[<>&'"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" }[c]!));
}
