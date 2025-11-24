import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        prototype: ['"Prototype"', '"Poppins"', 'sans-serif'],
      },
      keyframes: {
        glow: {
          '0%, 100%': {
            boxShadow: '0 0 40px rgba(59,130,246,0.35)',
          },
          '50%': {
            boxShadow: '0 0 70px rgba(167,139,250,0.45)',
          },
        },
        breathe: {
          '0%, 100%': {
            opacity: 0.3,
            transform: 'scale(1)',
          },
          '50%': {
            opacity: 0.5,
            transform: 'scale(1.05)',
          },
        },
        'pulse-glow': {
          '0%, 100%': {
            boxShadow: '0 0 8px rgba(34, 197, 94, 0.4), 0 0 16px rgba(34, 197, 94, 0.2)',
            ringColor: 'rgba(34, 197, 94, 0.3)',
          },
          '50%': {
            boxShadow: '0 0 16px rgba(34, 197, 94, 0.6), 0 0 32px rgba(34, 197, 94, 0.4)',
            ringColor: 'rgba(34, 197, 94, 0.5)',
          },
        },
      },
      animation: {
        glow: 'glow 8s ease-in-out infinite',
        breathe: 'breathe 8s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;

