/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#0B1220",
          900: "#0F1729",
          800: "#161F36",
          700: "#212C48",
        },
        signal: {
          400: "#F7B84B",
          500: "#F5A623",
          600: "#D98A0F",
        },
        stage: {
          applied: "#5B8DEF",
          interview: "#F5A623",
          offer: "#2FBF71",
          rejected: "#E5533D",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
