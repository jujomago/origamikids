/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#FBF7EF',
          deep: '#F3EBDC',
          line: '#E6DAC5',
        },
        ink: {
          DEFAULT: '#1F2A24',
          soft: '#4E5C53',
          mute: '#5F6C63',
        },
        coral: {
          DEFAULT: '#FF6B5E',
          deep: '#B53127',
          soft: '#FFDCD6',
          tint: '#FFF0ED',
        },
        sun: {
          DEFAULT: '#FFC845',
          deep: '#8A5A06',
          soft: '#FFEFC5',
          tint: '#FFF8E3',
        },
        leaf: {
          DEFAULT: '#2FA36B',
          deep: '#1B6E47',
          soft: '#D8F2E3',
          tint: '#EFFAF3',
        },
        sky: {
          DEFAULT: '#49B3DE',
          deep: '#1F6F91',
          soft: '#D9F0FA',
          tint: '#EEF9FD',
        },
        grape: {
          DEFAULT: '#8574E4',
          deep: '#5745B5',
          soft: '#E7E2FB',
          tint: '#F4F1FE',
        },
      },
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Bricolage Grotesque"', 'Manrope', 'ui-sans-serif', 'sans-serif'],
        hand: ['Caveat', 'ui-rounded', 'cursive'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
      boxShadow: {
        paper: '0 1px 0 0 rgba(255,255,255,0.8) inset, 0 22px 45px -28px rgba(31,42,36,0.45)',
        lift: '0 30px 60px -32px rgba(31,42,36,0.5)',
        hard: '0 6px 0 0 rgba(31,42,36,0.16)',
        'hard-small': '0 4px 0 0 rgba(31,42,36,0.14)',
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
