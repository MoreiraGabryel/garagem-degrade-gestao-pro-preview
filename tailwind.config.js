/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#070605",
          900: "#0d0c0a",
          850: "#15120e",
          800: "#1d1913",
          700: "#2b241a",
        },
        gold: {
          500: "#d9a441",
          400: "#f0c15d",
          300: "#f7d987",
        },
        bronze: {
          500: "#a9682c",
          400: "#c6843f",
        },
        ivory: "#f8f1e4",
        muted: "#a99b86",
      },
      boxShadow: {
        premium: "0 24px 80px rgba(0, 0, 0, 0.34)",
        glow: "0 0 0 1px rgba(217, 164, 65, 0.18), 0 20px 52px rgba(217, 164, 65, 0.1)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "Segoe UI", "Arial", "sans-serif"],
        display: ["Manrope", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "premium-radial":
          "radial-gradient(circle at 18% 0%, rgba(217, 164, 65, 0.16), transparent 34%), radial-gradient(circle at 82% 14%, rgba(169, 104, 44, 0.14), transparent 32%), linear-gradient(135deg, #070605 0%, #11100d 48%, #1d1913 100%)",
      },
    },
  },
  plugins: [],
};
