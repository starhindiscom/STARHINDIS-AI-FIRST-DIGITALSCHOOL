import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#14162b",
        brand: {
          50: "#eef2ff",
          100: "#e0e7ff",
          500: "#4f46e5",
          600: "#4338ca",
          700: "#3730a3",
        },
        accent: "#0f766e",
      },
      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Noto Sans",
          "Noto Sans Telugu",
          "Noto Sans Devanagari",
          "Noto Nastaliq Urdu",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
