/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Earthy, workmanlike palette pulled from a timber-merchant feel.
        timber: {
          50:  '#fbf7f1',
          100: '#f3e9d7',
          200: '#e6d2ad',
          300: '#d4b07c',
          400: '#c08a4a',
          500: '#a8702f',
          600: '#8b5824',
          700: '#6f441f',
          800: '#52331c',
          900: '#3a2515',
        },
        ink: {
          900: '#11140f',
          800: '#1d211a',
          700: '#2a2f28',
        },
        accent: {
          500: '#d97706', // warm amber, calls-to-action
          600: '#b45309',
        },
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Fraunces Variable"', 'Fraunces', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(0,0,0,0.04), 0 8px 24px -12px rgba(0,0,0,0.10)',
      },
    },
  },
  plugins: [],
};
