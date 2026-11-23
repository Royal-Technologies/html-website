/*
 * Mithila Polymer — Tailwind design tokens.
 * Loaded right after the Tailwind CDN script on every page.
 * When moving to a compiled build, copy `theme.extend` into tailwind.config.js as-is.
 *
 * Source colours (sampled from the company letterhead):
 *   navy-900  #19305A  side panel
 *   brand-600 #0B5AA7  tabs + logo accent
 *   brand-400 #4F96D5  folded-corner accents
 *   ink       #21201E  wordmark
 */
tailwind.config = {
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1rem', sm: '1.5rem', lg: '2rem' },
      screens: { '2xl': '1280px' },
    },
    extend: {
      colors: {
        navy: {
          50: '#EEF2F8',
          100: '#D6DEEB',
          200: '#ADBDD6',
          300: '#7F96BC',
          400: '#536F9F',
          500: '#365384',
          600: '#284472',
          700: '#203B67',
          800: '#1C3460',
          900: '#19305A',
          950: '#0F1E3B',
        },
        brand: {
          50: '#EAF2FA',
          100: '#D3E4F4',
          200: '#A9CBEA',
          300: '#7BB0DF',
          400: '#4F96D5',
          500: '#2475C0',
          600: '#0B5AA7',
          700: '#094B8C',
          800: '#073D72',
          900: '#052E57',
        },
        ink: {
          DEFAULT: '#21201E',
          muted: '#4B5563',
          subtle: '#8A93A1',
        },
        line: '#E3E8EF',
        surface: '#F5F8FC',
      },
      fontFamily: {
        display: ['Barlow', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Display scale for marketing headings (size, line-height)
        'display-xl': ['clamp(2.5rem, 5vw + 1rem, 4.25rem)', { lineHeight: '1.05', letterSpacing: '-0.01em' }],
        'display-lg': ['clamp(2rem, 3vw + 1rem, 3rem)', { lineHeight: '1.1', letterSpacing: '-0.005em' }],
        'display-md': ['clamp(1.5rem, 1.5vw + 1rem, 2.25rem)', { lineHeight: '1.15' }],
      },
      borderRadius: {
        sheet: '2rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(25,48,90,.06), 0 8px 24px -8px rgba(25,48,90,.12)',
        lift: '0 2px 4px rgba(25,48,90,.08), 0 20px 40px -12px rgba(25,48,90,.25)',
      },
      maxWidth: {
        prose: '68ch',
      },
    },
  },
};
