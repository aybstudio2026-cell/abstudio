/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        linearDark: {
          950: '#08090c',
          900: '#0e1015',
          850: '#14171f',
          800: '#1a1e29',
          750: '#222736',
        },
        emeraldAccent: {
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
        },
        brandBlue: {
          500: '#2563eb',
          600: '#1d4ed8',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}