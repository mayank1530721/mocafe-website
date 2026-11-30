/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: { DEFAULT: "#fdfaf6" },
        latte: { DEFAULT: "#e8d5c4" },
        mocha: { DEFAULT: "#6f4e37" },
        espresso: { DEFAULT: "#3e2723" },
        terracotta: { DEFAULT: "#c1666b" },
        olive: { DEFAULT: "#808000" },
      },
      fontFamily: {
        display: ["'Playfair Display', 'serif' ],
        sans: ["'Inter', 'sans-serif' ],
      },
    },
  },
  plugins: [],
}
