/** @type {import('tailwindcss').Config} */
// Design tokens. The palette keeps the original site's identity — the deep
// navy (#061127) is retained as the darkest ground and the bright cyan
// accent (#08DADA) is desaturated into a restrained teal. Contrast ratios
// noted against the darkest ground (night) or paper, per WCAG 2.x.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    screens: {
      sm: '600px',
      md: '820px',
      lg: '1080px',
      xl: '1320px',
    },
    extend: {
      colors: {
        night: '#061127', // retained brand navy — primary dark ground
        navy: {
          900: '#0B2250', // royal-navy ground (STRATECH-informed)
          800: '#123066', // raised royal surface
          600: '#1A3F80', // royal blue — large blocks/decoration only
          700: '#174B79', // architectural blue
        },
        steel: {
          DEFAULT: '#3B78A6', // lines, rules, decoration only (3.96:1 on night)
          300: '#7FA9CC', // links/labels on dark (7.56:1)
          600: '#2F6690', // links on paper (5.51:1)
        },
        teal: {
          DEFAULT: '#5DB4AE', // accent on dark (7.70:1) — evolved from #08DADA
          700: '#276F6A', // accent on paper (≈4.9:1)
        },
        ivory: '#EEF0EC', // display text on dark (16.4:1)
        mist: '#A9B7C6', // body text on dark (9.2:1)
        paper: '#F4F1EA', // warm architectural paper
        brass: '#A8834A', // decorative hairlines/frames only (3.1:1 — never text)
        ink: {
          DEFAULT: '#0B1A2E', // headings on paper (15.7:1)
          soft: '#56677A', // body on paper (5.2:1)
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // fluid editorial scale
        'display-xl': ['clamp(2.75rem, 1.4rem + 5vw, 5.5rem)', { lineHeight: '0.95', letterSpacing: '-0.015em' }],
        'display-lg': ['clamp(2.4rem, 1.5rem + 3.8vw, 5rem)', { lineHeight: '1', letterSpacing: '-0.01em' }],
        'display-md': ['clamp(2rem, 1.4rem + 2.4vw, 3.5rem)', { lineHeight: '1.05', letterSpacing: '-0.005em' }],
        'display-sm': ['clamp(1.6rem, 1.3rem + 1.2vw, 2.25rem)', { lineHeight: '1.15' }],
        lede: ['clamp(1.125rem, 1rem + 0.45vw, 1.375rem)', { lineHeight: '1.6' }],
        eyebrow: ['0.75rem', { lineHeight: '1.2', letterSpacing: '0.18em' }],
        annot: ['0.6875rem', { lineHeight: '1.3', letterSpacing: '0.14em' }],
      },
      spacing: {
        section: 'clamp(5.5rem, 4rem + 7vw, 10rem)',
        gutter: 'clamp(1.25rem, 0.5rem + 3vw, 3.5rem)',
      },
      maxWidth: {
        frame: '1360px',
        measure: '38rem',
      },
      transitionTimingFunction: {
        arch: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
