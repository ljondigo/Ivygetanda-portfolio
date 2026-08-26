/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#061127",
          light: "#0D1B3F",
        },
        accent: {
          DEFAULT: "#08DADA",
          dark: "#06B3B3",
        },
        surface: "#F3F6FB",
        ink: {
          DEFAULT: "#101B33",
          muted: "#5B6478",
        },
        muted: "#C2C2C2",
      },
      fontFamily: {
        sans: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(6, 17, 39, 0.25)",
      },
    },
  },
  plugins: [],
}
