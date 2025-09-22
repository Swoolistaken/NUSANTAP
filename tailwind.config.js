/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2C2F24", // contoh custom warna
      },
      fontFamily: {
        DMsans: ["DM Sans", "sans-serif"],
        DMsansBold: ["DM Sans Bold", "sans-serif"],
      },
    },
  },
  plugins: [],
}