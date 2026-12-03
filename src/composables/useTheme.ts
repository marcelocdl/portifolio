import { computed, ref } from 'vue'

export type ThemeChoice = 'auto' | 'light' | 'dark' | 'contrast'
export type Theme = Exclude<ThemeChoice, 'auto'>
export const THEME_CHOICES: ThemeChoice[] = ['auto', 'dark', 'light', 'contrast']

const contrastMq = matchMedia('(prefers-contrast: more)')
const darkMq = matchMedia('(prefers-color-scheme: dark)')

// Tema do sistema: alto contraste tem prioridade; depois claro/escuro.
function systemTheme(): Theme {
  if (contrastMq.matches) return 'contrast'
  return darkMq.matches ? 'dark' : 'light'
}

function savedChoice(): ThemeChoice {
  const v = localStorage.getItem('theme')
  return (THEME_CHOICES as string[]).includes(v ?? '') ? (v as ThemeChoice) : 'auto'
}

const choice = ref<ThemeChoice>(savedChoice())
const system = ref<Theme>(systemTheme())
const theme = computed<Theme>(() => (choice.value === 'auto' ? system.value : choice.value))

function apply() {
  document.documentElement.dataset.theme = theme.value
}

const onSystemChange = () => {
  system.value = systemTheme()
  apply()
}
contrastMq.addEventListener('change', onSystemChange)
darkMq.addEventListener('change', onSystemChange)

export function useTheme() {
  const setTheme = (c: ThemeChoice) => {
    choice.value = c
    if (c === 'auto') localStorage.removeItem('theme')
    else localStorage.setItem('theme', c)
    apply()
  }
  return { choice, theme, setTheme }
}
