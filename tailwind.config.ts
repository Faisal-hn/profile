import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        muted: "var(--muted)",
        faint: "var(--faint)",
        card: "var(--card)",
        art: "var(--art)",
        chip: "var(--chip)",
        bar: "var(--bar)",
        border: "var(--border)",
        strong: "var(--strong)",
        accent: "var(--accent)",
        good: "var(--good)",
        bad: "var(--bad)",
        warn: "var(--warn)",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "sans-serif"],
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
export default config;
