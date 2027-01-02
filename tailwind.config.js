/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './App.tsx', './components/**/*.{ts,tsx}', './pages/**/*.tsx', './utils/**/*.ts', './data/**/*.ts'],
  theme: {
    extend: {
      colors: {
        // Ink, used for all text and dark buttons
        deep: '#0F2F3A',
        // Sky and water
        sea: '#086A7D',
        aqua: '#8FE3EC',
        mist: '#E8F7F9',
        // Sport colours. Dark ink text is readable on every one.
        run: '#FF8A3D',
        leaf: '#9BDB4D',
        lilac: '#C9B6FF',
        sun: '#FFC928',
        pool: '#3CCBDA',
        rose: '#FFA9BE',
        // Main action colour
        fruit: '#FF4F7B',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', '"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
        sans: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
      },
    },
  },
};
