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
        primary: { DEFAULT: "#e4c542", dark: "#8f7410", light: "#fbf4d5" },
        secondary: { DEFAULT: "#176456", dark: "#104c41", light: "#e7f2ec" },
        ink: "#192c27",
      },
    },
  },
  plugins: [],
};
export default config;
