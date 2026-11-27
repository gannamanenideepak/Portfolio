/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FBEED2',
        peach: '#FCCEAB',
        dustyRose: '#AA817E',
        olive: '#A19D70',
        darkBrown: '#504027',
      },
      fontFamily: {
        display: [
          '"Archivo Black"',
          'Impact',
          'sans-serif'
        ],
        serif: [
          'Playfair Display',
          'Georgia',
          'Cambria',
          '"Times New Roman"',
          'serif'
        ],
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif'
        ],
        mono: [
          'JetBrains Mono',
          'ui-monospace',
          'Menlo',
          'Monaco',
          'Consolas',
          'monospace'
        ]
      },
      boxShadow: {
        'warm': '0 8px 24px -6px rgba(80, 64, 39, 0.12)',
        'warm-hover': '0 14px 28px -6px rgba(80, 64, 39, 0.18)',
      }
    },
  },
  plugins: [],
}
