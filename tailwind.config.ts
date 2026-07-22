import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        sky: {
          50: "#f0f9ff",
          100: "#e0f2fe",
          200: "#bae6fd",
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#0ea5e9",
          600: "#0284c7",
          700: "#0369a1",
        },
        midnight: {
          900: "#0b1023",
          800: "#131a35",
          700: "#1c2447",
          600: "#2a3363",
          accent: "#6d5bd0",
        },
        cloud: "#fdfefe",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      backgroundImage: {
        "sky-day": "linear-gradient(180deg, #e0f2fe 0%, #bae6fd 45%, #7dd3fc 100%)",
        "sky-night": "linear-gradient(180deg, #0b1023 0%, #131a35 55%, #1c2447 100%)",
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(31, 84, 138, 0.15)",
        "glass-dark": "0 8px 32px 0 rgba(0, 0, 0, 0.45)",
      },
      keyframes: {
        drift: {
          "0%": { transform: "translateX(-10%)" },
          "100%": { transform: "translateX(110%)" },
        },
        twinkle: {
          "0%,100%": { opacity: "0.2" },
          "50%": { opacity: "1" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
      animation: {
        drift: "drift 60s linear infinite",
        "drift-slow": "drift 90s linear infinite",
        twinkle: "twinkle 3s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
