/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0F172A",
          50: "#F5F7FA",
          100: "#E4E9F1",
          400: "#5B6B8C",
          600: "#2A3752",
          800: "#131E33",
          900: "#0F172A",
          950: "#0A0F1D",
        },
        royal: {
          DEFAULT: "#2563EB",
          50: "#EFF4FF",
          100: "#DCE7FE",
          300: "#93B4FB",
          500: "#2563EB",
          600: "#1D4ED8",
          700: "#1E40AF",
        },
        sand: "#F6F5F1",
        ink: "#3A3F4B",
      },
      fontFamily: {
        display: ['"Fraunces"', "serif"],
        body: ['"Inter"', "sans-serif"],
        mono: ['"IBM Plex Mono"', "monospace"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      maxWidth: {
        "8xl": "1440px",
      },
      boxShadow: {
        premium: "0 20px 60px -15px rgba(15,23,42,0.25)",
        soft: "0 8px 30px -8px rgba(15,23,42,0.12)",
      },
    },
  },
  plugins: [],
};
