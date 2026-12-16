/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#2563EB',
        'primary-dark': '#1D4ED8',
        'primary-light': '#3B82F6',
        accent: '#0EA5E9',
        'accent-dark': '#0369A1',
        warm: '#E8703F',
        'warm-dark': '#C85A2D',
        background: '#F7F9FD',
        surface: '#FFFFFF',
        ink: '#1C1D22',
        muted: '#68707D',  // 4.59:1 on #f5f5f7 (was #6B7280, 4.44:1)
        divider: '#E2E4E8',
        deep: '#0A1F5C',
      },
      fontFamily: {
        display: ['"Red Hat Display"', 'system-ui', 'sans-serif'],
        serif: ['"Red Hat Display"', 'sans-serif'],
        body: ['"Red Hat Text"', 'system-ui', 'sans-serif'],
        mono: ['"Red Hat Text"', 'sans-serif'],
      },
      borderRadius: {
        '2.5xl': '1.25rem',
        '4xl': '2rem',
        '5xl': '2.5rem',
        '6xl': '3rem',
        '7xl': '4rem',
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        blink: 'blink 1s step-end infinite',
        float: 'float 6s ease-in-out infinite',
        ticker: 'ticker 25s linear infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
