/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-primary': '#2C3333',
        'brand-accent': '#5C7A72',
        'surface-page': '#F8F7F4',
        'surface-card': '#FFFFFF',
        'text-primary': '#1F2424',
        'text-muted': '#737A78',
        'type-feature': '#4F7CAC',
        'type-bug': '#C86D51',
        'due-safe': '#6B8F71',
        'due-warning': '#D4A359',
        'due-overdue': '#C25959',
        'due-neutral': '#A3A8A6',
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}