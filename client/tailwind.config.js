/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#EFF8FF',
          100: '#DBEEFF',
          200: '#BCE0FF',
          300: '#8ECCFF',
          400: '#58B0FF',
          500: '#1F90FF', // primary
          600: '#0E6FE0',
          700: '#0A56B3',
          800: '#0C4690',
          900: '#0E3A75',
          950: '#0A2452',
        },
        cyanx: {
          400: '#22D3EE',
          500: '#06B6D4',
        },
        deep: '#0F172A',
        surface: '#F6FAFF',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(34,211,238,0.15), 0 10px 30px -10px rgba(31,144,255,0.35)',
        card: '0 4px 20px -8px rgba(14,58,117,0.12)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #0E6FE0 0%, #22D3EE 50%, #1F90FF 100%)',
        'hero-mesh':
          'radial-gradient(at 20% 10%, rgba(34,211,238,0.35) 0px, transparent 50%), radial-gradient(at 80% 20%, rgba(31,144,255,0.35) 0px, transparent 50%), radial-gradient(at 50% 80%, rgba(14,111,224,0.30) 0px, transparent 50%)',
      },
    },
  },
  plugins: [],
};
