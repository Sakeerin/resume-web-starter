/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'resume-bg': '#ffffff',
        'resume-fg': '#0f172a',
        'resume-muted': '#475569',
        'resume-accent': '#2563eb',
        'resume-border': '#e2e8f0',
        'resume-card': '#f8fafc',
      },
      screens: {
        'print': { 'raw': 'print' },
      }
    },
  },
  plugins: [],
}
