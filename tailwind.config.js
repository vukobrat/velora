/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#faf9f7',
          100: '#f4f2ef',
          200: '#e8e4de',
          300: '#d4cdc3',
          400: '#b8aea0',
          500: '#9e9080',
          600: '#8b7d6e',
          700: '#74685d',
          800: '#61564f',
          900: '#514844',
        },
        gold: {
          50: '#fffef7',
          100: '#fffce6',
          200: '#fff8c4',
          300: '#ffef8f',
          400: '#ffe051',
          500: '#ffd126',
          600: '#e6b812',
          700: '#cc9f0a',
          800: '#a67f0c',
          900: '#866910',
        },
      },
      fontFamily: {
        serif: ['Georgia', 'serif'],
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
