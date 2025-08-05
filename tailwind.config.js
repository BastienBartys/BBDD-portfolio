/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        'sans': ['var(--font-instrument-sans)', 'system-ui', 'sans-serif'],
        'sans-italic': ['var(--font-instrument-sans-italic)', 'system-ui', 'sans-serif'],
        'serif': ['var(--font-instrument-serif)', 'Georgia', 'serif'],
        'serif-italic': ['var(--font-instrument-serif-italic)', 'Georgia', 'serif'],
      },
      fontWeight: {
        'light': '300',
        'normal': '400',
        'medium': '500',
        'semibold': '600',
        'bold': '700',
        'extrabold': '800',
        'black': '900',
      },
      boxShadow: {
        'inset-neutral': 'inset 0 0 0 1px rgba(0 0 0 / 0.1)'
      }
    },
  },
  plugins: [],
} 