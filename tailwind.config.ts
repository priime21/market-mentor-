import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0a0b0f",
        surface: "#12141a",
        "surface-elevated": "#1a1d26",
        border: "#2a2f3a",
        "border-subtle": "#1e222b",
        foreground: "#e8eaed",
        muted: "#8b919e",
        accent: "#3b82f6",
        positive: "#22c55e",
        negative: "#ef4444",
        warning: "#f59e0b",
        neutral: "#6b7280",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
