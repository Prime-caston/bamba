import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#191a17",
        paper: "#f6f5f0",
        acid: "#d8f24a",
      },
      fontFamily: {
        sans: ["Century Gothic", "Arial", "sans-serif"],
        display: ["Diner", "Arial", "sans-serif"],
        serif: ["Tinos", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
