<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import TermHeader from '@/components/TermHeader.vue'
import { useContent } from '@/content'
import { PROFILE } from '@/content/shared'
import { rich } from '@/utils/rich'
import { vReveal } from '@/directives/reveal'

// Página única em estilo editor/CLI. Cores: variáveis de tema (classes term-*), ver style.css.
const { t } = useContent()

const comando = 'whoami'
const digitado = ref('')
const pronto = ref(false)
let timer: number | undefined
onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    digitado.value = comando
    pronto.value = true
    return
  }
  let i = 0
  timer = window.setInterval(() => {
    digitado.value = comando.slice(0, ++i)
    if (i >= comando.length) {
      clearInterval(timer)
      setTimeout(() => (pronto.value = true), 250)
    }
  }, 110)
})
onBeforeUnmount(() => clearInterval(timer))

const slug = (s: string) => s.toLowerCase().replace(/\s+/g, '-')
const stackJson = computed(() =>
  t.value.skills.map((g, gi) => ({ key: g.group, items: g.items, last: gi === t.value.skills.length - 1 })),
)
const ano = new Date().getFullYear()
// "https://www.linkedin.com/in/x/" -> "linkedin.com/in/x"
const hostPath = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
</script>

<template>
  <div class="min-h-screen bg-term-bg font-mono text-[13.5px] leading-relaxed text-term-text sm:text-sm">
    <TermHeader />

    <main class="mx-auto max-w-5xl px-4 pb-32">
      <!-- HERO -->
      <section class="flex min-h-[85vh] flex-col justify-center py-16">
        <p><span class="text-term-accent">marcelo@lima</span><span class="text-term-faint">:</span><span class="text-term-key">~</span><span class="text-term-faint">$</span> <span class="text-term-fg">{{ digitado }}</span><span v-if="!pronto" class="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-term-accent" aria-hidden="true" /></p>
        <div class="transition-opacity duration-700" :class="pronto ? 'opacity-100' : 'opacity-0'">
          <h1 class="mt-6 font-display text-5xl font-bold tracking-tight text-term-fg sm:text-7xl">
            {{ t.hero.name }}<span class="text-term-accent">_</span>
          </h1>
          <p class="mt-4 text-lg text-term-string">// {{ t.hero.title }}</p>
          <p class="mt-6 max-w-2xl font-sans text-lg leading-relaxed text-term-text [&_strong]:font-semibold [&_strong]:text-term-fg" v-html="rich(t.hero.tagline)" />
          <div class="mt-10 flex flex-wrap gap-3 text-sm">
            <a href="#projetos" class="btn rounded-md bg-term-accent px-4 py-2.5 font-semibold text-term-on-accent transition hover:opacity-90">./{{ slug(t.hero.ctaPrimary) }}</a>
            <a href="#contato" class="btn rounded-md border border-term-border px-4 py-2.5 text-term-fg transition hover:border-term-accent">./{{ slug(t.hero.ctaSecondary) }}</a>
          </div>
          <p class="mt-10 text-xs text-term-faint"># {{ t.hero.location }}</p>
        </div>
      </section>

      <!-- SOBRE -->
      <section id="sobre" class="term-section">
        <h2 v-reveal class="prompt">cat {{ t.ui.aboutFile }}</h2>
        <div v-reveal class="window">
          <h3 class="text-xl font-bold text-term-keyword"># {{ t.about.heading }}</h3>
          <div class="mt-4 space-y-4 font-sans text-base leading-relaxed [&_strong]:font-semibold [&_strong]:text-term-fg">
            <p v-for="(p, i) in t.about.paragraphs" :key="i" v-html="rich(p)" />
          </div>
          <div class="mt-6 grid gap-2 sm:grid-cols-2">
            <p v-for="f in t.about.facts" :key="f.label"><span class="text-term-key">{{ f.label.toLowerCase() }}</span><span class="text-term-faint">: </span><span class="text-term-string">"{{ f.value }}"</span></p>
          </div>
        </div>
      </section>

      <!-- EXPERIÊNCIA -->
      <section id="experiencia" class="term-section">
        <h2 v-reveal class="prompt">git log --author="Marcelo" --oneline experience.log</h2>
        <div class="space-y-6">
          <article v-for="(job, i) in t.experience.items" :key="job.id" v-reveal class="window">
            <p class="text-xs"><span class="text-term-string">commit {{ ['a3f9c21', '7be04d8'][i] ?? 'c0ffee0' }}</span> <span v-if="i === 0" class="text-term-key">(HEAD -&gt; main)</span></p>
            <p class="mt-1 text-xs text-term-muted">Date: {{ job.period }} · {{ job.company }} · {{ job.location }}</p>
            <h3 class="mt-4 font-display text-2xl font-bold text-term-fg">{{ job.role }}</h3>
            <p class="mt-3 font-sans text-base leading-relaxed [&_strong]:font-semibold [&_strong]:text-term-fg" v-html="rich(job.summary)" />
            <ul v-if="job.highlights.length" class="mt-4 space-y-2 font-sans text-[15px]">
              <li v-for="(h, hi) in job.highlights" :key="hi" class="flex gap-3"><span class="font-mono text-term-accent">+</span><span class="[&_strong]:font-semibold [&_strong]:text-term-fg" v-html="rich(h)" /></li>
            </ul>
            <p class="mt-5 text-xs text-term-muted">stack: <span v-for="(s, si) in job.stack" :key="s"><span class="text-term-tag">{{ s }}</span><span v-if="si < job.stack.length - 1" class="text-term-faint">, </span></span></p>
          </article>
        </div>
      </section>

      <!-- PROJETOS -->
      <section id="projetos" class="term-section">
        <h2 v-reveal class="prompt">ls -la projects/</h2>
        <p v-reveal class="mb-6 font-sans text-base">{{ t.projects.intro }}</p>
        <div class="grid gap-4 md:grid-cols-2">
          <article v-for="(p, i) in t.projects.items" :key="p.id" v-reveal="(i % 2) * 80" class="window group flex min-w-0 flex-col !p-5 transition hover:border-term-accent/60">
            <div class="flex items-center justify-between text-xs">
              <span class="text-term-key">drwxr-xr-x</span>
              <span class="text-term-faint">{{ p.kind }}</span>
            </div>
            <h3 class="mt-3 text-lg font-bold text-term-fg [overflow-wrap:anywhere] group-hover:text-term-accent">{{ p.id }}/</h3>
            <p class="text-xs text-term-muted">{{ p.name }}</p>
            <p class="mt-3 flex-1 font-sans text-[15px] leading-relaxed">{{ p.description }}</p>
            <p class="mt-4 flex flex-wrap gap-x-2 text-xs [overflow-wrap:anywhere]"><span v-for="s in p.stack" :key="s" class="min-w-0 text-term-tag">#{{ s.toLowerCase().replace(/[ .]/g, '') }}</span></p>
            <div v-if="p.links.length" class="mt-3 flex gap-4 text-xs">
              <a v-for="l in p.links" :key="l.href" :href="l.href" target="_blank" rel="noopener noreferrer" class="text-term-accent underline-offset-4 hover:underline">→ {{ l.label.toLowerCase() }}</a>
            </div>
          </article>
        </div>
        <p class="mt-4 text-xs text-term-faint"># {{ t.ui.sourceNote }}</p>
      </section>

      <!-- PESQUISA -->
      <section id="pesquisa" class="term-section">
        <h2 v-reveal class="prompt">cat research.bib</h2>
        <div v-reveal class="window">
          <p><span class="text-term-keyword">@inproceedings</span>{<span class="text-term-string">lima2024sgbd</span>,</p>
          <div class="pl-6">
            <p><span class="text-term-key">title</span> = {<span class="font-sans text-base font-semibold text-term-fg">{{ t.research.title }}</span>},</p>
            <p><span class="text-term-key">booktitle</span> = {{ '{' }}{{ t.research.venue }}},</p>
            <p><span class="text-term-key">doi</span> = {<a :href="`https://doi.org/${t.research.doi}`" target="_blank" rel="noopener noreferrer" class="text-term-accent underline-offset-4 hover:underline">{{ t.research.doi }}</a>}</p>
          </div>
          <p>}</p>
          <p class="mt-4 font-sans text-base text-term-text [&_strong]:font-semibold [&_strong]:text-term-fg"><span class="font-mono text-term-faint">% </span><span v-html="rich(t.research.summary)" /></p>
        </div>
        <div v-reveal class="mt-4 grid gap-4 md:grid-cols-2">
          <div v-for="e in t.education.items" :key="e.id" class="window !p-5">
            <p class="text-xs text-term-faint">// {{ t.education.heading }} · {{ e.status }}</p>
            <p class="mt-2 font-bold text-term-fg">{{ e.course }}</p>
            <p class="text-xs">{{ e.institution }} · {{ e.period }}</p>
          </div>
        </div>
      </section>

      <!-- STACK -->
      <section id="stack" class="term-section">
        <h2 v-reveal class="prompt">cat stack.json | jq</h2>
        <div v-reveal class="window overflow-x-auto">
          <p>{</p>
          <p v-for="g in stackJson" :key="g.key" class="pl-6">
            <span class="text-term-key">"{{ g.key }}"</span>: [<span v-for="(s, si) in g.items" :key="s"><span class="text-term-string">"{{ s }}"</span><span v-if="si < g.items.length - 1">, </span></span>]<span v-if="!g.last">,</span>
          </p>
          <p>}</p>
        </div>
        <div v-reveal class="mt-4 grid gap-4 md:grid-cols-[2fr_1fr]">
          <div class="window !p-5">
            <p class="text-xs text-term-faint">// {{ t.ui.community }}</p>
            <ul class="mt-3 space-y-2 font-sans text-[15px]">
              <li v-for="(c, i) in t.community" :key="i" class="flex gap-3"><span class="font-mono text-term-string">*</span>{{ c }}</li>
            </ul>
          </div>
          <div class="window !p-5">
            <p class="text-xs text-term-faint">// {{ t.ui.languages }}</p>
            <p v-for="l in t.languages" :key="l.name" class="mt-2"><span class="text-term-key">{{ l.name }}</span> <span class="text-term-faint">→</span> {{ l.level }}</p>
          </div>
        </div>
      </section>

      <!-- CONTATO -->
      <section id="contato" class="term-section">
        <h2 v-reveal class="prompt">./contact.sh</h2>
        <div v-reveal class="window text-center !py-14">
          <h3 class="font-display text-4xl font-bold text-term-fg sm:text-5xl">{{ t.contact.heading }}</h3>
          <p class="mx-auto mt-4 max-w-xl font-sans text-base">{{ t.contact.text }}</p>
          <!-- Sem e-mail na página: contato só por LinkedIn (principal) e GitHub. -->
          <div class="mt-8 flex flex-wrap justify-center gap-3">
            <a
              v-for="(l, i) in t.contact.links"
              :key="l.href"
              :href="l.href"
              target="_blank"
              rel="noopener noreferrer"
              class="btn rounded-md px-5 py-3 font-semibold [overflow-wrap:anywhere] transition"
              :class="i === 0 ? 'bg-term-accent text-term-on-accent hover:opacity-90' : 'border border-term-border text-term-fg hover:border-term-accent'"
            >open {{ hostPath(l.href) }} ↗</a>
          </div>
        </div>
        <p class="mt-10 text-xs text-term-faint">© {{ ano }} {{ PROFILE.name }} — exit 0</p>
      </section>
    </main>
  </div>
</template>

<style scoped>
.term-section { @apply scroll-mt-16 pt-20; }
.prompt { @apply mb-4 text-term-fg; }
.prompt::before { content: '❯ '; @apply text-term-accent; }
.window { @apply rounded-xl border border-term-border bg-term-surface p-6 shadow-sm; }
</style>
