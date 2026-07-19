import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0B0E14",
        panel: "#10141C",
        "panel-border": "#1E2430",
        text: {
          DEFAULT: "#E7EAF2",
          muted: "#8A93A6"
        },
        ai: {
          DEFAULT: "#7C9EFF",
          dim: "#3E4A7A",
          soft: "rgba(124, 158, 255, 0.1)"
        },
        mobile: {
          DEFAULT: "#43D9A3",
          dim: "#2C7A5D",
          soft: "rgba(67, 217, 163, 0.1)"
        }
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"]
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, rgba(231,234,242,0.06) 1px, transparent 1px), linear-gradient(to right, rgba(231,234,242,0.06) 1px, transparent 1px)"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" }
        }
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        blink: "blink 1s step-end infinite"
      }
    }
  },
  plugins: []
};

export default config;
