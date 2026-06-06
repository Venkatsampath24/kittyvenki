/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./index.html",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Playfair Display", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        wine: "#2b0d17",
        roseglow: "#ff6f9e",
        champagne: "#f7d6a1",
        emeraldnight: "#0f2e2b",
      },
    },
  },
  plugins: [],
}
