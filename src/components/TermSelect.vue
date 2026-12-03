<script setup lang="ts" generic="T extends string">
// Seletor nativo (acessível por teclado/leitor de tela) com visual de flag de CLI: --nome=valor
defineProps<{ name: string; label: string; options: { value: T; label: string }[] }>()
const model = defineModel<T>({ required: true })
</script>

<template>
  <label class="relative inline-flex items-center rounded border border-term-border text-xs transition focus-within:border-term-accent hover:border-term-accent/60">
    <span class="sr-only">{{ label }}</span>
    <span class="pointer-events-none pl-2 text-term-muted" aria-hidden="true">--{{ name }}=</span>
    <select
      v-model="model"
      class="cursor-pointer appearance-none bg-transparent py-1 pl-0.5 pr-5 text-term-fg focus:outline-none"
    >
      <option v-for="o in options" :key="o.value" :value="o.value" class="bg-term-bg text-term-fg">{{ o.label }}</option>
    </select>
    <span class="pointer-events-none absolute right-1.5 text-term-muted" aria-hidden="true">▾</span>
  </label>
</template>
