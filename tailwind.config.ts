import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef7f2",
          100: "#d7ecdf",
          200: "#b0d9c3",
          300: "#7fbe9f",
          400: "#4d9e78",
          500: "#2b7f5c",
          600: "#1d6649",
          700: "#17523b",
          800: "#114231",
          900: "#0b3527",
          950: "#06231a",
        },
        gold: {
          50: "#fdf8ec",
          100: "#f9ecc8",
          200: "#f3d88f",
          300: "#ecc05a",
          400: "#e5a832",
          500: "#d98f1f",
          600: "#b96f16",
          700: "#945215",
          800: "#7a4216",
          900: "#653614",
        },
        ink: "#14201b",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(16,24,20,.06), 0 4px 16px rgba(16,24,20,.06)",
        pop: "0 8px 30px rgba(11,53,39,.14)",
      },
    },
  },
  plugins: [],
};

export default config;
