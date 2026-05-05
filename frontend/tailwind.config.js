/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          900: '#020617',
          800: '#0f172a',
          700: '#1e293b',
        },
        primary: {
          500: '#6366f1',
          600: '#4f46e5',
        },
        accent: {
          purple: '#a855f7',
          blue: '#3b82f6',
          pink: '#ec4899',
        },
        glass: 'rgba(255, 255, 255, 0.05)',
      },
      animation: {
        'glow-slow': 'glow 4s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.6 },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'main-gradient': 'linear-gradient(135deg, #020617 0%, #0f172a 50%, #1e1b4b 100%)',
      }
    },
  },
  plugins: [],
}
