import typography from "@tailwindcss/typography";
import containerQueries from "@tailwindcss/container-queries";
import animate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["index.html", "src/**/*.{js,ts,jsx,tsx,html,css}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "oklch(var(--border))",
        input: "oklch(var(--input))",
        ring: "oklch(var(--ring) / <alpha-value>)",
        background: "oklch(var(--background))",
        foreground: "oklch(var(--foreground))",
        primary: {
          DEFAULT: "oklch(var(--primary) / <alpha-value>)",
          foreground: "oklch(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "oklch(var(--secondary) / <alpha-value>)",
          foreground: "oklch(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "oklch(var(--destructive) / <alpha-value>)",
          foreground: "oklch(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "oklch(var(--muted) / <alpha-value>)",
          foreground: "oklch(var(--muted-foreground) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "oklch(var(--accent) / <alpha-value>)",
          foreground: "oklch(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "oklch(var(--popover))",
          foreground: "oklch(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "oklch(var(--card))",
          foreground: "oklch(var(--card-foreground))",
        },
        chart: {
          1: "oklch(var(--chart-1))",
          2: "oklch(var(--chart-2))",
          3: "oklch(var(--chart-3))",
          4: "oklch(var(--chart-4))",
          5: "oklch(var(--chart-5))",
        },
        sidebar: {
          DEFAULT: "oklch(var(--sidebar))",
          foreground: "oklch(var(--sidebar-foreground))",
          primary: "oklch(var(--sidebar-primary))",
          "primary-foreground": "oklch(var(--sidebar-primary-foreground))",
          accent: "oklch(var(--sidebar-accent))",
          "accent-foreground": "oklch(var(--sidebar-accent-foreground))",
          border: "oklch(var(--sidebar-border))",
          ring: "oklch(var(--sidebar-ring))",
        },
        // Circadian extended palette
        "indigo-sleep": "oklch(var(--indigo-sleep) / <alpha-value>)",
        "amber-wake":   "oklch(var(--amber-wake) / <alpha-value>)",
        "violet-light": "oklch(var(--violet-light) / <alpha-value>)",
        "midnight-deep":"oklch(var(--midnight-deep) / <alpha-value>)",
        "purple-rem":   "oklch(var(--purple-rem) / <alpha-value>)",
        "glass-border": "oklch(var(--glass-border) / <alpha-value>)",
        "glass-overlay":"oklch(var(--glass-overlay) / <alpha-value>)",
        "glow-indigo":  "oklch(var(--glow-indigo) / <alpha-value>)",
        "glow-amber":   "oklch(var(--glow-amber) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgba(0,0,0,0.05)",
        "glass-sm": "0 4px 16px rgba(0, 0, 0, 0.10), inset 0 1px 0 rgba(255,255,255,0.05)",
        "glass-md": "0 8px 32px rgba(0, 0, 0, 0.20), inset 0 1px 0 rgba(255,255,255,0.05)",
        "glass-lg": "0 16px 48px rgba(0, 0, 0, 0.30), inset 0 1px 0 rgba(255,255,255,0.07)",
        "subtle": "0 1px 3px rgba(0,0,0,0.3)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "wave-pulse": {
          "0%, 100%": { transform: "scaleY(1)", opacity: "1" },
          "50%": { transform: "scaleY(1.25)", opacity: "0.7" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "glow-pulse": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        "circadian-shift": {
          "0%":   { filter: "hue-rotate(0deg)" },
          "50%":  { filter: "hue-rotate(20deg)" },
          "100%": { filter: "hue-rotate(0deg)" },
        },
        "ripple": {
          "0%":   { transform: "scale(0.8)", opacity: "1" },
          "100%": { transform: "scale(2.4)", opacity: "0" },
        },
        "slide-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
        "breath-1-5hz": {
          "0%, 100%": { opacity: "0.4", transform: "scale(0.95)" },
          "50%": { opacity: "0.7", transform: "scale(1.05)" },
        },
        "hypnogram-throb": {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        "orb-fluid": {
          "0%":   { transform: "scale(1)" },
          "50%":  { transform: "scale(1.03)" },
          "100%": { transform: "scale(1)" },
        },
      },
      animation: {
        "accordion-down":   "accordion-down 0.2s ease-out",
        "accordion-up":     "accordion-up 0.2s ease-out",
        "wave-pulse":       "wave-pulse 2s ease-in-out infinite",
        "float":            "float 3s ease-in-out infinite",
        "glow-pulse":       "glow-pulse 3s ease-in-out infinite",
        "circadian-shift":  "circadian-shift 8s ease-in-out infinite",
        "ripple":           "ripple 1.8s ease-out infinite",
        "slide-up":         "slide-up 0.4s ease-out",
        "breath-1-5hz":     "breath-1-5hz 0.667s ease-in-out infinite",
        "hypnogram-throb":  "hypnogram-throb 0.667s ease-in-out infinite",
        "orb-fluid":        "orb-fluid 4s ease-in-out infinite",
      },
    },
  },
  plugins: [typography, containerQueries, animate],
};
