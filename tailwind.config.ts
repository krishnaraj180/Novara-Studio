import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/pages/**/*.{js,ts,jsx,tsx,mdx}", "./src/components/**/*.{js,ts,jsx,tsx,mdx}", "./src/app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: { ink: "hsl(var(--color-ink) / <alpha-value>)", surface: "hsl(var(--color-surface) / <alpha-value>)", primary: "hsl(var(--color-primary) / <alpha-value>)", accent: "hsl(var(--color-accent) / <alpha-value>)", muted: "hsl(var(--color-muted) / <alpha-value>)", line: "hsl(var(--color-line) / <alpha-value>)" },
      fontFamily: { display: ["var(--font-space-grotesk)"], body: ["var(--font-manrope)"] },
    },
  },
  plugins: [],
};

export default config;
