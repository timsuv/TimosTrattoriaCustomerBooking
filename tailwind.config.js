/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-primary': '#254d32',
        'brand-secondary': '#69b578',
        'brand-accent': '#3a7d44',
        'brand-light': '#fdfaf1',
        'brand-dark': '#181d27',
      },
    },
  },
  plugins: [],
}
