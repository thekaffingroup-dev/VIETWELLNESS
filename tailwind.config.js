/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './App.tsx', './components/**/*.{ts,tsx}', './pages/**/*.tsx', './utils/**/*.ts', './data/**/*.ts'],
  theme: {
    extend: {
      colors: {
        deep: '#0F3D4A',
        sea: '#2F7280',
        lagoon: '#7FB6BC',
        aqua: '#A9D5D8',
        seafoam: '#BBDDD3',
        foam: '#DCEFED',
        mist: '#EDF7F6',
        sun: '#FBEBB5',
        creme: '#FBEFC4',
        sand: '#F8F5E2',
      },
      fontFamily: {
        serif: ['Playfair', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
      },
    },
  },
};
