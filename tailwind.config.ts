import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: "#14171A",
          light: "#1D2126",
          lighter: "#262B31",
        },
        offwhite: "#F5F3EC",
        paper: "#EFEDE4",
        lime: {
          DEFAULT: "#C6F135",
          dark: "#A3CC1F",
          dim: "#8FB01E",
        },
        steel: {
          DEFAULT: "#5B6169",
          light: "#8A909A",
          50: "#F2F2F0",
        },
        rust: "#FF6A39",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.045em",
      },
      backgroundImage: {
        "grain": "url('/grain.svg')",
      },
      boxShadow: {
        lime: "0 0 0 1px rgba(198,241,53,0.4), 0 8px 24px -8px rgba(198,241,53,0.35)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "needle-sweep": {
          "0%": { transform: "rotate(-58deg)" },
          "100%": { transform: "rotate(58deg)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
