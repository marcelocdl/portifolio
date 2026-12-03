import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

// BASE_PATH permite publicar em subcaminho (ex.: GitHub Pages em /portifolio/).
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [vue()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
