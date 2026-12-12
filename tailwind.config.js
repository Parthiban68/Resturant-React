/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#3A5A40",
          dark: "#28402E",
          deep: "#16241B",
          light: "#E8EFE3",
          50: "#F2F6EE",
        },
        ember: {
          DEFAULT: "#D9643B",
          dark: "#B94E2B",
          soft: "#F7E3D9",
        },
        gold: {
          DEFAULT: "#E9B34A",
          soft: "#F8ECC8",
        },
        cream: "#FFFFFF",
        paper: "#FDFBF5",
        ink: "#1B241B",
        muted: "#6C7568",
        line: "#E5DFD0",
      },
      fontFamily: {
        sans: ["Manrope", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Fraunces", "ui-serif", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(27, 36, 27, 0.18)",
        card: "0 24px 60px -28px rgba(27, 36, 27, 0.35)",
        lift: "0 34px 80px -34px rgba(22, 36, 27, 0.55)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.75rem",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
        "pop-in": {
          "0%": { opacity: "0", transform: "translateY(8px) scale(0.96)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
      },
      animation: {
        marquee: "marquee 34s linear infinite",
        float: "float 7s ease-in-out infinite",
        "spin-slow": "spin-slow 26s linear infinite",
        "pop-in": "pop-in 0.25s ease-out",
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1.25rem",
          sm: "2rem",
          lg: "3rem",
          xl: "4rem",
        },
      },
    },
  },
  plugins: [],
};
