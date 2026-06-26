/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#000000',
        surface: '#0B0B0B',
        'surface-hover': '#141414',
        primary: '#FFFFFF',
        secondary: '#A1A1AA',
        cyan: {
          accent: '#00E5FF',
        },
        border: 'rgba(255,255,255,0.08)',
      },
      borderRadius: {
        '24px': '24px',
      },
      fontFamily: {
        mono: ['Space Mono', 'SFMono-Regular', 'Consolas', 'monospace'],
        sans: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scan': 'scan 3s linear infinite',
      },
      keyframes: {
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        }
      }
    },
  },
  plugins: [],
}
