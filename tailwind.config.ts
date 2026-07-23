import type { Config } from 'tailwindcss';

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Fraunces"', 'ui-serif', 'Georgia', 'serif'],
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        paper: {
          DEFAULT: '#F7F5F0',
          soft: '#FBFAF7',
          muted: '#EFEBE3',
        },
        ink: {
          DEFAULT: '#181B22',
          soft: '#20242E',
          muted: '#2B303C',
        },
        prussian: {
          50: '#EFF3F8',
          100: '#D8E2EE',
          200: '#B2C5DD',
          300: '#84A3C7',
          400: '#5A81AE',
          500: '#3C6390',
          600: '#2B4C72',
          700: '#223C5B',
          800: '#1A2E46',
          900: '#132234',
        },
        gold: {
          50: '#FBF6EA',
          100: '#F3E6C4',
          200: '#E7CD8F',
          300: '#D9B565',
          400: '#C99A45',
          500: '#AD7F34',
          600: '#8C662A',
          700: '#6B4E20',
        },
        line: {
          light: 'rgba(24, 27, 34, 0.08)',
          dark: 'rgba(247, 245, 240, 0.10)',
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        glass: '0 1px 1px rgba(24,27,34,0.04), 0 8px 24px rgba(24,27,34,0.08), 0 24px 48px -12px rgba(24,27,34,0.10)',
        'glass-dark': '0 1px 1px rgba(0,0,0,0.2), 0 8px 24px rgba(0,0,0,0.35), 0 24px 48px -12px rgba(0,0,0,0.4)',
        soft: '0 1px 2px rgba(24,27,34,0.04), 0 2px 8px rgba(24,27,34,0.06)',
        'inner-glass': 'inset 0 1px 0 rgba(255,255,255,0.5)',
      },
      borderRadius: {
        xl2: '1.25rem',
        xl3: '1.75rem',
      },
      spacing: {
        '4.5': '1.125rem',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'blot-drift': {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '50%': { transform: 'translate3d(2%, -3%, 0) scale(1.04)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.35s cubic-bezier(0.16, 1, 0.3, 1) both',
        'blot-drift': 'blot-drift 18s ease-in-out infinite',
      },
      transitionTimingFunction: {
        glass: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
} satisfies Config;
