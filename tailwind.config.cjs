/** @type {import('tailwindcss').Config} */
// shadcn/ui token model on a vanilla static page: every colour is a CSS variable
// (HSL channels) defined per theme in src/styles.css, components use @apply.
const hsl = (name) => `hsl(var(--${name}) / <alpha-value>)`;

module.exports = {
  darkMode: ['selector', '[data-theme="dark"]'],
  content: [
    './site/index.html',
    './site/assets/app.js',
  ],
  theme: {
    container: { center: true, padding: '1.25rem', screens: { '2xl': '76rem' } },
    extend: {
      colors: {
        border: hsl('border'),
        input: hsl('input'),
        ring: hsl('ring'),
        background: hsl('background'),
        foreground: hsl('foreground'),
        primary: { DEFAULT: hsl('primary'), foreground: hsl('primary-foreground') },
        secondary: { DEFAULT: hsl('secondary'), foreground: hsl('secondary-foreground') },
        muted: { DEFAULT: hsl('muted'), foreground: hsl('muted-foreground') },
        accent: { DEFAULT: hsl('accent'), foreground: hsl('accent-foreground') },
        card: { DEFAULT: hsl('card'), foreground: hsl('card-foreground') },
        success: { DEFAULT: hsl('success'), foreground: hsl('success-foreground') },
        warning: { DEFAULT: hsl('warning'), foreground: hsl('warning-foreground') },
        destructive: { DEFAULT: hsl('destructive'), foreground: hsl('destructive-foreground') },
        ink: { DEFAULT: hsl('ink'), raised: hsl('ink-raised'), foreground: hsl('ink-foreground'), muted: hsl('ink-muted'), border: hsl('ink-border') },
        acid: { DEFAULT: hsl('acid'), foreground: hsl('acid-foreground') },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      fontFamily: {
        sans: ['Aptos', '"Aptos Display"', '"Segoe UI"', 'system-ui', 'sans-serif'],
        mono: ['"Aptos Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      transitionTimingFunction: { expo: 'cubic-bezier(.16,1,.3,1)' },
      keyframes: {
        'fade-up': { from: { opacity: '0', transform: 'translateY(14px)' }, to: { opacity: '1', transform: 'none' } },
      },
      animation: { 'fade-up': 'fade-up .8s cubic-bezier(.16,1,.3,1) both' },
    },
  },
  plugins: [],
};
