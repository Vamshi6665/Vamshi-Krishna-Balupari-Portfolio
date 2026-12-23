/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        deep: 'rgb(var(--bg-2) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        g3: 'rgb(var(--g3) / <alpha-value>)',
        tint: 'rgb(var(--tint) / <alpha-value>)',
        shade: 'rgb(var(--tint) / <alpha-value>)',
        paper: 'rgb(var(--bg) / <alpha-value>)',
        indigo: 'rgb(var(--indigo) / <alpha-value>)',
        orange: 'rgb(var(--orange) / <alpha-value>)',
        teal: 'rgb(var(--teal) / <alpha-value>)',
        haze: 'rgb(var(--haze) / <alpha-value>)',
        mint: 'rgb(var(--mint) / <alpha-value>)',
      },
      fontFamily: {
        disp: ["'Newsreader Variable'", 'Georgia', 'serif'],
        serif: ["'Newsreader Variable'", 'Georgia', 'serif'],
        sans: ["'Schibsted Grotesk Variable'", 'system-ui', 'sans-serif'],
        mono: ["'Geist Mono Variable'", 'ui-monospace', 'monospace'],
      },
      maxWidth: { page: '1240px' },
    },
  },
  plugins: [],
}
