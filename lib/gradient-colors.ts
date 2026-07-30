// Content data (app-data.ts, content.ts) stores decorative background colors
// as Tailwind gradient utility strings, e.g. "from-blue-400/30 to-purple-500/20"
// — a web-only pattern (bg-gradient-to-br + those classes). RN has no CSS
// background-image, so every screen that renders one of these needs an
// actual LinearGradient; this parses the string into a 2-stop color pair.
const TAILWIND_COLORS: Record<string, string> = {
  "blue-400": "#60a5fa",
  "blue-500": "#3b82f6",
  "purple-500": "#a855f7",
  "emerald-400": "#34d399",
  "emerald-500": "#10b981",
  "teal-500": "#14b8a6",
  "sky-400": "#38bdf8",
  "sky-500": "#0ea5e9",
  "indigo-500": "#6366f1",
  "violet-400": "#a78bfa",
  "violet-500": "#8b5cf6",
  "fuchsia-500": "#d946ef",
  "amber-400": "#fbbf24",
  "amber-500": "#f59e0b",
  "orange-400": "#fb923c",
  "orange-500": "#f97316",
  "yellow-400": "#facc15",
  "yellow-500": "#eab308",
  "rose-400": "#fb7185",
  "rose-500": "#f43f5e",
  "pink-500": "#ec4899",
  "cyan-500": "#06b6d4",
};

function hexToRgba(hex: string, alphaPercent: number) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alphaPercent / 100})`;
}

export function parseTailwindGradient(spec: string): [string, string] {
  const matches = [...spec.matchAll(/(?:from|to)-([a-z]+-\d+)(?:\/(\d+))?/g)];
  const stops = matches.map((m) => {
    const hex = TAILWIND_COLORS[m[1]] ?? "#1a1f2e";
    const alpha = m[2] ? Number(m[2]) : 100;
    return hexToRgba(hex, alpha);
  });
  return [stops[0] ?? "#1a1f2e", stops[1] ?? stops[0] ?? "#1a1f2e"];
}
