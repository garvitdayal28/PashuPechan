/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "primary-green": "#4A7C4B",
        "secondary-brown": "#9C7F60",
        "light-beige": "#F5F5DC",
        "dark-green": "#3A6A3B",
        "accent-light-brown": "#CDB8A5",
      },
      fontFamily: {
        heading: ["Montserrat", "sans-serif"],
        body: ["Noto Sans", "sans-serif"],
      },
      borderWidth: {
        3: "3px",
      },
      spacing: {
        15: "3.75rem",
        18: "4.5rem",
      },
      animation: {
        fadeIn: "fadeIn 0.3s ease-in-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
