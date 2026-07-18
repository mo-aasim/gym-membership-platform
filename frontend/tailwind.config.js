/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        flame: {
          50: "#fff1ec",
          100: "#ffd9cc",
          200: "#ffb499",
          300: "#ff8257",
          400: "#ff5c26",
          500: "#ff3c00",
          600: "#e63600",
          700: "#c22f00",
          800: "#9e2900",
          900: "#7a2300",
        },
        ink: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
          950: "#020617",
        },
        surface: {
          DEFAULT: "#ffffff",
          muted: "#f8fafc",
          raised: "#ffffff",
        },
        "surface-dark": {
          DEFAULT: "#0b0b0d",
          muted: "#101015",
          raised: "#15151a",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "Avenir", "Helvetica", "Arial", "sans-serif"],
      },
      boxShadow: {
        card: "0 12px 40px -16px rgba(0,0,0,0.45)",
        "card-light": "0 12px 40px -18px rgba(15,23,42,0.22)",
        glow: "0 0 0 1px rgba(255,60,0,0.25), 0 10px 40px -12px rgba(255,60,0,0.4)",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pop": {
          "0%": { transform: "scale(0.8)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.4s ease-out",
        "pop": "pop 0.3s ease-out",
      },
    },
  },
  plugins: [],
};
