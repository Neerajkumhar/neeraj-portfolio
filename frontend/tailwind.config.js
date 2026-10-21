/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#F2EFE9',
          raised: '#FAF8F3',
          sunken: '#E8E4DB',
        },
        ink: {
          DEFAULT: '#19191B',
          soft: '#55514B',
          faint: '#635E57',
        },
        rule: {
          DEFAULT: '#D8D2C6',
          strong: '#BDB5A7',
        },
        accent: {
          DEFAULT: '#B23C08',
          hover: '#8F2F05',
          bright: '#F15A24',
        },
      },
      fontFamily: {
        display: ['Instrument Serif', 'Georgia', 'Cambria', 'serif'],
        sans: ['DM Sans', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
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
