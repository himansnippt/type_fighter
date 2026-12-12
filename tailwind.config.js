/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        arcade: ['"Press Start 2P"', 'monospace', 'sans-serif'],
        display: ['"Rajdhani"', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
      animation: {
        'hit-shake': 'shake 0.25s cubic-bezier(.36,.07,.19,.97) both',
        'pulse-glow': 'pulseGlow 2s infinite',
        'crit-flash': 'critFlash 0.3s ease-out',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        shake: {
          '10%, 90%': { transform: 'translate3d(-2px, 0, 0)' },
          '20%, 80%': { transform: 'translate3d(4px, 0, 0)' },
          '30%, 50%, 70%': { transform: 'translate3d(-6px, 0, 0)' },
          '40%, 60%': { transform: 'translate3d(6px, 0, 0)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.9', filter: 'drop-shadow(0 0 15px rgba(239, 68, 68, 0.7))' },
          '50%': { opacity: '0.6', filter: 'drop-shadow(0 0 5px rgba(239, 68, 68, 0.3))' },
        },
        critFlash: {
          '0%': { transform: 'scale(1.2)', filter: 'brightness(2)' },
          '100%': { transform: 'scale(1)', filter: 'brightness(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        }
      }
    },
  },
  plugins: [],
}
