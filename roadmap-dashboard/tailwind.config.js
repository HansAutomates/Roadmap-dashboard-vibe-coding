/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        neon: {
          cyan: "#22d3ee",
          blue: "#38bdf8",
        },
      },
      boxShadow: {
        glow: "0 0 12px rgba(34, 211, 238, 0.45)",
        "glow-sm": "0 0 8px rgba(255, 255, 255, 0.15)",
      },
    },
  },
  plugins: [],
};
