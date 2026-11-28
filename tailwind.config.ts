import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        carnivalVoid: '#070709',
        carnivalCharcoal: '#121216',
        carnivalSurface: '#181519',
        carnivalCrimson: '#9f1239',
        carnivalBlood: '#7f1d1d',
        carnivalGhost: '#f4f1f5',
        carnivalMist: '#a8a2ad',
      },
      boxShadow: {
        crimsonGlow: '0 0 36px rgba(159, 18, 57, 0.22)',
        carnivalCard: '0 20px 55px rgba(0, 0, 0, 0.55)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
