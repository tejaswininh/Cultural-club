/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        festive: ['"Cinzel"', 'serif'],
      },
      colors: {
        crimson: {
          50: '#fdf2f2',
          100: '#fde6e6',
          200: '#fbd0d0',
          300: '#f7a9a9',
          400: '#f07474',
          500: '#e34242',
          600: '#C41E3A', // Cardinal / Christmas Red
          700: '#990000',
          800: '#800000', // Maroon / Crimson
          900: '#5A0000',
          950: '#3D0000',
        },
        evergreen: {
          50: '#f2f9f5',
          100: '#e1f1e7',
          200: '#c5e4d2',
          300: '#9bcfb4',
          400: '#6bb391',
          500: '#469672',
          600: '#2d7857',
          700: '#1B4D3E', // Forest Pine
          800: '#0F3826', // Deep Pine
          900: '#0B281B',
          950: '#05180F',
        },
        gold: {
          50: '#fbf9f1',
          100: '#f6f1de',
          200: '#ede1be',
          300: '#e2cc95',
          400: '#d7b46d',
          500: '#D4AF37', // Metallic Gold
          600: '#be9227',
          700: '#9a7020',
          800: '#7f5a20',
          900: '#694a20',
        },
        night: {
          DEFAULT: '#0A1128',
          card: '#0F1A3A',
          light: '#182752',
          900: '#0A1128',
          950: '#060B14',
        }
      },
      animation: {
        'snow-slow': 'snowFall 12s linear infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
        'float': 'float 4s ease-in-out infinite',
      },
      keyframes: {
        snowFall: {
          '0%': { transform: 'translateY(-10px) translateX(0)', opacity: '1' },
          '100%': { transform: 'translateY(100vh) translateX(50px)', opacity: '0.2' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.02)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        }
      }
    },
  },
  plugins: [],
}
