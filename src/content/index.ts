import { computed, ref, watchEffect } from 'vue'
import type { Content, Locale } from './types'
import pt from './pt'
import en from './en'
import es from './es'

const dictionaries: Record<Locale, Content> = { pt, en, es }

// Rótulo de cada idioma no próprio idioma (não traduzir).
export const LOCALES: { id: Locale; label: string }[] = [
  { id: 'pt', label: 'Português' },
  { id: 'en', label: 'English' },
  { id: 'es', label: 'Español' },
]

function initialLocale(): Locale {
  const saved = localStorage.getItem('locale')
  if (LOCALES.some((l) => l.id === saved)) return saved as Locale
  // Primeiro idioma do navegador que o site suporta; senão, inglês.
  for (const lang of navigator.languages ?? [navigator.language]) {
    const base = lang.toLowerCase().slice(0, 2)
    if (base === 'pt' || base === 'es' || base === 'en') return base
  }
  return 'en'
}

const locale = ref<Locale>(initialLocale())

watchEffect(() => {
  const c = dictionaries[locale.value]
  document.documentElement.lang = c.meta.htmlLang
  document.title = c.meta.title
  document.querySelector('meta[name="description"]')?.setAttribute('content', c.meta.description)
})

export function useContent() {
  const t = computed(() => dictionaries[locale.value])
  const setLocale = (l: Locale) => {
    locale.value = l
    localStorage.setItem('locale', l)
  }
  return { t, locale, setLocale }
}
