/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'serif': ['Playfair Display', 'serif'],
        'sans': ['Inter', 'sans-serif'],
      },
      colors: {
        // Warm Brown/Tan Colors
        tan: {
          50: '#fdfaf7',
          100: '#f9f1e7',
          200: '#f3e3cf',
          300: '#e8cfac',
          400: '#ddb584',
          500: '#d4a574',
          600: '#c88f5d',
          700: '#a8754d',
          800: '#8a6144',
          900: '#6e4d38',
        },
        // Rich Brown Colors
        brown: {
          50: '#f8f6f4',
          100: '#eee9e3',
          200: '#ddd3c6',
          300: '#c7b6a1',
          400: '#b09679',
          500: '#9d7f5f',
          600: '#8b6d51',
          700: '#725845',
          800: '#5f4a3c',
          900: '#4e3d32',
        },
        // Deep Forest Green
        forest: {
          50: '#f3f7f3',
          100: '#e3ece3',
          200: '#c8dac9',
          300: '#a0bfa3',
          400: '#6f9b75',
          500: '#4a7c52',
          600: '#356240',
          700: '#2b4f35',
          800: '#243f2c',
          900: '#1e3425',
        },
        // Sage Green
        sage: {
          50: '#f6f7f4',
          100: '#e8ebe3',
          200: '#d3d9c9',
          300: '#b3bea5',
          400: '#94a482',
          500: '#748765',
          600: '#5b6c51',
          700: '#485743',
          800: '#3b4738',
          900: '#323b30',
        },
        // Gold Accent
        gold: {
          50: '#fefdfb',
          100: '#fdf8f0',
          200: '#fbefd9',
          300: '#f7e0b5',
          400: '#f2ca85',
          500: '#ebb055',
          600: '#d89634',
          700: '#b37a29',
          800: '#906226',
          900: '#755022',
        },
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-in-out',
        'slide-up': 'slideUp 0.8s ease-out',
        'slide-down': 'slideDown 0.8s ease-out',
        'scale-in': 'scaleIn 0.6s ease-out',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(40px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-40px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'wood-texture': "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%239C92AC\" fill-opacity=\"0.05\"%3E%3Cpath d=\"M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')",
      },
    },
  },
  plugins: [],
}