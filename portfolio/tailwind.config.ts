import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: {
      bg: "rgb(var(--bg) / <alpha-value>)", ink: "rgb(var(--ink) / <alpha-value>)",
      muted: "rgb(var(--muted) / <alpha-value>)", blush: "rgb(var(--blush) / <alpha-value>)", coral: "rgb(var(--coral) / <alpha-value>)",
    },
    fontFamily: { sans: ["var(--font-sans)", "system-ui", "sans-serif"], serif: ["var(--font-serif)", "Georgia", "serif"] },
  } },
  plugins: [],
} satisfies Config;
