
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        smarttech: {
          navy: "#1B365D",
          blue: "#005A9C",
          sky: "#60C1E5",
          light: "#A0E0EF",
        },
      },
    },
  },
  plugins: [],
};
