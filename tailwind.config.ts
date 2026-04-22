import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#05070d",
        panel: "#0f1420",
        mutedPanel: "#121827",
        border: "#283041",
        text: "#e6edf7",
        subtext: "#99a4ba",
        accent: "#8de1ff",
        danger: "#f15f5f",
        warning: "#f7d48b",
        success: "#91e6aa"
      },
      boxShadow: {
        panel: "0 0 0 1px rgba(148,163,184,.18), 0 12px 40px rgba(0,0,0,.45)"
      }
    }
  },
  plugins: []
};

export default config;
