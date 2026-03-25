import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#F5EFE7',
        foreground: '#2E2620',
        stone: {
          50: '#FAF6F0',
          100: '#F5EFE7',
          200: '#EEE4D8',
          300: '#DCCFC1',
          400: '#B8A99A',
          500: '#9A8774',
          600: '#7A6858',
          700: '#5E4C3D',
          800: '#47382D',
          900: '#2E2620'
        },
        sand: '#EEE4D8',
        taupe: '#7A6858',
        sage: '#A3AA98',
        charcoal: '#2E2620',
        border: '#B8A99A',
        input: 'rgba(46, 38, 32, 0.08)',
        ring: '#7A6858',
        primary: {
          DEFAULT: '#7A6858',
          foreground: '#F8F3EC'
        },
        secondary: {
          DEFAULT: '#F5EFE7',
          foreground: '#2E2620'
        },
        muted: {
          DEFAULT: '#EEE4D8',
          foreground: '#6B5E52'
        },
        accent: {
          DEFAULT: '#A3AA98',
          foreground: '#2E2620'
        },
        card: {
          DEFAULT: '#FAF6F0',
          foreground: '#2E2620'
        }
      },
      boxShadow: {
        luxe: '0 28px 72px rgba(46, 38, 32, 0.14)',
        soft: '0 14px 34px rgba(46, 38, 32, 0.10)'
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem'
      },
      backgroundImage: {
        'stone-glow': 'radial-gradient(circle at top, rgba(245,239,231,0.82), rgba(184,169,154,0.18) 40%, transparent 72%)'
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        display: ['var(--font-cormorant)', 'serif']
      }
    }
  },
  plugins: [],
};

export default config;
