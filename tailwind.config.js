/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FDFBF7',
          100: '#FAF7F2',
          200: '#F2ECE1',
          300: '#E6DDD0',
        },
        obsidian: {
          900: '#11100F',
          800: '#1C1A18',
          700: '#2E2A26',
          500: '#645E56',
          400: '#8A8277',
        },
        burgundy: {
          900: '#4A1220',
          800: '#6B1D2F',
          700: '#86263C',
          100: '#F5E7EA',
        },
        gold: {
          600: '#8E6F2E',
          500: '#B59449',
          400: '#C9A962',
          200: '#EAE0C6',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Instrument Serif"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        editorial: '0 10px 30px -10px rgba(17, 16, 15, 0.08)',
        card: '0 4px 20px -2px rgba(17, 16, 15, 0.06)',
        elevated: '0 20px 45px -12px rgba(17, 16, 15, 0.14)',
      },
    },
  },
  plugins: [],
};
