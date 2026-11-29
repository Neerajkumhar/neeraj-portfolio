/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ground: '#f5f5f7',
        surface: '#ffffff',
        ink: {
          DEFAULT: '#1d1d1f',
          soft: '#6e6e73',
          faint: '#86868b',
        },
        rule: {
          DEFAULT: 'rgba(29, 29, 31, 0.10)',
          strong: 'rgba(29, 29, 31, 0.16)',
        },
        accent: {
          DEFAULT: '#0071e3',
          hover: '#0077ed',
        },
        easy: '#2e7d5b',
        medium: '#a36a00',
        hard: '#c0392b',
      },
      fontFamily: {
        display: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      maxWidth: {
        measure: '68ch',
      },
      transitionDuration: {
        150: '150ms',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 220ms ease-out both',
      },
    },
  },
  plugins: [],
};
