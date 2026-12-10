/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Faty Catarroja — pastel pink, magenta, gold
        faty: {
          paper: '#FDF5F8',
          'paper-2': '#F8E9F0',
          ink: '#2A1520',
          'ink-soft': '#68525E',
          plum: '#2A101B',
          magenta: '#D81B60',
          'magenta-dark': '#A81449',
          blush: '#F4CBD9',
          stone: '#EFE0E5',
          gold: '#C9A227',
        },
      },
      fontFamily: {
        display: ['"Bodoni Moda"', 'Georgia', 'serif'],
        script: ['Parisienne', 'cursive'],
        sans: ['Jost', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
