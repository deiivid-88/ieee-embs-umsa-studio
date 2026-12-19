/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Open Sans"', 'Arial', 'Verdana', 'Helvetica', 'sans-serif'],
        serif: ['"Libre Caslon Text"', 'Georgia', '"Times New Roman"', 'serif'],
        mono: ['"IBM Plex Mono"', 'Consolas', '"Courier New"', 'monospace'],
      },
      colors: {
        ieee: {
          blue: '#00629B',
          blueDeep: '#015D92',
          navy: '#002855',
          obsidian: '#051124',
          cyan: '#00B5E2',
          teal: '#007377',
          tealBright: '#009CA6',
          amber: '#FFA300',
          green: '#00843D',
          red: '#BA0C2F',
          gray: '#8E9093',
        },
        embs: {
          purple: '#7B2377',
          orchid: '#C96BC5',
        },
      },
    },
  },
  plugins: [],
};
