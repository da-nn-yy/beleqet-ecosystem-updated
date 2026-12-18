import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warm near-black, deep green and lime on an off-white page
        primary: "#14140F",
        primary2: "#24241D",
        brandGreen: "#0E6B4A",
        darkGreen: "#0A5238",
        success: "#22C55E",
        cyanAccent: "#38BDF8",
        orangeAccent: "#F97316",
        redAccent: "#E2552E",
        purpleAccent: "#7C3AED",
        pageBg: "#F5F4EF",
        muted: "#62615A",
        border: "#E6E4DC",
        ink: "#14140F",
        lime: "#DDF46A",
        limeTint: "#F6FADF",
        cream: "#FAF9F5",
        sand: "#F5F4EF",
        stone: "#EBE9E1",
        peach: "#FFBC80",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(4,22,3,0.06), 0 1px 1px rgba(4,22,3,0.04)",
        cardHover: "0 8px 24px rgba(4,22,3,0.10)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
