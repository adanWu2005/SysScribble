import type { Config } from 'tailwindcss';

const config: Config = {
  // The theme is a class on <html>, so a manual choice can override the system setting.
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // The brand green the landing page was dealt (#1f6b3a at 600). Every action, focus ring and
        // selection in the app reads from this scale.
        brand: {
          50: '#eef6f0',
          100: '#d8ebdd',
          200: '#b3d6bd',
          300: '#86bc96',
          400: '#55a06c',
          500: '#2f8550',
          600: '#1f6b3a',
          700: '#1a5a31',
          800: '#154828',
          900: '#10381f',
          950: '#082012',
        },
        // Plain greys matching the landing page's ink (#0a0a0a), ground (#f8f8f8) and muted text (#6a6a6a).
        neutral: {
          50: '#f8f8f8',
          100: '#eeeeee',
          200: '#e2e2e2',
          300: '#cfcfcf',
          400: '#9a9a9a',
          500: '#6a6a6a',
          600: '#525252',
          700: '#3a3a3a',
          800: '#262626',
          900: '#171717',
          950: '#0a0a0a',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-body)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;
