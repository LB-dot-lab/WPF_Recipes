import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        wpf: {
          primary: '#0E7490',
          secondary: '#14B8A6',
          accent: '#F59E0B'
        }
      },
      borderRadius: {
        lg: '12px',
        xl: '16px'
      }
    }
  },
  plugins: []
};

export default config;

