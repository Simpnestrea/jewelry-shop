/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", 
  ],
  theme: {
    extend: {
      colors: {
        'gold': '#d4af37',
        'gold-light': '#f3e5ab',
        'dark-gray': '#333333',
      }
    },
  },
  plugins: [],
};
