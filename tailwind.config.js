/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          100: '#dce8ef',
          200: '#b8cdd9',
          600: '#4e6e85',
          700: '#3d5a70',
          800: '#2d4a5f',
          900: '#1a2f3f',
        },
        accent: {
          DEFAULT: '#5b9bbf',
          hover: '#4a88a8',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(2rem)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        bounceSlow: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(8px)' },
        },
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.7s ease forwards',
        'bounce-slow': 'bounceSlow 1.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
