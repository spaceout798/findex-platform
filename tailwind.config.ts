import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#0A0E1A',
          800: '#131A2B',
          700: '#1D2A44',
          600: '#243352',
        },
        gold: {
          400: '#E6C27A',
          500: '#D4AF37',
          600: '#B8922E',
        },
      },
      fontFamily: {
        arabic: ['Noto Naskh Arabic', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;