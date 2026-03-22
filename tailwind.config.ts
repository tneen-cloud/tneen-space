import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "cyber-bg": "#050505",
        "cyber-surface": "#0a0a0f",
        cyan: {
          DEFAULT: "#00F0FF",
          dim: "#00b8cc",
        },
        crimson: {
          DEFAULT: "#FF0055",
          dim: "#cc0044",
        },
      },
      fontFamily: {
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
        display: ["var(--font-orbitron)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "cyber-grid": `
          linear-gradient(rgba(0,240,255,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,240,255,0.03) 1px, transparent 1px)
        `,
      },
      backgroundSize: {
        "cyber-grid": "60px 60px",
      },
      animation: {
        "scan-down": "scanDown 3s linear infinite",
        "term-blink": "termBlink 1s step-end infinite",
        "pulse-ring": "pulseRing 2.5s cubic-bezier(0.215, 0.61, 0.355, 1) infinite",
        "data-stream": "dataStream 4s linear infinite",
      },
      keyframes: {
        scanDown: {
          "0%": { transform: "translateY(-100%)", opacity: "0" },
          "5%": { opacity: "1" },
          "95%": { opacity: "1" },
          "100%": { transform: "translateY(2000%)", opacity: "0" },
        },
        termBlink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.95)", opacity: "0.8" },
          "70%": { transform: "scale(1.05)", opacity: "0" },
          "100%": { transform: "scale(0.95)", opacity: "0" },
        },
        dataStream: {
          "0%": { backgroundPosition: "0% 0%" },
          "100%": { backgroundPosition: "0% 200%" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
