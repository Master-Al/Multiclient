import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: ['./app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f7ff',
          100: '#e8edff',
          200: '#cbd8ff',
          300: '#a7bfff',
          400: '#7899ff',
          500: '#516dff',
          600: '#3c4ce6',
          700: '#2f3bb4',
          800: '#242b80',
          900: '#1b215e'
        }
      },
      fontFamily: {
        display: ['var(--font-display)', 'ui-sans-serif'],
        sans: ['var(--font-sans)', 'ui-sans-serif']
      },
      boxShadow: {
        soft: '0 10px 40px rgba(15, 23, 42, 0.12)'
      }
    }
  },
  plugins: []
};

export default config;
