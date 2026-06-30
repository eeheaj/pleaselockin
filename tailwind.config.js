/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      boxShadow: {
        soft: "0 16px 40px rgba(66, 52, 78, 0.10)"
      },
      colors: {
        berry: "#d84f68",
        carrot: "#f58a4f",
        honey: "#f5c84c",
        mint: "#69b99d",
        skysoft: "#72a7d8",
        lilac: "#a98fd6",
        ink: "#352f3f"
      }
    }
  },
  plugins: []
};

