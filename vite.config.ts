import adapterStatic from '@sveltejs/adapter-static'
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte'
import tailwindcss from '@tailwindcss/vite'
import { sveltekit } from '@sveltejs/kit/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  build: { reportCompressedSize: false },
  plugins: [
    tailwindcss(),
    sveltekit({
      alias: { '$lib': 'src/lib' },
      preprocess: vitePreprocess(),
      adapter: adapterStatic({ pages: 'dist/public', precompress: true }),
    }),
  ],
  ssr: { noExternal: ['@lucide/svelte'] },
})
