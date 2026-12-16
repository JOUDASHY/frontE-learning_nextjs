import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#b8911f", dark: "#856a12", light: "#fbf3d3" },
        secondary: { DEFAULT: "#176456", dark: "#104c41", light: "#e8f3ee" },
        ink: "#17231f",
        surface: "#ffffff",
        "surface-alt": "#f6f8f5",
        cream: "#ffffff",
      },
    },
  },
  plugins: [],
};
export default config;
