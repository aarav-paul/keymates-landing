import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#0A0D0A", // page background — green-tinted near-black
          900: "#0E120E",
          850: "#121712",
          800: "#161C16",
          700: "#1D241D",
          600: "#2A332A",
        },
        sage: {
          200: "#D6E4CE",
          300: "#C0D6B4",
          400: "#A9C69B", // primary accent
          500: "#8FAF80",
          600: "#6E8F62",
          700: "#4C6644",
          900: "#233020",
        },
        cream: {
          50: "#F2F0E8",
          100: "#E9E6DB",
          300: "#C9C6B9",
          500: "#9AA093",
          600: "#7E857A",
        },
        amber: {
          soft: "#D9BC85",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(169,198,155,0.22), 0 0 44px -8px rgba(169,198,155,0.28)",
        "glow-sm": "0 0 0 1px rgba(169,198,155,0.16), 0 0 26px -10px rgba(169,198,155,0.22)",
        card: "0 1px 0 0 rgba(242,240,232,0.04) inset, 0 20px 50px -20px rgba(0,0,0,0.6)",
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseDot: {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "1" },
        },
        drift: {
          "0%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(0,-14px,0)" },
          "100%": { transform: "translate3d(0,0,0)" },
        },
      },
      animation: {
        rise: "rise 0.7s cubic-bezier(0.22,1,0.36,1) both",
        pulseDot: "pulseDot 2.2s ease-in-out infinite",
        drift: "drift 9s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
