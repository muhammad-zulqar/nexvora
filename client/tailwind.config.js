/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0EA5E9",
        dark: "#0B1120",
        silver: "#D1D5DB",
      },
    },
  },
  plugins: [],
}