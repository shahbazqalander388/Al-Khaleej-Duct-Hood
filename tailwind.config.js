/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4f9',
          100: '#dce5f1',
          200: '#b9cae2',
          300: '#8ba7ce',
          400: '#5c81b5',
          500: '#3b629a',
          600: '#2b4b7c',
          700: '#1f3860',
          800: '#152745',
          900: '#0b192e',
          950: '#060f1d',
        },
        steel: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
        },
        accent: {
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
        },
        whatsapp: {
          500: '#25D366',
          600: '#1ebe5d',
          700: '#128C7E',
        },
      },
      fontFamily: {
        en: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        ar: ['"Cairo"', '"Tajawal"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 24px -4px rgba(11, 25, 46, 0.08)',
        'card-hover': '0 14px 36px -8px rgba(11, 25, 46, 0.16)',
      },
    },
  },
  plugins: [],
};
