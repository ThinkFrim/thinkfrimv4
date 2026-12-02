/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0E0D17', // page background
          900: '#09080F',
          800: '#12111A', // footer
          700: '#1C1B28', // panels
          600: '#232231', // service cards
          500: '#2F2D3B', // alt sections
        },
        sun: { DEFAULT: '#FBBF5F', 500: '#F9A43F', 600: '#F5A524' },
        bronze: { DEFAULT: '#B88A4E', dark: '#6B4F33' },
        lagoon: '#1FA6C9',
        indigo: { card: '#3F5FD6', soft: '#6C7CF5' },
        coral: '#EF5350',
      },
      fontFamily: {
        poppins: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
        outfit: ['var(--font-outfit)', 'system-ui', 'sans-serif'],
        montserrat: ['var(--font-montserrat)', 'system-ui', 'sans-serif'],
        playfair: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      maxWidth: { site: '1440px' },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } },
      },
      animation: { float: 'float 6s ease-in-out infinite' },
    },
  },
  plugins: [],
};
