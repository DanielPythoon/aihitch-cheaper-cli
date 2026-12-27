/** @type {import('tailwindcss').Config} */
// shadcn/ui token model on a vanilla static page: every colour is a CSS variable
// (HSL channels) defined per theme in src/styles.css, components use @apply.
const hsl = (name) => `hsl(var(--${name}) / <alpha-value>)`;
const plugin = require('tailwindcss/plugin');

// Mistral-inspired palette, approved for this section only. Single source of colour.
const mistral = {
  cream: { 50: '#fafaf4', 100: '#f2f1e8', 200: '#e4e2d6', 400: '#bfbcac', 600: '#8b8879', 700: '#6e6b5e', 950: '#2e2d26' },
  orange: { 600: '#fa500f', 800: '#c23700' },
  yellow: { 300: '#ffdd73', 400: '#fec63a', 500: '#ffaf01' },
  red: { 500: '#f66c60', 600: '#e51300', 700: '#ad0e00' },
  steel: { 800: '#232328', 900: '#1a1a1e', 950: '#101013' },
};

// Surfaces that stay dark in both themes (rail, system panel, code blocks).
const shared = {
  ink: mistral.steel[950], 'ink-raised': mistral.steel[900], 'ink-foreground': mistral.cream[50],
  'ink-muted': mistral.cream[400], 'ink-border': mistral.cream[950],
  brand: mistral.orange[600], 'brand-foreground': mistral.steel[950], 'brand-ink': mistral.yellow[500],
  stripe1: mistral.yellow[500], stripe2: mistral.orange[600], stripe3: mistral.red[600],
};
const light = {
  background: mistral.cream[50], foreground: mistral.steel[950], card: '#ffffff', 'card-foreground': mistral.steel[950],
  primary: mistral.orange[600], 'primary-foreground': mistral.steel[950],
  secondary: mistral.cream[100], 'secondary-foreground': mistral.steel[950],
  muted: mistral.cream[100], 'muted-foreground': mistral.cream[700],
  accent: mistral.cream[100], 'accent-foreground': mistral.steel[950],
  border: mistral.cream[200], input: mistral.cream[600], ring: mistral.steel[950],
  success: '#1f6b47', 'success-foreground': mistral.cream[50],
  warning: '#7a5200', 'warning-foreground': mistral.cream[50],
  destructive: mistral.red[700], 'destructive-foreground': mistral.cream[50],
  highlight: mistral.orange[800], mark: mistral.yellow[300],
};
const dark = {
  background: mistral.steel[950], foreground: mistral.cream[50], card: mistral.steel[900], 'card-foreground': mistral.cream[50],
  primary: mistral.orange[600], 'primary-foreground': mistral.steel[950],
  secondary: mistral.steel[800], 'secondary-foreground': mistral.cream[50],
  muted: mistral.steel[900], 'muted-foreground': mistral.cream[400],
  accent: mistral.steel[800], 'accent-foreground': mistral.cream[50],
  border: mistral.cream[950], input: mistral.cream[700], ring: mistral.yellow[500],
  success: '#6fcf9f', 'success-foreground': mistral.steel[950],
  warning: mistral.yellow[400], 'warning-foreground': mistral.steel[950],
  destructive: mistral.red[500], 'destructive-foreground': mistral.steel[950],
  highlight: mistral.yellow[500], mark: mistral.yellow[500],
};
const channels = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b);
  const d = max - Math.min(r, g, b);
  const l = max - d / 2;
  const s = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
  const h = !d ? 0 : max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return `${+(h * 60).toFixed(2)} ${+(s * 100).toFixed(2)}% ${+(l * 100).toFixed(2)}%`;
};
const vars = (set) => Object.fromEntries(Object.entries(set).map(([k, v]) => [`--${k}`, channels(v)]));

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
        highlight: hsl('highlight'),
        brand: { DEFAULT: hsl('brand'), foreground: hsl('brand-foreground'), ink: hsl('brand-ink') },
        mistral,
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
    },
  },
  plugins: [
    plugin(({ addBase }) => addBase({
      ':root, :root[data-theme="light"]': { 'color-scheme': 'light', ...vars(shared), ...vars(light) },
      ':root[data-theme="dark"]': { 'color-scheme': 'dark', ...vars(dark) },
    })),
  ],
};
