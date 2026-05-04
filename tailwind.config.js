/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          purple:  '#7B2FBE',
          violet:  '#9D4EDD',
          magenta: '#C77DFF',
          glow:    '#E0AAFF',
          dark:    '#0D0014',
          darker:  '#06000A',
          card:    '#130020',
          border:  '#2A0045',
          gold:    '#FFD700',
          orange:  '#FF6B35',
        },
      },
      fontFamily: {
        display: ['"Orbitron"', 'sans-serif'],
        body:    ['"Plus Jakarta Sans"', 'sans-serif'],
        serif:   ['"Playfair Display"', 'serif'],
      },
      animation: {
        'float':     'float 6s ease-in-out infinite',
        'glow-pulse':'glow-pulse 2s ease-in-out infinite',
        'scan-line': 'scan-line 3s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-20px)' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px #7B2FBE55' },
          '50%':      { boxShadow: '0 0 50px #9D4EDD99' },
        },
        'scan-line': {
          '0%':   { top: '0%' },
          '100%': { top: '100%' },
        },
      },
      backgroundImage: {
        'grid-pattern': "linear-gradient(rgba(123,47,190,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(123,47,190,0.07) 1px, transparent 1px)",
      },
      backgroundSize: {
        'grid': '40px 40px',
      },
    },
  },
  plugins: [],
}
