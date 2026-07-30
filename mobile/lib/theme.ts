// Mirrors src/styles.css's OKLCH design tokens, converted to sRGB hex/rgba
// for React Native. Keep in sync with tailwind.config.js colors.

export const colors = {
  background: "#090d18",
  foreground: "#f4f2ea",
  card: "#131826",
  cardForeground: "#f4f2ea",
  popover: "#0f1320",
  popoverForeground: "#f4f2ea",
  primary: "#fbc044",
  primaryForeground: "#0c111f",
  secondary: "#1d2335",
  secondaryForeground: "#f4f2ea",
  muted: "#1a1f2e",
  mutedForeground: "#beb6a9",
  accent: "#e8a95c",
  accentForeground: "#0c111f",
  destructive: "#f94144",
  destructiveForeground: "#f8f8f8",
  border: "rgba(255,255,255,0.10)",
  input: "rgba(255,255,255,0.10)",
  ring: "rgba(251,192,68,0.5)",
  divine: "#ffdf6d",
  divineForeground: "#090d18",
  glass: "rgba(255,255,255,0.05)",
} as const;

export const gradients = {
  // --gradient-divine: 135deg, gold -> amber -> brown
  divine: ["#ffdf6d", "#ed9c55", "#b95c3a"] as [string, string, string],
  divineLocations: [0, 0.5, 1] as [number, number, number],
  // --gradient-night: radial navy backdrop, approximated as top->bottom linear
  night: ["#161d37", "#04050d"] as [string, string],
  // --gradient-card: 140deg translucent glass sheen
  card: ["rgba(255,255,255,0.07)", "rgba(255,255,255,0.02)"] as [string, string],
  // --gradient-glow: radial primary glow used behind halos
  glow: ["rgba(251,192,68,0.35)", "rgba(251,192,68,0)"] as [string, string],
};

export const shadows = {
  // --shadow-divine: CSS uses a -20px spread on both layers, which keeps the
  // glow tight and mostly invisible against a dark backdrop. RN's shadow API
  // has no spread control, so a literal port of the CSS radius/opacity reads
  // as a much more visible halo than the web app actually shows. Toned down
  // to approximate the same barely-there bloom.
  divine: {
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 4,
  },
  // --shadow-glass
  glass: {
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 8,
  },
  // --shadow-elevated
  elevated: {
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.45,
    shadowRadius: 28,
    elevation: 12,
  },
} as const;

export const highlightSwatch: Record<"yellow" | "blue" | "green" | "orange" | "purple", string> = {
  yellow: "#fde047",
  blue: "#7dd3fc",
  green: "#6ee7b7",
  orange: "#fdba74",
  purple: "#f0abfc",
};

export const radius = {
  sm: 12,
  md: 14,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 28,
  "4xl": 32,
} as const;
