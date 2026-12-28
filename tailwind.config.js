/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        graphite: {
          950: '#0d1117',
          900: '#12161f',
          800: '#1a1f2e',
          700: '#242b3d',
          600: '#31394e',
        },
        accent: {
          orange: '#f97316',
          'orange-dark': '#ea580c',
          blue: '#38bdf8',
        },
      },
      fontFamily: {
        heading: ['Oswald', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'page-gradient': 'linear-gradient(180deg, #0d1117 0%, #12161f 55%, #1a1f2e 100%)',
      },
    },
  },
  plugins: [],
};
