/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#FFFFFF',
          deep: '#F3F8FE',
          line: '#D9E6F4',
        },
        ink: {
          DEFAULT: '#122033',
          soft: '#3E4E64',
          mute: '#617186',
        },
        coral: {
          DEFAULT: '#FF3B63',
          deep: '#B51240',
          soft: '#FFD6E0',
          tint: '#FFF0F4',
        },
        sun: {
          DEFAULT: '#FFC21F',
          deep: '#7A4C00',
          soft: '#FFEDB4',
          tint: '#FFF9E4',
        },
        leaf: {
          DEFAULT: '#2F9E5B',
          deep: '#196B3B',
          soft: '#D3F2E0',
          tint: '#EDFBF3',
        },
        sky: {
          DEFAULT: '#1F5FA8',
          deep: '#123F73',
          soft: '#D6E7F8',
          tint: '#ECF4FD',
        },
        grape: {
          DEFAULT: '#7B5AE0',
          deep: '#4B2FA8',
          soft: '#E6DEFF',
          tint: '#F4F0FF',
        },
      },
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Baloo 2"', 'Manrope', 'ui-sans-serif', 'sans-serif'],
        hand: ['Caveat', 'ui-rounded', 'cursive'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
      boxShadow: {
        paper:
          '0 1px 0 0 rgba(255,255,255,0.85) inset, 0 20px 40px -28px rgba(18,32,51,0.35)',
        lift: '0 26px 55px -30px rgba(18,32,51,0.45)',
        hard: '0 6px 0 0 #122033',
        'hard-small': '0 4px 0 0 #122033',
        sticker: '0 4px 0 0 rgba(18,32,51,0.12)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) rotate(var(--tw-rotate, 0deg))' },
          '50%': { transform: 'translate3d(0, -12px, 0) rotate(var(--tw-rotate, 0deg))' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) rotate(var(--tw-rotate, 0deg))' },
          '50%': { transform: 'translate3d(0, -8px, 0) rotate(calc(var(--tw-rotate, 0deg) + 3deg))' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.55' },
          '70%': { transform: 'scale(1.35)', opacity: '0' },
          '100%': { transform: 'scale(1.35)', opacity: '0' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
        'draw-in': {
          to: { strokeDashoffset: '0' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        'float-slow': 'floatSlow 9s ease-in-out infinite',
        wiggle: 'wiggle 4s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 2.4s cubic-bezier(0.22, 1, 0.36, 1) infinite',
        'spin-slow': 'spin-slow 28s linear infinite',
        'draw-in': 'draw-in 1.2s cubic-bezier(0.22, 1, 0.36, 1) forwards',
      },
    },
  },
  plugins: [],
}
