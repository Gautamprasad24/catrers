/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      colors: {
        cream: '#F5F0E8',
        saffron: '#E8650A',
        ember: '#C94A08',
        gold: '#D4A017',
        charcoal: '#1A1410',
        spice: '#8B3A0F',
        cardamom: '#6B7C4A',
        turmeric: '#F0B429',
      },
    },
  },
  plugins: [],
};
