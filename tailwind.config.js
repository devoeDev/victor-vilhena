/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        organic: '#F5F4EE',
        mintsoft: '#EEF4EE',
        forest: {
          DEFAULT: '#1B4323',
          dark: '#14331A',
          light: '#275931',
        },
        botanical: {
          DEFAULT: '#529B44',
          soft: '#78B243',
        },
        sage: {
          DEFAULT: '#8FB886',
          muted: '#A8C7A1',
        },
        graphite: '#131B1E',
        navy: '#1B2B44',
        plum: {
          DEFAULT: '#5E2F7E',
          soft: '#DFC9F0',
        },
        ink: {
          DEFAULT: '#18221D',
          muted: '#4E5D55',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        eyebrow: '0.16em',
      },
    },
  },
  plugins: [],
};
