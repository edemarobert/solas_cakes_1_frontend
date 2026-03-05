/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#faf8f6',
          100: '#f5f1ed',
          200: '#ede5dd',
          300: '#dcc9b6',
          400: '#d4b8a0',
          500: '#c9a281',
          600: '#b88c68',
          700: '#a67552',
          800: '#8b6144',
          900: '#724e38',
        },
        cream: {
          50: '#fffbf7',
          100: '#fff8f2',
        },
        accent: {
          rose: '#d4a5a5',
          gold: '#d4af37',
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Poppins', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-warm': 'linear-gradient(135deg, #f5f1ed 0%, #fffbf7 100%)',
      }
    },
  },
  plugins: [],
}
