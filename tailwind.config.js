/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#F7F4FA",
          100: "#E5D6F2",
          200: "#D1B8E8",
          300: "#B893D9",
          400: "#A577CC",
          500: "#9966B7",
          600: "#7F4FA3",
          700: "#6B3F8A",
          800: "#583373",
          900: "#45275C",
        },
      },
    },
  },
  plugins: [],
};