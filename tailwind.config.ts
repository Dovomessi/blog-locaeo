import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palette principale inspirée de Casus
        midnight: {
          DEFAULT: '#1a2744',
          50: '#f0f4f8',
          100: '#d9e2ec',
          200: '#bcccdc',
          300: '#9fb3c8',
          400: '#829ab1',
          500: '#627d98',
          600: '#486581',
          700: '#334e68',
          800: '#243b53',
          900: '#1a2744',
          950: '#0f172a',
        },
        gold: {
          DEFAULT: '#c9a962',
          50: '#fdfbf7',
          100: '#faf5eb',
          200: '#f3e8d1',
          300: '#e8d5a8',
          400: '#d9be7f',
          500: '#c9a962',
          600: '#b8944d',
          700: '#9a7a3f',
          800: '#7d6235',
          900: '#66512d',
          950: '#3a2e18',
        },
        // Couleurs sémantiques
        primary: {
          DEFAULT: '#1a2744',
          foreground: '#ffffff',
        },
        secondary: {
          DEFAULT: '#c9a962',
          foreground: '#1a2744',
        },
        accent: {
          DEFAULT: '#3b82f6',
          foreground: '#ffffff',
        },
        success: {
          DEFAULT: '#10b981',
          foreground: '#ffffff',
        },
        warning: {
          DEFAULT: '#f59e0b',
          foreground: '#1a2744',
        },
        error: {
          DEFAULT: '#ef4444',
          foreground: '#ffffff',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        display: ['var(--font-outfit)', 'Outfit', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'gradient-hero': 'linear-gradient(135deg, #1a2744 0%, #243b53 50%, #1a2744 100%)',
        'gradient-card': 'linear-gradient(180deg, rgba(26,39,68,0.8) 0%, rgba(26,39,68,0.95) 100%)',
        'gradient-gold': 'linear-gradient(135deg, #c9a962 0%, #e8d5a8 50%, #c9a962 100%)',
      },
      boxShadow: {
        'glow': '0 0 40px rgba(201, 169, 98, 0.15)',
        'glow-lg': '0 0 60px rgba(201, 169, 98, 0.2)',
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'fade-in-down': 'fadeInDown 0.6s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.5s ease-out forwards',
        'slide-in-right': 'slideInRight 0.5s ease-out forwards',
        'scale-in': 'scaleIn 0.3s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-50px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(50px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(201, 169, 98, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(201, 169, 98, 0.5)' },
        },
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: 'none',
            color: '#334e68',
            a: {
              color: '#c9a962',
              '&:hover': {
                color: '#b8944d',
              },
            },
            h1: {
              color: '#1a2744',
              fontWeight: '700',
            },
            h2: {
              color: '#1a2744',
              fontWeight: '600',
            },
            h3: {
              color: '#243b53',
              fontWeight: '600',
            },
            h4: {
              color: '#334e68',
              fontWeight: '600',
            },
            strong: {
              color: '#1a2744',
            },
            code: {
              color: '#c9a962',
              backgroundColor: '#f0f4f8',
              padding: '0.25rem 0.5rem',
              borderRadius: '0.25rem',
              fontWeight: '500',
            },
            'code::before': {
              content: '""',
            },
            'code::after': {
              content: '""',
            },
            blockquote: {
              borderLeftColor: '#c9a962',
              color: '#627d98',
            },
          },
        },
      },
    },
  },
  plugins: [],
};

export default config;
