import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      container: {
        center: true,
        padding: { DEFAULT: "1rem", md: "2rem", lg: "2rem", xl: "2.5rem", "2xl": "4rem" }
      },
      colors: {
        brand: {
          50: "#f5f8ff",
          100: "#e6edff",
          200: "#c6d6ff",
          300: "#9ab6ff",
          400: "#6c92ff",
          500: "#3f6eff",
          600: "#1e4ff5",
          700: "#163cd1",
          800: "#132fa5",
          900: "#122a82"
        }
      }
    }
  },
  plugins: [],
};
export default config;
