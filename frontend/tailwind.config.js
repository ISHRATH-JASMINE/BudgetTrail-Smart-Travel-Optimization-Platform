/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FF5E36', // Vibrant Saffron / Sunset Orange
          dark: '#E04620',
          light: '#FFA18A',
        },
        secondary: {
          DEFAULT: '#FFC300', // Sunshine Yellow / Gold Marigold
          dark: '#D4A200',
          light: '#FFE066',
        },
        accent: {
          DEFAULT: '#00D2C4', // Oasis Turquoise
          dark: '#00A398',
          light: '#4DFFF4',
        },
        indigo: {
          DEFAULT: '#3A56FF', // Royal Indian Indigo
          dark: '#1D35CC',
          light: '#7085FF',
        },
        cream: {
          DEFAULT: '#FFF9EE', // Jasmine Cream / Ivory
          light: '#FFFDF9',
          dark: '#F2E7D2',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
