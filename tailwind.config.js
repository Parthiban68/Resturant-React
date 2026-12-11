/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#2E7D5B",
          dark: "#1F5C42",
          light: "#EAF4EF",
          50: "#F3F9F6",
        },
        accent: {
          DEFAULT: "#F2B45C",
          soft: "#FBE9C9",
        },
        ink: "#1E2B24",
        muted: "#66756D",
        cream: "#FBF8F3",
        surface: "#FFFFFF",
        line: "#E7E2D9",
      },
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        display: ["Playfair Display", "serif"],
      },
      boxShadow: {
        soft: "0 8px 30px rgba(30, 43, 36, 0.06)",
        card: "0 12px 40px rgba(30, 43, 36, 0.08)",
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1.25rem",
          sm: "2rem",
          lg: "3rem",
          xl: "4rem"
        }
      }
    },
  },
  plugins: [],
}
