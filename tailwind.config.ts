import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        espresso: '#250F0C',
        chocolate: '#491C12',
        'roasted-coffee': '#662C18',
        'coffee-brown': '#914B25',
        'burnt-caramel': '#B16E3B',
        'golden-caramel': '#CC975E',
        'warm-crema': '#DFBB87',
        'milk-foam': '#EEDDB7',
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      backgroundImage: {
        'crema-flow': 'linear-gradient(135deg, #250F0C 0%, #491C12 40%, #914B25 80%, #CC975E 100%)',
        'espresso-radial': 'radial-gradient(circle at 50% 40%, rgba(204, 151, 94, 0.12) 0%, rgba(37, 15, 12, 0) 70%)',
        'crema-glow': 'radial-gradient(ellipse at center, rgba(223, 187, 135, 0.15) 0%, rgba(37, 15, 12, 0) 70%)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-gentle': 'floatGentle 6s ease-in-out infinite',
      },
      keyframes: {
        floatGentle: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
