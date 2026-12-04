import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './data/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#111111',
        lime: '#E4FF00',
        peach: '#FFAD79',
        pink: '#F8A0D1',
        lavender: '#BF9DF5',
        purple: '#9234D8',
        orange: '#FF8200',
        red: '#F44336',
        hotpink: '#FF62BA',
      },
      fontFamily: {
        display: ['var(--font-anton)', 'Impact', 'Arial Narrow', 'sans-serif'],
        heading: ['var(--font-barlow)', 'Arial Narrow', 'Arial', 'sans-serif'],
        body: ['var(--font-open-sans)', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
