import node from '@sveltejs/adapter-node'
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte'
import tailwindcss from '@tailwindcss/vite'
import { sveltekit } from '@sveltejs/kit/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit({
      alias: { '$lib': 'src/lib' },
      preprocess: vitePreprocess(),
      adapter: node({ out: 'dist' }),
    }),
  ],
  ssr: { noExternal: ['@lucide/svelte'] },
})
