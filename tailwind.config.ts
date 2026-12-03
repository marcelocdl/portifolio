import type { Config } from 'tailwindcss'

// Cores vêm de variáveis CSS (canais RGB) definidas por tema em src/style.css.
const v = (name: string) => `rgb(var(--t-${name}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{vue,ts}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'monospace'],
        display: ['"Space Grotesk Variable"', '"Inter Variable"', 'sans-serif'],
      },
      colors: {
        term: {
          bg: v('bg'), // fundo da página
          surface: v('surface'), // janelas/cartões
          border: v('border'),
          fg: v('fg'), // texto forte (títulos, negrito)
          text: v('text'), // texto corrido
          muted: v('muted'), // metadados
          faint: v('faint'), // comentários, rodapé
          accent: v('accent'), // prompt, links, botão
          'on-accent': v('on-accent'), // texto sobre o botão
          string: v('string'), // "strings", commits
          key: v('key'), // chaves, rótulos
          keyword: v('keyword'), // títulos markdown, @inproceedings
          tag: v('tag'), // #tags de stack
        },
      },
      keyframes: {
        blink: { '0%,49%': { opacity: '1' }, '50%,100%': { opacity: '0' } },
      },
      animation: { blink: 'blink 1s step-end infinite' },
    },
  },
  plugins: [],
} satisfies Config
