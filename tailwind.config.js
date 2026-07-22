/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg:      'var(--bg)',
        surface: 'var(--surface)',
        card:    'var(--card)',
        fg:      'var(--fg)',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body:    ['"Inter"', 'sans-serif'],
        hero:    ['"Cal Sans"', '"Space Grotesk"', 'sans-serif'],
      },
      keyframes: {
        aurora1: {
          '0%, 100%': { transform: 'translate(0,0) scale(1)' },
          '33%':       { transform: 'translate(60px,-40px) scale(1.1)' },
          '66%':       { transform: 'translate(-30px,50px) scale(0.9)' },
        },
        aurora2: {
          '0%, 100%': { transform: 'translate(0,0) scale(1)' },
          '33%':       { transform: 'translate(-70px,30px) scale(1.2)' },
          '66%':       { transform: 'translate(40px,-60px) scale(0.85)' },
        },
        aurora3: {
          '0%, 100%': { transform: 'translate(0,0) scale(1)' },
          '50%':       { transform: 'translate(50px,40px) scale(1.15)' },
        },
        spinSlow: {
          from: { transform: 'rotate(0deg)' },
          to:   { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        aurora1:  'aurora1 12s ease-in-out infinite',
        aurora2:  'aurora2 15s ease-in-out infinite',
        aurora3:  'aurora3 18s ease-in-out infinite',
        spinSlow: 'spinSlow 24s linear infinite',
      },
    },
  },
  plugins: [],
}
