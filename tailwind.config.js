/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        display: ['Syne', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#fff1f1',
          100: '#ffe0e0',
          200: '#ffc6c6',
          300: '#ff9d9d',
          400: '#ff6464',
          500: '#f83232',
          600: '#e51111',
          700: '#c10c0c',
          800: '#a00e0e',
          900: '#841414',
        },
        dark: {
          900: '#0d0f14',
          800: '#13161e',
          700: '#1a1e29',
          600: '#222738',
          500: '#2d3347',
        }
      }
    },
  },
  plugins: [],
}
