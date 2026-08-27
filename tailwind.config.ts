import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── Brand Obsidian Dark Theme ─────────────────────────────
        obsidian: {
          DEFAULT: "#0B0D10",
          card: "#14171D",
          border: "#222733",
          hover: "#1A1E28",
        },
        // ── Energy Accents ─────────────────────────────────────────
        volt: {
          DEFAULT: "#CCFF00",
          dim: "#AADA00",
          muted: "#E6FF66",
        },
        cyan: {
          metric: "#00E5FF",
        },
        coral: {
          alert: "#FF4757",
          soft: "#FF6B78",
        },
        // ── Neutral Grays ──────────────────────────────────────────
        slate: {
          muted: "#8E95A5",
          subtle: "#555E73",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.25rem",
        "4xl": "1.5rem",
      },
      boxShadow: {
        "volt-glow": "0 0 24px rgba(204, 255, 0, 0.25)",
        "card": "0 2px 8px rgba(0,0,0,0.4)",
      },
      animation: {
        "pulse-slow": "pulse 3s ease-in-out infinite",
        "fade-in": "fadeIn 0.2s ease-out",
        "slide-up": "slideUp 0.25s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;