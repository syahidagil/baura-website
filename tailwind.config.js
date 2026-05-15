/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ocean: {
          50:  '#eaf4fb',
          100: '#c5e3f4',
          200: '#9dcfec',
          300: '#6db9e3',
          400: '#3fa4d8',
          500: '#1a8fc8',
          600: '#1274a5',
          700: '#0d5a82',
          800: '#08415f',
          900: '#042a3e',
          950: '#021520',
        },
        sand: {
          50:  '#fdf8f0',
          100: '#f8edd8',
          200: '#f0d9ac',
          300: '#e6c07a',
          400: '#d9a24e',
          500: '#c8882e',
          600: '#a86e22',
          700: '#85541a',
          800: '#613d12',
          900: '#3e280b',
        },
        coral: {
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
        }
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        body:    ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono:    ['var(--font-jetbrains)', 'monospace'],
      },
      animation: {
        'fade-up':     'fadeUp 0.6s ease forwards',
        'fade-in':     'fadeIn 0.5s ease forwards',
        'slide-right': 'slideRight 0.6s ease forwards',
        'wave':        'wave 8s ease-in-out infinite',
        'float':       'float 6s ease-in-out infinite',
        'shimmer':     'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideRight: {
          '0%':   { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        wave: {
          '0%, 100%': { transform: 'translateY(0) scaleX(1)' },
          '50%':       { transform: 'translateY(-15px) scaleX(1.02)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':       { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backgroundImage: {
        'ocean-gradient': 'linear-gradient(135deg, #042a3e 0%, #0d5a82 50%, #1274a5 100%)',
        'sand-gradient':  'linear-gradient(135deg, #f8edd8 0%, #f0d9ac 100%)',
        'hero-pattern':   "url('/images/wave-pattern.svg')",
      },
      boxShadow: {
        'ocean':  '0 4px 30px rgba(8, 65, 95, 0.25)',
        'card':   '0 2px 20px rgba(4, 42, 62, 0.12)',
        'glow':   '0 0 40px rgba(26, 143, 200, 0.3)',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '88': '22rem',
        '100': '25rem',
        '112': '28rem',
        '128': '32rem',
      }
    },
  },
  plugins: [],
}
