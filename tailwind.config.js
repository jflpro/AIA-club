/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s infinite',
        'matrix-load': 'matrix-load 0.6s ease-out',
        'text-scan': 'text-scan 0.8s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(0, 255, 65, 0.7)' },
          '50%': { boxShadow: '0 0 20px 10px rgba(0, 255, 65, 0)' },
        },
        'matrix-load': {
          '0%': { opacity: 0, transform: 'translateY(20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        'text-scan': {
          '0%': { opacity: 0, transform: 'translateX(-20px)' },
          '100%': { opacity: 1, transform: 'translateX(0)' },
        },
      },
      colors: {
        'matrix-green': '#00FF41',
        'matrix-green-bright': '#00FF00',
        'matrix-green-dark': '#003B00',
      },
    },
  },
  plugins: [],
}