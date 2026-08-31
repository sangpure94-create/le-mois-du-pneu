/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Ambiance "garage" : bleu marine profond + orange atelier
        navy: {
          DEFAULT: '#1a2a3a',
          50: '#eef2f5',
          100: '#d6dee5',
          200: '#adbdc9',
          300: '#7f97a8',
          400: '#4f6a80',
          500: '#2f4a60',
          600: '#243b4d',
          700: '#1a2a3a', // couleur de marque principale
          800: '#141f2b',
          900: '#0d151e',
          950: '#080d13',
        },
        orange: {
          DEFAULT: '#e86a1a',
          50: '#fdf3ec',
          100: '#fbe3ce',
          200: '#f6c69c',
          300: '#f1a468',
          400: '#ec8642',
          500: '#e86a1a', // couleur d'accent principale (usage décoratif, gros texte, icônes)
          600: '#c25813',
          700: '#b3540f', // usage boutons / liens (contraste AA sur fond blanc)
          800: '#8f4310',
          900: '#743812',
        },
      },
      fontFamily: {
        heading: ['Montserrat', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(26, 42, 58, 0.12)',
        'card-hover': '0 8px 30px -4px rgba(26, 42, 58, 0.2)',
      },
      backgroundImage: {
        'tread-pattern':
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Cg fill='none' stroke='%23ffffff' stroke-opacity='0.06' stroke-width='2'%3E%3Cpath d='M0 20h40M20 0v40'/%3E%3Ccircle cx='20' cy='20' r='8'/%3E%3C/g%3E%3C/svg%3E\")",
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out both',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
