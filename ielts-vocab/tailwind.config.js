/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          50:  "#F4ECD8",
          100: "#E8DDC0",
          200: "#D9C9A0",
          300: "#B8A77A",
          900: "#0F1729",
          800: "#1A2440",
          700: "#243152",
        },
        amber: {
          400: "#E8B86A",
          500: "#D4A24C",
          600: "#B68634",
        },
        cinnabar: {
          400: "#E26B6B",
          500: "#C94B4B",
          600: "#A33A3A",
        },
        forest: {
          400: "#7DAD7D",
          500: "#5C8D5C",
          600: "#467246",
        },
        mist: {
          400: "#8FA8C0",
          500: "#5B7A99",
          600: "#3F5F80",
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        word: ['"Lora"', 'Georgia', 'serif'],
        sans: ['"Noto Serif SC"', '"Songti SC"', '"STSong"', 'serif'],
        mono: ['"JetBrains Mono"', '"Courier New"', 'monospace'],
      },
      boxShadow: {
        'paper': '0 1px 0 rgba(15,23,41,0.04), 0 6px 16px -8px rgba(15,23,41,0.18), 0 16px 32px -16px rgba(15,23,41,0.18)',
        'paper-lg': '0 2px 0 rgba(15,23,41,0.04), 0 12px 28px -12px rgba(15,23,41,0.30), 0 32px 64px -32px rgba(15,23,41,0.30)',
        'inset-paper': 'inset 0 1px 0 rgba(244,236,216,0.6), inset 0 -1px 0 rgba(15,23,41,0.06)',
        'glow-amber': '0 0 24px -4px rgba(212,162,76,0.45)',
        'glow-cinnabar': '0 0 24px -4px rgba(201,75,75,0.45)',
      },
      keyframes: {
        ripple: {
          '0%':   { transform: 'scale(0.8)', opacity: '0.7' },
          '100%': { transform: 'scale(2.2)', opacity: '0' },
        },
        'bounce-in': {
          '0%':   { transform: 'scale(0.6)', opacity: '0' },
          '60%':  { transform: 'scale(1.08)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'shake-x': {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%':  { transform: 'translateX(-8px)' },
          '40%':  { transform: 'translateX(8px)' },
          '60%':  { transform: 'translateX(-6px)' },
          '80%':  { transform: 'translateX(6px)' },
        },
        'confetti-up': {
          '0%':   { transform: 'translateY(0) scale(0.4)', opacity: '0' },
          '20%':  { opacity: '1' },
          '100%': { transform: 'translateY(-160px) scale(1)', opacity: '0' },
        },
        'shimmer': {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        ripple: 'ripple 1.6s ease-out infinite',
        'bounce-in': 'bounce-in 0.5s cubic-bezier(.34,1.56,.64,1)',
        'shake-x': 'shake-x 0.5s ease-in-out',
        'confetti-up': 'confetti-up 1.2s ease-out forwards',
        shimmer: 'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
}
