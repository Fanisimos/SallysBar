/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'bg-dark': '#0a0a0f',
        'bg-card': '#12121a',
        'bg-card-hover': '#1a1a25',
        'text-primary': '#f5f0eb',
        'text-secondary': '#8a8a9a',
        'accent': '#d4a574',
        'accent-glow': 'rgba(212, 165, 116, 0.3)',
        'accent-2': '#e8a87c',
      },
      fontFamily: {
        display: ["'Playfair Display'", 'Georgia', 'serif'],
        body: ["'Inter'", '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        'card': '16px',
        'card-sm': '8px',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      maxWidth: {
        'container': '1200px',
        'dash': '1400px',
      },
    },
  },
  plugins: [],
};
