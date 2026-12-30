/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        midnight: {
          950: '#0A0A0C', // Matte obsidian black
          900: '#121216', // Elevated graphite
          850: '#16161B',
          800: '#1C1C22',
          700: '#27272F',
          600: '#3A3A45',
        },
        electric: {
          400: '#4096FF',
          500: '#1677FF', // Primary electric blue
          600: '#0958D9',
          700: '#003EB3',
          glow: '#00F0FF',
        },
        flame: {
          400: '#FF7029',
          500: '#FF5500', // Electric Industrial Orange
          600: '#E04B00',
          700: '#B83D00',
        },
        crimson: {
          400: '#F87171',
          500: '#EF4444', // Fiery Red
          600: '#DC2626',
          700: '#B91C1C',
        },
        surface: {
          dark: 'rgba(18, 18, 22, 0.85)',
          card: 'rgba(18, 18, 22, 0.9)',
          hover: 'rgba(28, 28, 34, 0.95)',
          border: 'rgba(255, 255, 255, 0.08)',
          'border-active': 'rgba(255, 85, 0, 0.45)',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        script: ['Caveat', 'cursive'],
        stylish: ['Comfortaa', 'cursive'],
      },
      boxShadow: {
        'glow-sm': '0 0 15px rgba(22, 119, 255, 0.25)',
        'glow-md': '0 0 30px rgba(22, 119, 255, 0.35)',
        'glow-lg': '0 0 45px rgba(22, 119, 255, 0.45)',
        'glow-orange': '0 10px 25px -5px rgba(255, 85, 0, 0.4)',
        'glow-orange-lg': '0 16px 32px -5px rgba(255, 85, 0, 0.55)',
        'glow-whatsapp': '0 10px 25px -5px rgba(16, 185, 129, 0.35)',
        'glow-whatsapp-lg': '0 16px 32px -5px rgba(16, 185, 129, 0.5)',
        'glow-red': '0 0 25px rgba(239, 68, 68, 0.35)',
        'hero-light': '0 20px 50px -12px rgba(0, 0, 0, 0.12)',
        'hero-dark': '0 25px 50px -12px rgba(0, 0, 0, 0.7)',
        'card-elevated': '0 10px 30px -10px rgba(0, 0, 0, 0.5), 0 0 1px 1px rgba(255, 255, 255, 0.08)',
      },
      animation: {
        'pulse-subtle': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [
    function({ addVariant }) {
      addVariant('light', 'html.light &');
    }
  ],
}
