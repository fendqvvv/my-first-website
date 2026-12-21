/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#161618',
        surface: '#1F1E22',
        surface2: '#27262B',
        brown: '#1B1510',
        brownL: '#2A211A',
        cream: '#F2EDE6',
        gold: '#C9A24B',
        goldL: '#E3C07E',
        bronze: '#B07A3F',
        copper: '#C8843C',
        muted: '#A39C93',
        line: '#3A3A40',
        lineL: '#4A4A52',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 24px 60px -28px rgba(0,0,0,0.75)',
        glow: '0 14px 36px -14px rgba(201,162,75,0.55)',
        soft: '0 10px 40px -20px rgba(0,0,0,0.6)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
