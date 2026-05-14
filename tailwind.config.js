/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  safelist: [
    'h-screen-safe',
    'min-h-screen-safe',
    'scroll-touch',
    'scrollbar-none',
  ],
  darkMode: ['class'],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: 'var(--bg-primary)',
          surface: 'var(--bg-surface)',
          elevated: 'var(--bg-elevated)',
        },
        accent: {
          cyan: 'var(--accent-cyan)',
          violet: 'var(--accent-violet)',
          amber: 'var(--accent-amber)',
        },
        success: 'var(--success)',
        error: 'var(--error)',
        text: {
          primary: 'var(--text-primary)',
          muted: 'var(--text-muted)',
        },
        border: 'var(--border)',
        editor: {
          bg: 'var(--editor-bg)',
          text: 'var(--editor-text)',
        }
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'monospace'],
        heading: ['"Syne"', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
