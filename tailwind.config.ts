import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: { DEFAULT: "#fdf6f3" },
        latte: { DEFAULT: "#e8d5c4" },
        mocha: { DEFAULT: "#6f4e37" },
        espresso: { DEFAULT: "#3e2723" },
        terracotta: { DEFAULT: "#c1666b" },
        olive: { DEFAULT: "#6b8e23" }
      },
      fontFamily: {
        display: ["'Playfair Display', 'serif'"],
        sans: ["'Inter', 'sans-serif'"],
      }
    }
  },
  plugins: [],
};

export default config;
