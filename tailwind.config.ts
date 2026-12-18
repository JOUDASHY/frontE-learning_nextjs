import type { Config } from "tailwindcss";

// Couleurs de base issues du logo : turquoise #2b7c82 et orangé #e8a535.
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#e8a535", dark: "#a86d0f", light: "#fdf1dc" },
        secondary: { DEFAULT: "#2b7c82", dark: "#1d5a5f", light: "#e4f1f1" },
        ink: "#12302f",
        surface: "#ffffff",
        "surface-alt": "#f4f8f7",
        cream: "#fbf7ef",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 10px 30px rgba(18, 48, 47, 0.07)",
        lift: "0 22px 50px rgba(18, 48, 47, 0.13)",
      },
    },
  },
  plugins: [],
};
export default config;
