<script setup lang="ts">
import { computed } from 'vue'
import TermSelect from './TermSelect.vue'
import { LOCALES, useContent } from '@/content'
import type { Locale } from '@/content/types'
import { THEME_CHOICES, useTheme, type ThemeChoice } from '@/composables/useTheme'

const { t, locale, setLocale } = useContent()
const { choice, setTheme } = useTheme()

const abas = computed(() => [
  { href: '#sobre', file: t.value.ui.aboutFile },
  { href: '#experiencia', file: 'experience.log' },
  { href: '#projetos', file: 'projects/' },
  { href: '#pesquisa', file: 'research.bib' },
  { href: '#stack', file: 'stack.json' },
  { href: '#contato', file: 'contact.sh' },
])

const lang = computed({ get: () => locale.value, set: (v: Locale) => setLocale(v) })
const theme = computed({ get: () => choice.value, set: (v: ThemeChoice) => setTheme(v) })
const langOptions = LOCALES.map((l) => ({ value: l.id, label: l.label }))
const themeOptions = computed(() => THEME_CHOICES.map((c) => ({ value: c, label: t.value.ui.theme[c] })))
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-term-border bg-term-bg/90 backdrop-blur">
    <div class="mx-auto flex max-w-6xl flex-wrap items-center gap-x-3 px-4 md:flex-nowrap">
      <div class="hidden gap-1.5 py-4 md:flex" aria-hidden="true">
        <span class="h-3 w-3 rounded-full bg-[#ff5f57]" /><span class="h-3 w-3 rounded-full bg-[#febc2e]" /><span class="h-3 w-3 rounded-full bg-[#28c840]" />
      </div>
      <nav class="order-last -mx-4 flex w-[calc(100%+2rem)] min-w-0 overflow-x-auto border-t border-term-border px-2 text-xs [scrollbar-width:none] md:order-none md:mx-0 md:w-auto md:flex-1 md:border-0 md:px-0" aria-label="Seções">
        <a
          v-for="a in abas"
          :key="a.href"
          :href="a.href"
          class="whitespace-nowrap border-x border-transparent px-2.5 py-3 md:py-4 no-underline transition hover:border-term-border hover:bg-term-surface hover:text-term-accent"
        >{{ a.file }}</a>
      </nav>
      <div class="ml-auto flex flex-none gap-2 py-2.5 md:ml-0">
        <TermSelect v-model="lang" name="lang" :label="t.ui.language" :options="langOptions" />
        <TermSelect v-model="theme" name="theme" :label="t.ui.theme.label" :options="themeOptions" />
      </div>
    </div>
  </header>
</template>
