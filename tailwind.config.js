/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Solo Inter como fuente principal
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        // --- TUS COLORES (NO LOS TOCO) ---
        brand: {
            primary: '#1e3a8a', 
            secondary: '#9333ea',
        },

        // --- COLORES NECESARIOS PARA EL SISTEMA DE RESERVAS ---
        // (Los añado SOLO para que los botones de reserva no salgan rotos)
        gold: {
          DEFAULT: '#C9A962',
          400: '#C9A962',
          500: '#B89952',
          600: '#9A7D3A',
        },
        stone: {
          50: '#fafaf9',
          100: '#f5f5f4',
          200: '#e7e5e4',
          300: '#d6d3d1',
          400: '#a8a29e',
          500: '#78716c',
          600: '#57534e',
          700: '#44403c',
          800: '#292524',
          850: '#1c1917',
          900: '#1c1917',
        }
      },
    },
  },
  plugins: [],
}