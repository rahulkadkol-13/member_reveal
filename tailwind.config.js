/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#A78BFA',
          black: '#000000',
          surface: '#111111',
        },
      },
      fontFamily: {
        display: ['Cabinet Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        sans: ['Satoshi', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

